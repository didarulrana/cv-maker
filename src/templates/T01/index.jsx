import './style.css';

export const meta = { id: 'T01', name: 'Classic', tier: 'free' };

export default function T01({ data }) {
  const { basics, skills } = data;
  const contact = [basics.email, basics.phone, basics.address].filter(Boolean);

  return (
    <article className="t01">
      <header>
        <h1>{basics.name}</h1>
        {basics.title && <p>{basics.title}</p>}
        {contact.length > 0 && <p className="t01-contact">{contact.join(' | ')}</p>}
      </header>
      {basics.summary && (
        <section>
          <h2>Summary</h2>
          <p>{basics.summary}</p>
        </section>
      )}
      {skills.length > 0 && (
        <section>
          <h2>Skills</h2>
          <ul>
            {skills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </section>
      )}
    </article>
  );
}
