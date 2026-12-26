import './style.css';
import Arrange from '../../components/Arrange.jsx';
import customSections from '../../components/customSections.jsx';
import extraSections from '../../components/ExtraSections.jsx';
import { extraFields } from '../../core/fields.js';

export const meta = { id: 'T06', name: 'Header Band', tier: 'free',
  regions: ['US', 'EU'], // country formats this design suits
  category: 'Modern',
  description: 'A wide name header above education and experience.',
  featured: true, // shown on the home page
  // Only what the original design has.
  columns: 2,
  // Section order of the design, one list per column.
  layout: [['summary', 'skills'], ['education references', 'experience', 'internships', 'trainings', 'workshops', 'volunteer', 'awards', 'custom']],
  fields: {
    ...extraFields,
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'photo', 'summary'],
    experience: ['role', 'company', 'location', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'start', 'end'],
    references: ['name', 'role', 'email', 'phone'],
    skills: true,
    awards: ['name', 'year'],
  },
};

const text = (value) => (value || '').trim();
const join = (parts, sep) => parts.map(text).filter(Boolean).join(sep);
const filled = (item) => [item].flatMap((v) => (typeof v === 'string' ? v : Object.values(v).flat())).some(text);
// Sample text in the editor is wrapped in invisible markers.
const unmarked = (value) => text(value).replace(/[\u2063\u2064]/g, '');

const ICONS = {
  mail: 'M5 7.5h14v9H5z M5 8l7 5 7-5',
  phone: 'M8 5l2 4-2 1.5c1 2.5 3 4.500 5.5 5.500L15 14l4 2c0 2-1.5 3-3 3-5.5 0-11-5.5-11-11 0-1.5 1-3 3-3z',
  pin: 'M12 19s-5.5-5-5.5-9a5.5 5.5 0 0 1 11 0c0 4-5.5 9-5.5 9z M12 8.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6z',
  web: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M5 12h14 M12 5c-4 4-4 10 0 14 M12 5c4 4 4 10 0 14',
};

// Profile links are listed under the name; any other link counts as a website.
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

// "Figma 80%" -> ['Figma', 80]. Without a number no dots are drawn.
function split(value) {
  const match = text(value).match(/^(.*?)[\s:|–-]*(\d{1,3})\s*%\u2064?$/);
  return match ? [match[1], Math.min(100, Number(match[2]))] : [value, null];
}

function Section({ title, items = [], className = '', render }) {
  const shown = items.filter(filled);
  if (shown.length === 0) return null;
  return (
    <section className={className}>
      <h2>{title}</h2>
      {shown.map((item, i) => <div className="t06-item" key={i}>{render(item)}</div>)}
    </section>
  );
}

export default function T06({ data }) {
  const { basics } = data;
  const links = (basics.links || []).filter(text);
  const profiles = links.map(profile).filter(Boolean);
  const contacts = [
    ['mail', basics.email],
    ['phone', basics.phone],
    ['pin', basics.address],
    ...links.filter((link) => !profile(link)).map((link) => ['web', link.replace(/^https?:\/\//i, '')]),
  ].filter(([, value]) => text(value));
  const skills = (data.skills || []).filter(filled).map(split);

  return (
    <article className="t06">
      <header className={basics.photo ? 'has-photo' : ''}>
        {basics.photo && <img className="t06-photo" src={basics.photo} alt="" />}
        <div className="t06-band">
          <h1>{basics.name}</h1>
          {text(basics.title) && <p className="t06-title">{basics.title}</p>}
        </div>
        <div className="t06-contacts">
          {contacts.map(([icon, value], i) => (
            <span key={i}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[icon]} /></svg>
              {value}
            </span>
          ))}
        </div>
      </header>

      <div className="t06-body">
        <aside>
          <Arrange order={data.order}>
            <Section sid="summary" title="About Me" items={[basics.summary]} render={(s) => <p>{s}</p>} />
            {profiles.length > 0 && (
              <section>
                <h2>Social Media Account</h2>
                {profiles.map((p, i) => (
                  <div className="t06-profile" key={i}>
                    <span className="t06-mark">{p.mark}</span>
                    <div>
                      <small>{p.label}:</small>
                      <strong>{p.handle}</strong>
                    </div>
                  </div>
                ))}
              </section>
            )}
            {skills.length > 0 && (
              <section sid="skills">
                <h2>Professional Skills</h2>
                {skills.map(([name, value], i) => (
                  <div className="t06-skill" key={i}>
                    <div>{name}</div>
                    {value !== null && (
                      <div className="t06-rating" role="img" aria-label={`${value}%`}>
                        {Array.from({ length: 10 }, (_, n) => <i key={n} className={n < Math.round(value / 10) ? 'on' : ''} />)}
                      </div>
                    )}
                  </div>
                ))}
              </section>
            )}
          </Arrange>
        </aside>

        <div className="t06-main">
          <Arrange order={data.order}>
            <div className="t06-pair" sid="education references">
              <Arrange order={data.order}>
              <Section sid="education" title="Latest Education" items={data.education} render={(e) => {
                // "Master Degree, Communication" prints the subject on its own line.
                const [degree, ...subject] = text(e.degree).split(', ');
                return (
                  <>
                    <h3>{degree}</h3>
                    {subject.length > 0 && <div className="t06-muted">{subject.join(', ')}</div>}
                    <div>{join([e.school, join([e.start, e.end], '-')], ' | ')}</div>
                  </>
                );
              }} />
              <Section sid="references" title="References" items={data.references} render={(r) => (
                <>
                  <h3>{r.name}</h3>
                  <div className="t06-muted">{r.role}</div>
                  <div>{r.contact}</div>
                </>
              )} />
              </Arrange>
            </div>
            <Section sid="experience" title="Latest Professional Experience" className="t06-timeline" items={data.experience} render={(e) => (
              <>
                <div>
                  <strong className="t06-years">{join([e.start, e.end], ' - ')}</strong>
                  <h4>{e.role}</h4>
                  <h4>{e.company}</h4>
                  <div className="t06-muted">{e.location}</div>
                </div>
                <div>
                  {text(e.desc) && <p>{e.desc}</p>}
                  <ul>{(e.bullets || []).filter(text).map((b, i) => <li key={i}>{b}</li>)}</ul>
                </div>
              </>
            )} />
            {extraSections(data, Section)}
            <Section sid="awards" title="Awards" className="t06-awards" items={data.awards} render={(a) => (
              <>
                <h3>{a.name}</h3>
                <div className="t06-muted">{a.year}</div>
              </>
            )} />
            {customSections(data, Section)}
          </Arrange>
        </div>
      </div>
    </article>
  );
}
