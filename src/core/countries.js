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
  { code: 'ME', name: 'Middle East', ready: false, hide: [] },
  { code: 'US', name: 'USA', ready: false, hide: [] },
];

export const getCountry = (code) => countries.find((c) => c.ready && c.code === code) || countries[0];

export function applyCountry(data, { hide }) {
  if (!hide.length) return data;
  const result = { ...data, basics: { ...data.basics } };
  for (const key of hide) {
    if (key === 'declaration') result.basics.declaration = '';
    else result[key] = [];
  }
  return result;
}
