// A template's meta.fields lists what its design has: a missing section is not
// shown in the form or printed. `true` keeps a whole section. Saved data is never deleted.
// Every design that draws <ExtraSections> adds these to its fields.
export const extraFields = { internships: true, trainings: true, workshops: true, volunteer: true };

export const hasField = (fields, section, key) =>
  !fields || fields[section] === true
  || Boolean(fields[section]?.includes(section === 'basics' && SOCIAL.includes(key) ? 'links' : key));

// The profile fields are links too, so a template that shows links shows them.
const SOCIAL = ['linkedin', 'github', 'portfolio'];

const empty = (value) => (Array.isArray(value) ? [] : '');

const pick = (item, allowed) =>
  Object.fromEntries(Object.entries(item).map(([key, value]) => [key, allowed.includes(key) ? value : empty(value)]));

export function pickFields(data, fields) {
  if (!fields) return data;
  return Object.fromEntries(
    Object.entries(data).map(([section, value]) => {
      // The user's own sections and arrangement work in every design.
      if (['custom', 'order', 'hidden'].includes(section)) return [section, value];
      const allowed = fields[section];
      if (allowed === true) return [section, value];
      if (section === 'basics') {
        const keys = allowed || [];
        return [section, pick(value, keys.includes('links') ? [...keys, ...SOCIAL] : keys)];
      }
      return [section, allowed ? value.map((item) => pick(item, allowed)) : []];
    }),
  );
}
