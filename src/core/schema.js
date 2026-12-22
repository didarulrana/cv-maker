export const SCHEMA_VERSION = 1;

export function createEmptyData() {
  return {
    basics: { name: '', title: '', email: '', phone: '', address: '', links: [], photo: '', summary: '', declaration: '' },
    experience: [], // { role, company, location, start, end, desc, bullets[] }
    education: [], // { degree, school, location, start, end, result }
    skills: [],
    languages: [], // { name, level }
    projects: [], // { name, desc, link }
    certifications: [], // { name, issuer, year }
    references: [], // { name, role, contact }
    personal: [], // { label, value }
  };
}

export function createCV(templateId, data = createEmptyData()) {
  return {
    id: crypto.randomUUID(),
    schemaVersion: SCHEMA_VERSION,
    ownerId: 'guest',
    templateId,
    data,
    updatedAt: new Date().toISOString(),
  };
}

// Fills missing fields so old or imported CVs never break the form or templates.
export function normalizeData(data = {}) {
  const empty = createEmptyData();
  const result = { basics: { ...empty.basics, ...data.basics } };
  if (!Array.isArray(result.basics.links)) result.basics.links = [];
  for (const key of Object.keys(empty)) {
    if (key !== 'basics') result[key] = Array.isArray(data[key]) ? data[key] : [];
  }
  result.experience = result.experience.map((e) => ({ ...e, bullets: Array.isArray(e?.bullets) ? e.bullets : [] }));
  return result;
}
