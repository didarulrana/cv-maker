// Turns stored data into display data, so templates only ever print plain strings.
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

// Anything that is not a picked date (old free text, "Present") is kept as it is.
const monthYear = (value) => {
  const m = ISO.exec(value || '');
  return m ? `${MONTHS[m[2] - 1].slice(0, 3)} ${m[1]}` : value;
};

const fullDate = (value) => {
  const m = ISO.exec(value || '');
  return m ? `${m[3]} ${MONTHS[m[2] - 1]} ${m[1]}` : value;
};

const period = (e) => ({ ...e, start: monthYear(e.start), end: monthYear(e.end) });

export function toDisplay(data) {
  return {
    ...data,
    // Templates print one list of links.
    basics: {
      ...data.basics,
      links: [data.basics.linkedin, data.basics.github, data.basics.portfolio, ...data.basics.links].filter(Boolean),
    },
    experience: data.experience.map(period),
    internships: (data.internships || []).map(period),
    volunteer: (data.volunteer || []).map(period),
    references: data.references.map(({ name, role, phone, email, contact }) => ({
      name,
      role,
      contact: [phone, email, contact].filter(Boolean).join(', '),
    })),
    personal: (data.personal || [])
      .filter((p) => (p.value || '').trim())
      .map((p) => ({ label: p.label, value: fullDate(p.value) })),
  };
}
