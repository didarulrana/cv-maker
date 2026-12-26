import '@fontsource/carlito/400.css';
import '@fontsource/carlito/400-italic.css';
import '@fontsource/carlito/700.css';
import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T03', name: 'Corporate Navy', tier: 'free',
  regions: ['US', 'ME'], // country formats this design suits
  defaultFor: 'US', // picked when the user chooses this country
  category: 'Corporate',
  description: 'A single navy column that is easy to read.',
  featured: true, // shown on the home page
  // Only what the original design has.
  // Section order of the design, one list per column.
  layout: [['summary', 'experience', 'internships', 'trainings', 'workshops', 'volunteer', 'skills', 'education', 'certifications', 'projects', 'personal', 'languages', 'references', 'custom', 'declaration']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo', 'summary', 'declaration'],
    experience: ['role', 'company', 'location', 'start', 'end', 'bullets'],
    education: ['degree', 'school', 'end', 'result'],
    skills: true,
    personal: true,
    languages: ['name', 'level'],
    references: ['name', 'role', 'email', 'phone'],
  },
};

const text = (value) => (value || '').trim();
const join = (parts, sep) => parts.map(text).filter(Boolean).join(sep);
const filled = (item) => [item].flatMap((v) => (typeof v === 'string' ? v : Object.values(v).flat())).some(text);

function Section({ title, items = [], className = '', as: List = 'div', render }) {
  const shown = items.filter(filled);
  if (shown.length === 0) return null;
  const Item = List === 'div' ? 'div' : 'li';
  return (
    <section className={className}>
      <h2>{title}</h2>
      <List className="t03-items">
        {shown.map((item, i) => <Item className="t03-item" key={i}>{render(item)}</Item>)}
      </List>
    </section>
  );
}

export default function T03({ data }) {
  const { basics } = data;
  const contact = [
    ['Phone:', basics.phone],
    ['Email:', basics.email],
    ['Address:', basics.address],
    ['Links:', join(basics.links, ', ')],
  ].filter(([, value]) => text(value));

  return (
    <article className="t03">
      <Arrange order={data.order}>
        <header>
          <div>
            <h1>{basics.name}</h1>
            {text(basics.title) && <p className="t03-title">{basics.title}</p>}
            <dl className="t03-contact">
              {contact.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
          {basics.photo && <img className="t03-photo" src={basics.photo} alt="" />}
        </header>

        <Section sid="summary" title="Professional Summary" items={[basics.summary || '']} render={(s) => <p>{s}</p>} />
        <Section sid="experience" title="Work Experience" items={data.experience} render={(e) => (
          <>
            <div className="t03-head">
              <h3>{e.role}</h3>
              <div className="t03-row">
                <strong>{e.company}</strong>
                <span className="t03-date">{join([e.start, e.end], ' – ')}</span>
              </div>
              {text(e.location) && <em>{e.location}</em>}
              {text(e.desc) && <p>{e.desc}</p>}
            </div>
            <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
          </>
        )} />
        {extraSections(data, Section)}
        <Section sid="skills" title="Technical Skills & Abilities" as="ul" items={data.skills} render={(s) => s} />
        <Section sid="education" title="Education" items={data.education} render={(e) => (
          <>
            <strong>{e.degree}</strong>
            <div className="t03-row t03-muted">
              <span>{join([e.school, e.location], ', ')}</span>
              <span className="t03-date">{join([e.start, e.end], ' – ')}</span>
            </div>
            <div className="t03-muted">{e.result}</div>
          </>
        )} />
        <Section sid="certifications" title="Certifications" items={data.certifications} render={(c) => (
          <div className="t03-row">
            <span><strong>{c.name}</strong>{text(c.issuer) && `, ${text(c.issuer)}`}</span>
            <span className="t03-date">{c.year}</span>
          </div>
        )} />
        <Section sid="projects" title="Projects" items={data.projects} render={(p) => (
          <>
            <strong>{p.name}</strong>
            <div>{p.desc}</div>
            <div className="t03-muted">{p.link}</div>
          </>
        )} />
        <Section sid="personal" title="Personal Information" className="t03-personal" items={data.personal} render={(p) => (
          <><strong>{p.label}</strong><span>:</span><span>{p.value}</span></>
        )} />
        <Section sid="languages" title="Languages" as="ul" items={data.languages} render={(l) => (
          <><strong>{l.name}{text(l.level) && ':'}</strong> {l.level}</>
        )} />
        <Section sid="references" title="References" className="t03-refs" items={data.references} render={(r) => (
          <>
            <strong className="t03-navy">{r.name}</strong>
            <div>{r.role}</div>
            {text(r.contact).split(',').map((line, i) => <div key={i}>{line.trim()}</div>)}
          </>
        )} />
        {customSections(data, Section)}
        <Section sid="declaration" title="Declaration" className="t03-declaration" items={[basics.declaration || '']} render={(d) => (
          <>
            <p>{d}</p>
            <div className="t03-row t03-sign"><strong>Date:</strong><strong>Signature:</strong></div>
          </>
        )} />
      </Arrange>
    </article>
  );
}
