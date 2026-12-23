// CV formats by country. `hide` lists what that format leaves out of the form and the CV.
// Saved data is never deleted.
export const countries = [
  {
    code: 'BD', name: 'Bangladesh', ready: true, hide: [],
    hint: 'বাংলাদেশি CV-তে সাধারণত ব্যক্তিগত তথ্য ও reference দেওয়া হয়।',
  },
  {
    code: 'EU', name: 'Europe', ready: true, hide: ['personal', 'references', 'declaration'],
    hint: 'ইউরোপের CV-তে সাধারণত ব্যক্তিগত তথ্য, reference ও declaration থাকে না। ছবির নিয়ম দেশভেদে আলাদা।',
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
