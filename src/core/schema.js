export const SCHEMA_VERSION = 1;

export function createEmptyData() {
  return {
    basics: { name: '', title: '', email: '', phone: '', address: '', links: [], photo: '', summary: '' },
    experience: [], // { role, company, start, end, bullets[] }
    education: [], // { degree, school, start, end, result }
    skills: [],
    languages: [], // { name, level }
    projects: [], // { name, desc, link }
    certifications: [], // { name, issuer, year }
    references: [], // { name, role, contact }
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
