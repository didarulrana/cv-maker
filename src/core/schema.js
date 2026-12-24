export const SCHEMA_VERSION = 2;

export function createEmptyData() {
  return {
    basics: { name: '', title: '', email: '', phone: '', address: '', links: [], linkedin: '', github: '', portfolio: '', photo: '', summary: '', declaration: '', country: 'BD' },
    experience: [], // { role, company, location, start, end, desc, bullets[] }
    internships: [], // { role, org, start, end, bullets[] }
    volunteer: [], // { role, org, start, end, bullets[] }
    trainings: [], // { name, org, year }
    workshops: [], // { name, org, year }
    education: [], // { degree, school, location, start, end, result }
    skills: [],
    languages: [], // { name, level }
    projects: [], // { name, desc, link }
    certifications: [], // { name, issuer, year }
    references: [], // { name, role, email, phone }
    personal: [], // { label, value }
    hobbies: [],
    awards: [], // { name, year }
    software: [], // "Name 80%"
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
  for (const key of ['experience', 'internships', 'volunteer']) {
    result[key] = result[key].map((e) => ({ ...e, bullets: Array.isArray(e?.bullets) ? e.bullets : [] }));
  }
  // Older CVs kept phone and email together in one "contact" string.
  result.references = result.references.map(({ contact, ...r }) => {
    if (!contact || r.email || r.phone) return { email: '', phone: '', ...r };
    const parts = contact.split(',').map((part) => part.trim()).filter(Boolean);
    return {
      ...r,
      email: parts.filter((part) => part.includes('@')).join(', '),
      phone: parts.filter((part) => !part.includes('@')).join(', '),
    };
  });
  return result;
}
