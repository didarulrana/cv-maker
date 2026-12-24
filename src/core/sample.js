import { createEmptyData } from './schema.js';

// Fictional person, used only for the light sample text in the editor.
export const sampleData = {
  ...createEmptyData(),
  basics: {
    name: 'Tanvir Ahmed', title: 'Software Engineer', email: 'tanvir@example.com', phone: '+880 1XXX-XXXXXX',
    address: 'Dhaka, Bangladesh', links: [], portfolio: 'example.com/tanvir', photo: '',
    summary: 'Software engineer with five years of experience building web applications that are fast, reliable and easy to use. Comfortable working from the first sketch to release.',
    declaration: 'I declare that the information above is true to the best of my knowledge.',
  },
  experience: [
    { role: 'Senior Software Engineer', company: 'Example Soft Ltd', location: 'Dhaka', start: 'Jan 2024', end: 'Present', desc: '', bullets: ['Led a team of four building a customer portal.', 'Cut page load time by half.', 'Introduced code reviews and automated tests.', 'Mentored two junior developers.'] },
    { role: 'Software Engineer', company: 'Sample Systems', location: 'Chattogram', start: 'Feb 2021', end: 'Dec 2023', desc: '', bullets: ['Built REST APIs used by three mobile apps.', 'Maintained the billing service.', 'Automated weekly reporting.'] },
  ],
  education: [{ degree: 'BSc in Computer Science', school: 'Example University', location: 'Dhaka', start: '2016', end: '2020', result: 'CGPA: 3.60' }],
  skills: ['Frontend: JavaScript, React, CSS', 'Backend: Node.js, PostgreSQL', 'Tools: Git, Docker, Linux'],
  languages: [{ name: 'Bengali', level: 'Native' }, { name: 'English', level: 'Fluent' }],
  personal: [
    { label: "Father's Name", value: "Abdur Rahim" },
    { label: "Mother's Name", value: "Rahima Begum" },
    { label: "Date of Birth", value: "01 January 1995" },
    { label: "Nationality", value: "Bangladeshi" },
    { label: "Religion", value: "Your religion" },
    { label: "Marital Status", value: "Single" },
    { label: "Gender", value: "Male" },
    { label: "Home District", value: "Dhaka" },
    { label: "Permanent Address", value: "Village, Post, Police Station, District" },
  ],
  hobbies: ['Reading', 'Cycling'],
  awards: [{ name: 'Employee of the year', year: '2023' }],
  software: ['Figma 80%', 'VS Code 90%'],
  certifications: [{ name: 'Cloud Fundamentals', issuer: 'Example Institute', year: '2023' }],
};
