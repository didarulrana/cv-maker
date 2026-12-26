import '@fontsource/carlito/400.css';
import '@fontsource/carlito/700.css';
import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T01', name: 'Classic Two Column', tier: 'free',
  regions: ['ME'], // country formats this design suits
  defaultFor: 'BD', // picked when the user chooses this country
  category: 'Professional',
  description: 'Two columns with a photo, for experience-rich CVs.',
  featured: true, // shown on the home page
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['summary', 'education', 'certifications', 'languages', 'references'], ['experience', 'internships', 'trainings', 'workshops', 'volunteer', 'skills', 'projects', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'location', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'location', 'start', 'end', 'result'],
    certifications: ['name', 'issuer', 'year'],
    skills: true,
    languages: ['name', 'level'],
    references: ['name', 'role', 'email', 'phone'],
  },
};

const text = (value) => (value || '').trim();
const join = (parts, sep) => parts.map(text).filter(Boolean).join(sep);
const filled = (item) => [item].flatMap((v) => (typeof v === 'string' ? v : Object.values(v).flat())).some(text);

const ICONS = {
  phone: 'M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2 5.6 1.4V21C10.6 21 3 13.4 3 3h4.4l1.4 5.6z',
  mail: 'M2 5h20v14H2zm2 2v1l8 5 8-5V7zm0 3.4V17h16v-6.6l-8 5z',
  link: 'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5 1.4 1.4L14.4 5.4a3 3 0 0 1 4.2 4.2l-3 3a3 3 0 0 1-4.2 0zm4-4a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5-1.4-1.4-1.5 1.5a3 3 0 0 1-4.2-4.2l3-3a3 3 0 0 1 4.2 0z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7m0 4.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5',
  calendar: 'M6 2h2v2h8V2h2v2h3v18H3V4h3zM5 10v10h14V10z',
};

function Info({ icon, children }) {
  if (!text(children)) return null;
  return (
    <span className="t01-info">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d={ICONS[icon]} /></svg>
      {children}
    </span>
  );
}

function Section({ title, items, className = '', as: List = 'div', render }) {
  const shown = items.filter(filled);
  if (shown.length === 0) return null;
  const Item = List === 'div' ? 'div' : 'li';
  return (
    <section className={className}>
      <h2>{title}</h2>
      <List>
        {shown.map((item, i) => <Item className="t01-item" key={i}>{render(item)}</Item>)}
      </List>
    </section>
  );
}

// "Networking: LAN, WAN" shows the part before the colon in bold.
function skill(value) {
  const match = value.match(/^([^:]{1,40}:)(.*)$/);
  return match ? <><strong>{match[1]}</strong>{match[2]}</> : value;
}

export default function T01({ data }) {
  const { basics } = data;
  return (
    <article className="t01">
      <header className="t01-header">
        <div>
          <h1>{basics.name}</h1>
          {text(basics.title) && <p className="t01-title">{basics.title}</p>}
          <p className="t01-contact">
            <Info icon="phone">{basics.phone}</Info>
            <Info icon="mail">{basics.email}</Info>
            {basics.links.filter(text).map((link, i) => <Info key={i} icon="link">{link}</Info>)}
          </p>
          <p className="t01-contact"><Info icon="pin">{basics.address}</Info></p>
        </div>
        {basics.photo && <img className="t01-photo" src={basics.photo} alt="" />}
      </header>

      <div className="t01-columns">
        <div>
          <Arrange order={data.order}>
            <Section sid="summary" title="SUMMARY" items={[basics.summary]} render={(s) => <p className="t01-summary">{s}</p>} />
            <Section sid="education" title="EDUCATION" className="t01-ruled" items={data.education} render={(e) => (
              <>
                <h3>{e.degree}</h3>
                <div className="t01-org">{e.school}</div>
                <div>{e.result}</div>
                <div className="t01-row">
                  <Info icon="calendar">{join([e.start, e.end], ' – ')}</Info>
                  <Info icon="pin">{e.location}</Info>
                </div>
              </>
            )} />
            <Section sid="certifications" title="Certifications & Training" className="t01-ruled" items={data.certifications} render={(c) => (
              <>
                <h3>{c.name}</h3>
                <div className="t01-row t01-blue"><span>{c.issuer}</span><span>{c.year}</span></div>
              </>
            )} />
            <Section sid="languages" title="LANGUAGES" as="ul" className="t01-keep" items={data.languages} render={(l) => (
              <>{l.name}{text(l.level) && ` (${text(l.level)})`}</>
            )} />
            <Section sid="references" title="REFERENCE" as="ol" className="t01-ruled" items={data.references} render={(r) => (
              <>
                <div>{r.name}</div>
                <div>{r.role}</div>
                {text(r.contact).split(',').map((line, i) => <div key={i}>{line.trim()}</div>)}
              </>
            )} />
          </Arrange>
        </div>

        <div>
          <Arrange order={data.order}>
            <Section sid="experience" title="EXPERIENCE" className="t01-ruled" items={data.experience} render={(e) => (
              <>
                <div className="t01-head">
                  <h3 className="t01-role">{e.role}</h3>
                  <div className="t01-org">{e.company}</div>
                  <div className="t01-row">
                    <span>{join([e.start, e.end], ' – ')}</span>
                    <span>{e.location}</span>
                  </div>
                  {text(e.desc) && <div>{e.desc}</div>}
                </div>
                <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
              </>
            )} />
            {extraSections(data, Section, 't01-ruled')}
            <Section sid="skills" title="TECHNICAL SKILLS" as="ul" className="t01-keep" items={data.skills} render={skill} />
            <Section sid="projects" title="PROJECTS" className="t01-ruled" items={data.projects} render={(p) => (
              <>
                <h3>{p.name}</h3>
                <div>{p.desc}</div>
                <div className="t01-blue">{p.link}</div>
              </>
            )} />
            {customSections(data, Section, 't01-ruled')}
          </Arrange>
        </div>
      </div>
    </article>
  );
}
