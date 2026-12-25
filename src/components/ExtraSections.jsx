// Internships, training, workshops and volunteering, drawn with a template's own
// Section, so they look like the rest of that design. Empty ones are hidden.
const join = (parts, sep) => parts.map((v) => (v || '').trim()).filter(Boolean).join(sep);

const role = (e) => (
  <>
    <h3>{e.role}</h3>
    <div>{e.org}</div>
    <div>{join([e.start, e.end], ' – ')}</div>
    <ul>{(e.bullets || []).filter((b) => b.trim()).map((b, i) => <li key={i}>{b}</li>)}</ul>
  </>
);

const course = (c) => (
  <>
    <h3>{c.name}</h3>
    <div>{join([c.org, c.year], ', ')}</div>
  </>
);

const SECTIONS = [
  ['internships', 'Internships', role],
  ['trainings', 'Training', course],
  ['workshops', 'Workshops', course],
  ['volunteer', 'Volunteer Experience', role],
];

// Returns a list, so <Arrange> can move each section on its own.
export default function extraSections(data, Section, className) {
  return SECTIONS.map(([key, title, render]) => (
    <Section key={key} sid={key} title={title} className={className} items={data[key] || []} render={render} />
  ));
}
