import './style.css';

export const meta = { id: 'T01', name: 'Classic', tier: 'free' };

const join = (parts, sep = ' | ') => parts.filter((p) => p && p.trim()).join(sep);
const filled = (item) => Object.values(item).some((v) => [v].flat().join('').trim());

function Section({ title, items, render }) {
  const shown = items.filter((item) => (typeof item === 'string' ? item.trim() : filled(item)));
  if (shown.length === 0) return null;
  return (
    <section>
      <h2>{title}</h2>
      {shown.map((item, i) => <div key={i}>{render(item)}</div>)}
    </section>
  );
}

export default function T01({ data }) {
  const { basics } = data;
  return (
    <article className="t01">
      <header>
        {basics.photo && <img className="t01-photo" src={basics.photo} alt="" />}
        <h1>{basics.name}</h1>
        <p>{basics.title}</p>
        <p className="t01-contact">{join([basics.email, basics.phone, basics.address, ...basics.links])}</p>
      </header>
      <Section title="Summary" items={[basics.summary]} render={(s) => <p>{s}</p>} />
      <Section title="Experience" items={data.experience} render={(e) => (
        <>
          <strong>{join([e.role, e.company], ', ')}</strong>
          <div>{join([e.start, e.end], ' - ')}</div>
          <ul>{(e.bullets || []).filter((b) => b.trim()).map((b, i) => <li key={i}>{b}</li>)}</ul>
        </>
      )} />
      <Section title="Education" items={data.education} render={(e) => (
        <p><strong>{join([e.degree, e.school], ', ')}</strong><br />{join([join([e.start, e.end], ' - '), e.result])}</p>
      )} />
      <Section title="Skills" items={data.skills} render={(s) => s} />
      <Section title="Languages" items={data.languages} render={(l) => join([l.name, l.level], ' - ')} />
      <Section title="Projects" items={data.projects} render={(p) => (
        <p><strong>{p.name}</strong><br />{p.desc}<br />{p.link}</p>
      )} />
      <Section title="Certifications" items={data.certifications} render={(c) => join([c.name, c.issuer, c.year], ', ')} />
      <Section title="References" items={data.references} render={(r) => join([r.name, r.role, r.contact], ', ')} />
    </article>
  );
}
