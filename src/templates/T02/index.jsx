import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T02', name: 'Green Profile', tier: 'free',
  regions: ['EU'], // country formats this design suits
  category: 'Creative',
  description: 'A green accent with your photo and contacts up front.',
  featured: true, // shown on the home page
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['skills', 'education', 'languages'], ['summary', 'experience', 'internships', 'trainings', 'workshops', 'volunteer', 'projects', 'certifications', 'references', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end'],
    skills: true,
    references: ['name', 'role', 'email', 'phone'],
  },
};

const text = (value) => (value || '').trim();
const join = (parts, sep) => parts.map(text).filter(Boolean).join(sep);
const filled = (item) => [item].flatMap((v) => (typeof v === 'string' ? v : Object.values(v).flat())).some(text);
const short = (link) => link.replace(/https?:\/\/(www\.)?/i, '').replace(/\/$/, '');

const ICONS = {
  phone: 'M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2 5.6 1.4V21C10.6 21 3 13.4 3 3h4.4l1.4 5.6z',
  mail: 'M2 5h20v14H2zm2 2v1l8 5 8-5V7zm0 3.4V17h16v-6.6l-8 5z',
  link: 'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5 1.4 1.4L14.4 5.4a3 3 0 0 1 4.2 4.2l-3 3a3 3 0 0 1-4.2 0zm4-4a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5-1.4-1.4-1.5 1.5a3 3 0 0 1-4.2-4.2l3-3a3 3 0 0 1 4.2 0z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7m0 4.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5',
  linkedin: 'M5 9h3v10H5zm1.5-5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6M10 9h3v1.5c1-2.300 6-2.500 6 2V19h-3v-5.500c0-2-3-2-3 0V19h-3z',
  facebook: 'M14 8h3V4h-3c-3 0-4 2-4 4.500V11H7v4h3v7h4v-7h3l1-4h-4V9c0-.700.300-1 1-1',
  twitter: 'M4 4h4.500l4 5.500L17.200 4H20l-6.200 7.200L20.500 20H16l-4.400-6L6.400 20H3.600l6.700-7.700z',
};

const SOCIAL = [
  ['linkedin', /linkedin\./i],
  ['facebook', /facebook\.|fb\.com/i],
  ['twitter', /twitter\.|(^|\/)x\.com|^\u2063?@/i],
];
const socialIcon = (link) => SOCIAL.find(([, pattern]) => pattern.test(link))?.[0];

function Icon({ name }) {
  return (
    <span className="t02-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path fillRule="evenodd" d={ICONS[name]} /></svg>
    </span>
  );
}

function Contact({ icon, label, value }) {
  if (!text(value)) return null;
  return (
    <div className="t02-contact">
      <Icon name={icon} />
      <div><span>{label}</span>{value}</div>
    </div>
  );
}

function Section({ title, items, className = '', render }) {
  const shown = items.filter(filled);
  if (shown.length === 0) return null;
  return (
    <section className={className}>
      <h2>{title}</h2>
      <div className="t02-items">
        {shown.map((item, i) => <div className="t02-item" key={i}>{render(item)}</div>)}
      </div>
    </section>
  );
}

// "Copywriting 70%" draws a bar; a skill without a percentage is plain text.
function skill(value) {
  const match = value.match(/^(.*?)[\s:|–-]*(\d{1,3})\s*%\s*$/);
  if (!match) return value;
  return (
    <div className="t02-skill">
      <span>{match[1]}</span>
      <span className="t02-bar"><i style={{ width: `${Math.min(100, Number(match[2]))}%` }} /></span>
    </div>
  );
}

export default function T02({ data }) {
  const { basics } = data;
  const links = basics.links.filter(text);
  const social = links.filter(socialIcon);
  const websites = links.filter((link) => !socialIcon(link));

  return (
    <article className="t02">
      <aside>
        <Arrange order={data.order}>
          {basics.photo && <img className="t02-photo" src={basics.photo} alt="" />}
          <h1>{basics.name}</h1>
          {text(basics.title) && <p className="t02-title">{basics.title}</p>}
          <div className="t02-contacts">
            <Contact icon="phone" label="Phone Number:" value={basics.phone} />
            <Contact icon="mail" label="E-mail Address:" value={basics.email} />
            <Contact icon="link" label="Website:" value={websites.map(short).join(', ')} />
            <Contact icon="pin" label="Location:" value={basics.address} />
          </div>
          <Section sid="skills" title="Professional Skills" className="t02-skills" items={data.skills} render={skill} />
          <Section sid="education" title="Education" items={data.education} render={(e) => (
            <>
              <h3>{e.degree}</h3>
              <div className="t02-muted">{join([e.school, e.location], ', ')}</div>
              <div className="t02-muted">{join([join([e.start, e.end], ' - '), e.result], ' | ')}</div>
            </>
          )} />
          <Section sid="languages" title="Languages" items={data.languages} render={(l) => (
            <>{l.name}{text(l.level) && ` (${text(l.level)})`}</>
          )} />
        </Arrange>
      </aside>

      <div className="t02-main">
        <Arrange order={data.order}>
          {social.length > 0 && (
            <div className="t02-social">
              {social.map((link, i) => (
                <span key={i}><Icon name={socialIcon(link)} />{short(link).replace(/^.*\//, '')}</span>
              ))}
            </div>
          )}
          <Section sid="summary" title="About Me" items={[basics.summary]} render={(s) => <p className="t02-about">{s}</p>} />
          <Section sid="experience" title="Professional Experience" items={data.experience} render={(e) => (
            <>
              <div className="t02-head">
                <h3>{join([e.role, e.company], ', ')}</h3>
                <div className="t02-muted">{join([join([e.start, e.end], ' - '), e.location], ' | ')}</div>
                {text(e.desc) && <p>{e.desc}</p>}
              </div>
              <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
            </>
          )} />
          {extraSections(data, Section)}
          <Section sid="projects" title="Projects" items={data.projects} render={(p) => (
            <>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="t02-muted">{p.link}</div>
            </>
          )} />
          <Section sid="certifications" title="Certifications" items={data.certifications} render={(c) => (
            <>
              <h3>{c.name}</h3>
              <div className="t02-muted">{join([c.issuer, c.year], ', ')}</div>
            </>
          )} />
          <Section sid="references" title="References" className="t02-refs" items={data.references} render={(r) => (
            <>
              <h3>{r.name}</h3>
              <div className="t02-muted">{r.role}</div>
              {text(r.contact).split(',').map((line, i) => <div key={i}>{line.trim()}</div>)}
            </>
          )} />
          {customSections(data, Section)}
        </Arrange>
      </div>
    </article>
  );
}
