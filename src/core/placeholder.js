import { sampleData } from './sample.js';

// Invisible characters that mark sample text, so any template can show it in a light colour.
export const GHOST_START = '\u2063';
export const GHOST_END = '\u2064';

const samples = {
  ...sampleData,
  projects: [{ name: 'Project name', desc: 'What it does and your role in it.', link: 'example.com/project' }],
  references: [{ name: 'Reference name', role: 'Position, Company', contact: '+880 1XXX-XXXXXX, name@example.com' }],
};

const ghost = (value) =>
  Array.isArray(value) ? value.map(ghost) : value ? `${GHOST_START}${value}${GHOST_END}` : '';

const isEmpty = (value) => [value].flat().join('').trim() === '';

const fill = (item, sample) =>
  Object.fromEntries(
    Object.keys({ ...sample, ...item }).map((key) => [key, isEmpty(item[key]) ? ghost(sample[key]) : item[key]]),
  );

// Screen preview only. Never save or print the result.
export function withPlaceholders(data) {
  const result = { basics: fill(data.basics, samples.basics) };
  for (const [key, list] of Object.entries(data)) {
    if (key === 'basics') continue;
    const sample = samples[key] || [];
    const strings = list.every((item) => typeof item === 'string');
    if (strings && isEmpty(list)) {
      result[key] = sample.map((item) => (typeof item === 'string' ? ghost(item) : fill({}, item)));
    } else {
      result[key] = strings ? list : list.map((item) => fill(item, sample[0] || {}));
    }
  }
  return result;
}
