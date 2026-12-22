import { sampleData } from './sample.js';
import { showcaseData } from './showcase.js';

// Data for template cards and "View": every section is filled, so each design
// shows everything it has. References and personal details are made up.
export const demoData = {
  ...showcaseData,
  basics: { ...showcaseData.basics, declaration: sampleData.basics.declaration },
  personal: sampleData.personal,
  references: [
    { name: 'Reference Name', role: 'Manager, Example Company', email: 'name@example.com', phone: '+880 1XXX-XXXXXX' },
    { name: 'Second Reference', role: 'Director, Sample Ltd', email: 'second@example.com', phone: '+880 1XXX-XXXXXX' },
  ],
};
