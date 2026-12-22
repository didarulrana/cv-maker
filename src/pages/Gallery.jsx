import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TemplateViewer from '../components/TemplateViewer.jsx';
import Thumbnail from '../components/Thumbnail.jsx';
import { demoData } from '../core/demo.js';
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
  const [viewing, setViewing] = useState(null);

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
            <article key={t.id} className="tile">
              <div className="tile-open" onClick={() => setViewing(t)}>
                <Thumbnail template={t} data={demoData} />
              </div>
              <span className="tile-name">
                <strong>{t.name}</strong>
                <span className="badge">{t.tier === 'free' ? 'Free' : 'Paid'}</span>
              </span>
              <div className="tile-actions">
                <button type="button" className="btn" aria-label={`View ${t.name}`} onClick={() => setViewing(t)}>View</button>
                <Link className="btn btn-primary" aria-label={`Use ${t.name}`} to={`/editor/${t.id}`}>Use template</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
      {viewing && <TemplateViewer template={viewing} onClose={() => setViewing(null)} />}
    </>
  );
}
