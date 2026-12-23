import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import TemplateViewer from '../components/TemplateViewer.jsx';
import Thumbnail from '../components/Thumbnail.jsx';
import { demoData } from '../core/demo.js';
import { countries } from '../core/countries.js';
import { tools } from '../core/tools.js';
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
  const { state, key } = useLocation();
  const scrollToTemplates = () => list.current.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    if (state?.section !== 'templates') return undefined;
    const timer = setTimeout(scrollToTemplates, 60);
    return () => clearTimeout(timer);
  }, [state, key]);

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>Your CV, ready to send today</h1>
            <p>Write once, get the CV format for the country you need.</p>
            <ul className="stamps" aria-label="Country formats">
              {countries.map((c) => <li key={c.code}>{c.name}{!c.ready && <small> soon</small>}</li>)}
            </ul>
            <div className="actions">
              {first && <Link className="btn btn-accent" to={`/editor/${first.id}`}>Create my CV</Link>}
              <button type="button" className="btn btn-ghost" onClick={scrollToTemplates}>See templates</button>
            </div>
          </div>
          <div className="sample-card" aria-hidden="true">
            <strong>SAMPLE NAME</strong>
            <span>IT Officer</span>
            <b>SUMMARY</b>
            <span>[Short summary]</span>
            <b>EXPERIENCE</b>
            <span>[Job title] · [Company]</span>
            <b>EDUCATION</b>
            <span>[Degree] · [Institution]</span>
          </div>
        </div>
      </section>

      <div className="wrap">
        <h2 className="section-title">Career Tools</h2>
        <div className="tool-grid">
          {tools.map((t) => (
            <article key={t.path} className="tool-card" style={{ borderTopColor: t.color }}>
              <h3>{t.name}</h3>
              <p>{t.text}</p>
              {t.ready ? <Link to={t.path}>Open →</Link> : <span className="soon">Coming soon</span>}
            </article>
          ))}
        </div>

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
