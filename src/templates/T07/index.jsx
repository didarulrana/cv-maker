import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T07', name: 'Grey Header', tier: 'free',
  regions: ['EU', 'ME'], // country formats this design suits
  defaultFor: 'EU', // picked when the user chooses this country
  category: 'Professional',
  description: 'A grey photo header with level bars on the side.',
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['summary', 'hobbies', 'languages', 'skills', 'software'], ['experience', 'internships', 'trainings', 'workshops', 'volunteer', 'education', 'awards', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end'],
    languages: ['name', 'level'],
    skills: true,
    software: true,
    awards: ['name', 'year'],
    hobbies: true,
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

const Bar = ({ value }) => <span className="t07-bar" role="img" aria-label={`${value}%`}><i style={{ width: `${value}%` }} /></span>;

function Section({ title, items = [], className = '', render }) {
  const shown = items.filter(filled);
  if (shown.length === 0) return null;
  return (
    <section className={className}>
      <h2>{title}</h2>
      <div className="t07-items">
        {shown.map((item, i) => <div className="t07-item" key={i}>{render(item)}</div>)}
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

function Contacts({ basics }) {
  const rows = [
    ['Phone', basics.phone],
    ['Email', basics.email],
    ['Address', basics.address],
    ...(basics.links || []).map((link) => ['Web', link.replace(/^https?:\/\/(www\.)?/i, '')]),
  ].filter(([, value]) => text(value));
  if (rows.length === 0) return null;
  return (
    <ul className="t07-contacts">
      {rows.map(([kind, value], i) => (
        <li key={i}>
          <span className="t07-icon"><svg viewBox="0 0 24 24" role="img" aria-label={kind}><path d={ICONS[kind]} /></svg></span>
          <span>{value}</span>
        </li>
      ))}
    </ul>
  );
}

export default function T07({ data }) {
  const { basics } = data;

  return (
    <article className="t07">
      <header>
        {basics.photo && <img className="t07-photo" src={basics.photo} alt="" />}
        <div className="t07-name">
          <h1>{basics.name}</h1>
          {text(basics.title) && <p>{basics.title}</p>}
        </div>
        <Contacts basics={basics} />
      </header>
      <div className="t07-body">
        <aside>
          <Arrange order={data.order}>
            <Section sid="summary" title="About Me" items={[basics.summary || '']} render={(s) => <p>{s}</p>} />
            <Section sid="hobbies" title="Hobbies" className="t07-hobbies" items={data.hobbies || []} render={(h) => h} />
            <Section sid="languages" title="Language" className="t07-levels" items={data.languages} render={(l) => {
              const value = languageValue(l.level);
              return (
                <>
                  <span>{l.name}</span>
                  <span>{value !== null && <Bar value={value} />}<small>{l.level}</small></span>
                </>
              );
            }} />
            <Section sid="skills" title="Skill" className="t07-levels" items={data.skills || []} render={(s) => {
              const [name, value] = split(s);
              return (
                <>
                  <span>{name}</span>
                  {value !== null && <span><Bar value={value} /></span>}
                </>
              );
            }} />
            <Section sid="software" title="Software" className="t07-software" items={data.software || []} render={(s) => {
              const [name, value] = split(s);
              const clean = unmarked(name);
              return (
                <>
                  <span className="t07-badge" aria-hidden="true">{clean.slice(0, 2)}</span>
                  <span className="t07-name">{name}</span>
                  {value !== null && (
                    <span className="t07-dots" role="img" aria-label={`${value}%`}>
                      {[0, 1, 2, 3, 4, 5].map((n) => <i key={n} className={n < Math.round(value * 0.06) ? 'on' : ''} />)}
                    </span>
                  )}
                </>
              );
            }} />
          </Arrange>
        </aside>
        <div>
          <Arrange order={data.order}>
            <Section sid="experience" title="Experience" items={data.experience} render={(e) => (
              <>
                <div className="t07-head">
                  <h3>{join([join([e.start, e.end], ' - '), join([e.role, e.company], ' ')], ' - ')}</h3>
                  {text(e.desc) && <p>{e.desc}</p>}
                </div>
                <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
              </>
            )} />
            {extraSections(data, Section)}
            <Section sid="education" title="Education" className="t07-pair" items={data.education} render={(e) => (
              <>
                <h3>{join([join([e.start, e.end], '-'), e.degree], ' - ')}</h3>
                <div>{e.school}</div>
              </>
            )} />
            <Section sid="awards" title="Awards" className="t07-pair t07-awards" items={data.awards} render={(a) => (
              <>
                <h3>{a.name}</h3>
                <div>{a.year}</div>
              </>
            )} />
            {customSections(data, Section)}
          </Arrange>
        </div>
      </div>
    </article>
  );
}
