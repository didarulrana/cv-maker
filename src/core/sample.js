import { createEmptyData } from './schema.js';

export function createSampleData() {
  const data = createEmptyData();
  data.basics = {
    ...data.basics,
    name: 'Your Name',
    title: 'Job Title',
    email: 'you@example.com',
    phone: '+880 1XXX-XXXXXX',
    address: 'Dhaka, Bangladesh',
    summary: 'A short professional summary goes here.',
  };
  data.skills = ['Skill one', 'Skill two', 'Skill three'];
  return data;
}
