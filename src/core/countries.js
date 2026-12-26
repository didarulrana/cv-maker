// CV formats by country. `hide` lists what that format leaves out of the form and the CV.
// Saved data is never deleted.
export const countries = [
  {
    code: 'BD', name: 'Bangladesh', ready: true, hide: [],
    hint: 'Bangladeshi CVs usually include personal details and references.',
  },
  {
    code: 'EU', name: 'Europe', ready: true, hide: ['personal', 'references', 'declaration'],
    hint: 'European CVs usually leave out personal details, references and the declaration. Photo rules differ by country.',
  },
  {
    code: 'ME', name: 'Middle East', ready: true, hide: ['declaration'], personal: ['Visa Status'],
    hint: 'Gulf CVs often include a photo, nationality, date of birth and visa status. Leave out passport and ID numbers. Personal details show only in templates with that section, such as Corporate Navy.',
  },
  {
    code: 'US', name: 'USA', ready: true, hide: ['photo', 'personal', 'references', 'declaration'],
    hint: 'US resumes leave out the photo, date of birth, marital status, religion and references. Aim for 1–2 pages.',
  },
];

export const getCountry = (code) => countries.find((c) => c.ready && c.code === code) || countries[0];

export function applyCountry(data, { hide }) {
  if (!hide.length) return data;
  const result = { ...data, basics: { ...data.basics } };
  for (const key of hide) {
    // These two live inside basics; the others are whole sections.
    if (key === 'photo' || key === 'declaration') result.basics[key] = '';
    else result[key] = [];
  }
  return result;
}

// The design to show after the user picks a country. Bangladesh and Middle East keep the
// user's own choice; going back to Bangladesh only undoes another country's default.
export function templateForCountry(code, current, templates) {
  const target = templates.find((t) => t.defaultFor === code);
  if (!target) return current;
  if (code === 'BD' && !templates.some((t) => t.id === current && t.defaultFor)) return current;
  return target.id;
}
