import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T15', name: 'Mono Dots', tier: 'free',
  category: 'Creative',
  description: 'Typewriter headings and dot ratings across the page.',
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['education', 'references'], ['summary', 'skills', 'experience', 'internships', 'trainings', 'workshops', 'volunteer', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end', 'result'],
    skills: true,
    references: ['name', 'role', 'email', 'phone'],
  },
};

const text = (value) => (value || '').trim();
const join = (parts, sep) => parts.map(text).filter(Boolean).join(sep);
const filled = (item) => [item].flatMap((v) => (typeof v === 'string' ? v : Object.values(v).flat())).some(text);
// Sample text in the editor is wrapped in invisible markers.
const unmarked = (value) => text(value).replace(/[\u2063\u2064]/g, '');

// Words people type for a language level, as a bar length.
const LEVELS = { native: 100, mother: 100, fluent: 90, advanced: 80, professional: 80, intermediate: 60, conversational: 55, basic: 35, beginner: 30 };
// "Photoshop 80%" -> ['Photoshop', 80]. Without a number the bar is left out.
function split(value) {
  const match = text(value).match(/^(.*?)[\s:|–-]*(\d{1,3})\s*%\u2064?$/);
  return match ? [match[1], Math.min(100, Number(match[2]))] : [value, null];
}
const languageValue = (level) => split(level)[1] ?? LEVELS[unmarked(level).toLowerCase().split(/\s+/)[0]] ?? null;

const Bar = ({ value }) => <span className="t15-bar" role="img" aria-label={`${value}%`}><i style={{ width: `${value}%` }} /></span>;

function Section({ title, items = [], className = '', render }) {
  const shown = items.filter(filled);
  if (shown.length === 0) return null;
  return (
    <section className={className}>
      <h2>{title}</h2>
      <div className="t15-items">
        {shown.map((item, i) => <div className="t15-item" key={i}>{render(item)}</div>)}
      </div>
    </section>
  );
}

const ICONS = {
  Phone: 'M8 5l2 4-2 1.500c1 2.500 3 4.500 5.500 5.500L15 14l4 2c0 2-1.500 3-3 3-5.500 0-11-5.500-11-11 0-1.500 1-3 3-3z',
  Email: 'M5 7.500h14v9H5z M5 8l7 5 7-5',
  Address: 'M12 19s-5.500-5-5.500-9a5.500 5.500 0 0 1 11 0c0 4-5.500 9-5.500 9z M12 8.200a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600z',
  Web: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M5 12h14 M12 5c-4 4-4 10 0 14 M12 5c4 4 4 10 0 14',
};

// Profile links get their own "social" block; any other link counts as a website.
const NETWORKS = [
  ['dribbble.com', 'Dribbble', 'Dr', ''],
  ['instagram.com', 'Instagram', 'Ig', '@'],
  ['linkedin.com', 'LinkedIn', 'in', ''],
  ['twitter.com', 'Twitter', 'X', '@'],
  ['x.com', 'X', 'X', '@'],
  ['facebook.com', 'Facebook', 'f', ''],
  ['github.com', 'GitHub', 'Gh', ''],
  ['behance.net', 'Behance', 'Be', ''],
];

function profile(link) {
  const [host, ...path] = unmarked(link).replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[?#]/)[0].split('/');
  const found = NETWORKS.find(([domain]) => host.toLowerCase() === domain);
  const handle = path.filter(Boolean).pop();
  if (!found || !handle) return null;
  const [, label, mark, prefix] = found;
  return { label, mark, handle: prefix + handle.replace(/^@/, '') };
}

function Social({ links, title }) {
  const profiles = (links || []).map(profile).filter(Boolean);
  if (profiles.length === 0) return null;
  return (
    <section className="t15-social">
      {title && <h2>{title}</h2>}
      <ul>
        {profiles.map((p, i) => (
          <li key={i}>
            <span className="t15-mark" aria-hidden="true">{p.mark}</span>
            <span><small>{p.label}:</small> <strong>{p.handle}</strong></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const LABELS = { Phone: 'Phone Number', Email: 'E-mail Address', Address: 'Location', Web: 'Website' };

function Contacts({ basics }) {
  const rows = [
    ['Phone', basics.phone],
    ['Email', basics.email],
    ['Address', basics.address],
    ...(basics.links || []).filter((link) => text(link) && !profile(link)).map((link) => ['Web', link.replace(/^https?:\/\/(www\.)?/i, '')]),
  ].filter(([, value]) => text(value));
  if (rows.length === 0) return null;
  return (
    <ul className="t15-contacts">
      {rows.map(([kind, value], i) => (
        <li key={i}>
          <span className="t15-icon"><svg viewBox="0 0 24 24" role="img" aria-label={kind}><path d={ICONS[kind]} /></svg></span>
          <span><small>{LABELS[kind]}:</small> {value}</span>
        </li>
      ))}
    </ul>
  );
}

export default function T15({ data }) {
  const { basics } = data;

  return (
    <article className="t15">
      <header>
        {basics.photo && <img className="t15-photo" src={basics.photo} alt="" />}
        <div>
          <h1>{basics.name}</h1>
          {text(basics.title) && <p className="t15-title">{basics.title}</p>}
        </div>
      </header>
      <div className="t15-intro">
        <Contacts basics={basics} />
        <div>
          <Arrange order={data.order}>
            <Section sid="summary" title="About me" items={[basics.summary || '']} render={(s) => <p>{s}</p>} />
          </Arrange>
        </div>
      </div>
      <Arrange order={data.order}>
            <Section sid="skills" title="Professional Skills" className="t15-skills" items={data.skills || []} render={(s) => {
              const [name, value] = split(s);
              return (
                <>
                  <strong>{name}</strong>
                  {value !== null && (
                    <span className="t15-dots" role="img" aria-label={`${value}%`}>
                      {Array.from({ length: 10 }, (_, n) => <i key={n} className={n < Math.round(value / 10) ? 'on' : ''} />)}
                    </span>
                  )}
                </>
              );
            }} />
          </Arrange>
      <div className="t15-body">
        <aside>
          <Social links={basics.links} title="Social Media" />
          <Arrange order={data.order}>
            <Section sid="education" title="Education" className="t15-duo" items={data.education} render={(e) => (
              <>
                <h3>{e.degree}</h3>
                <div>{e.school}</div>
                <div className="t15-muted">{join([join([e.start, e.end], ' - '), e.result], ' | ')}</div>
              </>
            )} />
            <Section sid="references" title="References" className="t15-duo" items={data.references} render={(r) => (
              <>
                <h3>{r.name}</h3>
                <div className="t15-muted">{r.role}</div>
                <div>{r.contact}</div>
              </>
            )} />
          </Arrange>
        </aside>
        <div>
          <Arrange order={data.order}>
            <Section sid="experience" title="Professional Experience" className="t15-exp" items={data.experience} render={(e) => (
              <>
                <div className="t15-head">
                  <h3>{e.role}{text(e.company) && <span> | {e.company}</span>}</h3>
                  <strong className="t15-years">{join([e.start, e.end], ' - ')}</strong>
                  {text(e.desc) && <p>{e.desc}</p>}
                </div>
                <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
              </>
            )} />
            {extraSections(data, Section)}
            {customSections(data, Section)}
          </Arrange>
        </div>
      </div>
    </article>
  );
}
