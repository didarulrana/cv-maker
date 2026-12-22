import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Thumbnail from '../components/Thumbnail.jsx';
import { showcaseData } from '../core/showcase.js';
import { templates } from '../templates/registry.js';

const steps = [
  ['Pick a template', 'Choose the layout you like.'],
  ['Fill in your details', 'The preview updates as you type.'],
  ['Save as PDF', 'A4 size, with selectable text.'],
];

export default function Gallery() {
  const list = useRef(null);
  const first = templates[0];

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>Your CV, ready to send today</h1>
            <p>Fill in one form, watch the page take shape, and save it as a PDF. Free, with no sign-up.</p>
            <div className="actions">
              {first && <Link className="btn btn-accent" to={`/editor/${first.id}`}>Create my CV</Link>}
              <button type="button" className="btn btn-ghost" onClick={() => list.current.scrollIntoView({ behavior: 'smooth' })}>
                See templates
              </button>
            </div>
          </div>
          {first && <div className="hero-sheet"><Thumbnail template={first} data={showcaseData} /></div>}
        </div>
      </section>

      <div className="wrap">
        <ol className="steps">
          {steps.map(([title, text]) => (
            <li key={title}><strong>{title}</strong><span>{text}</span></li>
          ))}
        </ol>

        <h2 ref={list} className="section-title">Templates</h2>
        <div className="grid">
          {templates.map((t) => (
            <Link key={t.id} className="tile" to={`/editor/${t.id}`}>
              <Thumbnail template={t} data={showcaseData} />
              <span className="tile-name">
                <strong>{t.name}</strong>
                <span className="badge">{t.tier === 'free' ? 'Free' : 'Paid'}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
