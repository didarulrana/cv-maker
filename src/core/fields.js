// A template's meta.fields lists what its design has: a missing section is not
// shown in the form or printed. `true` keeps a whole section. Saved data is never deleted.
export const hasField = (fields, section, key) =>
  !fields || fields[section] === true || Boolean(fields[section]?.includes(key));

const empty = (value) => (Array.isArray(value) ? [] : '');

const pick = (item, allowed) =>
  Object.fromEntries(Object.entries(item).map(([key, value]) => [key, allowed.includes(key) ? value : empty(value)]));

export function pickFields(data, fields) {
  if (!fields) return data;
  return Object.fromEntries(
    Object.entries(data).map(([section, value]) => {
      const allowed = fields[section];
      if (allowed === true) return [section, value];
      if (section === 'basics') return [section, pick(value, allowed || [])];
      return [section, allowed ? value.map((item) => pick(item, allowed)) : []];
    }),
  );
}
