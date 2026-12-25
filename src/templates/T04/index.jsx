import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T04', name: 'Grey Sidebar', tier: 'free',
  category: 'Modern',
  description: 'A grey sidebar with skill and language bars.',
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['education', 'hobbies', 'awards', 'software'], ['summary', 'experience', 'internships', 'trainings', 'workshops', 'volunteer', 'languages skills', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'photo', 'summary'],
    experience: ['role', 'company', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end'],
    hobbies: true,
    awards: ['name', 'year'],
    software: true,
    languages: ['name', 'level'],
    skills: true,
  },
};

const text = (value) => (value || '').trim();
const join = (parts, sep) => parts.map(text).filter(Boolean).join(sep);
const filled = (item) => [item].flatMap((v) => (typeof v === 'string' ? v : Object.values(v).flat())).some(text);

const ICONS = {
  phone: 'M8 4h8v16H8z M11 17h2',
  mail: 'M5 7h14v10H5z M5 8l7 5 7-5',
  pin: 'M12 19s-6-5-6-9a6 6 0 0 1 12 0c0 4-6 9-6 9z M12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
};

// Words people type for a language level, as a bar length.
const LEVELS = { native: 100, fluent: 85, advanced: 75, professional: 75, good: 65, intermediate: 55, conversational: 55, basic: 30, beginner: 30 };

// "Photoshop 80%" -> ['Photoshop', 80]. Without a number the bar is left out.
function split(value) {
  const match = text(value).match(/^(.*?)[\s:|–-]*(\d{1,3})\s*%\u2064?$/);
  return match ? [match[1], Math.min(100, Number(match[2]))] : [value, null];
}

const Bar = ({ value }) => <span className="t04-bar"><i style={{ width: `${value}%` }} /></span>;

function Rating({ name, value, note }) {
  return (
    <div className="t04-rating">
      <span>{name}</span>
      {value === null ? <span>{note}</span> : <Bar value={value} />}
    </div>
  );
}

const short = (name) => {
  const clean = name.replace(/[\u2063\u2064]/g, '').trim();
  const words = clean.split(/\s+/);
  return words.length > 1 ? words[0][0] + words[1][0] : clean.slice(0, 2);
};

function Section({ title, items = [], className = '', render }) {
  const shown = items.filter(filled);
  if (shown.length === 0) return null;
  return (
    <section className={className}>
      <h2>{title}</h2>
      {shown.map((item, i) => <div className="t04-item" key={i}>{render(item)}</div>)}
    </section>
  );
}

export default function T04({ data }) {
  const { basics } = data;
  const contacts = [['phone', basics.phone], ['mail', basics.email], ['pin', basics.address]].filter(([, v]) => text(v));
  const software = (data.software || []).filter(filled);

  return (
    <article className="t04">
      <header>
        <h1>{basics.name}</h1>
        {text(basics.title) && <p className="t04-title">{basics.title}</p>}
        {contacts.length > 0 && (
          <div className="t04-contacts">
            {contacts.map(([icon, value]) => (
              <span key={icon}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[icon]} /></svg>
                {value}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="t04-body">
        <aside className={basics.photo ? 'has-photo' : ''}>
          <Arrange order={data.order}>
            {basics.photo && <img className="t04-photo" src={basics.photo} alt="" />}
            <Section sid="education" title="Education" className="t04-dots" items={data.education} render={(e) => (
              <>
                <strong className="t04-years">{join([e.start, e.end], '-')}</strong>
                <h3>{e.degree}</h3>
                <div>{e.school}</div>
              </>
            )} />
            <Section sid="hobbies" title="Hobbies" className="t04-dots t04-hobbies" items={data.hobbies} render={(h) => h} />
            <Section sid="awards" title="Awards" className="t04-dots" items={data.awards} render={(a) => (
              <>
                <h4>{a.name}</h4>
                <div>{a.year}</div>
              </>
            )} />
            {software.length > 0 && (
              <div className="t04-software" sid="software">
                {software.map((item, i) => {
                  const [name, value] = split(item);
                  return (
                    <div className="t04-item" key={i}>
                      <span className="t04-box">{short(name)}</span>
                      <div>
                        {name.replace(/[\u2063\u2064]/g, '').trim().length > 3 && <div>{name}</div>}
                        {value !== null && <Bar value={value} />}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Arrange>
        </aside>

        <div className="t04-main">
          <Arrange order={data.order}>
            <Section sid="summary" title="About Me" items={[basics.summary]} render={(s) => <p>{s}</p>} />
            <Section sid="experience" title="Experience" items={data.experience} render={(e) => (
              <>
                <div className="t04-head">
                  <h3>{join([e.role, e.company], ' ')}</h3>
                  <strong>{join([e.start, e.end], ' - ')}</strong>
                  {text(e.desc) && <p>{e.desc}</p>}
                </div>
                <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
              </>
            )} />
            {extraSections(data, Section)}
            <div className="t04-pair" sid="languages skills">
              <Arrange order={data.order}>
              <Section sid="languages" title="Language" items={data.languages} render={(l) => {
                const level = text(l.level);
                const [, percent] = split(level);
                const known = LEVELS[level.replace(/[\u2063\u2064]/g, '').trim().toLowerCase().split(/\s+/)[0]];
                return <Rating name={l.name} value={percent ?? known ?? null} note={l.level} />;
              }} />
              <Section sid="skills" title="Skills" items={data.skills} render={(s) => {
                const [name, value] = split(s);
                return value === null ? name : <Rating name={name} value={value} />;
              }} />
              </Arrange>
            </div>
            {customSections(data, Section)}
          </Arrange>
        </div>
      </div>
    </article>
  );
}
