import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import TemplateViewer from '../components/TemplateViewer.jsx';
import Thumbnail from '../components/Thumbnail.jsx';
import { demoData } from '../core/demo.js';
import Icon from '../components/Icon.jsx';
import { countries } from '../core/countries.js';
import { faqs, reasons, ticks, tips } from '../core/home.js';
import { tools } from '../core/tools.js';
import { templates } from '../templates/registry.js';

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
        <div className="hero-copy">
          <span className="pill">Free CV maker for job seekers</span>
          <h1>Your CV, ready to send today</h1>
          <p>Pick a template, fill in your details, watch the preview and save it as a PDF.</p>
          <div className="hero-actions">
            {first && <Link className="btn btn-primary" to={`/editor/${first.id}`}>Create my CV</Link>}
            <button type="button" className="btn" onClick={scrollToTemplates}>See templates</button>
          </div>
          <ul className="stamps" aria-label="Country formats">
            {countries.map((c) => <li key={c.code}>{c.name}{!c.ready && <small> soon</small>}</li>)}
          </ul>
          <ul className="ticks">
            {ticks.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 ref={list} className="section-title">CV templates</h2>
          <p className="section-text">Look inside a design first, then use the one you like.</p>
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
      </section>

      <section className="wrap">
        <h2 className="section-title">Why use CV Maker?</h2>
        <p className="section-text">Simple things that save you time when you apply.</p>
        <div className="card-grid three">
          {reasons.map(([icon, title, text]) => (
            <article key={title} className="box">
              <Icon name={icon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="section-title">Career tools</h2>
          <p className="section-text">Everything else you need for an application.</p>
          <div className="card-grid three">
            {first && (
              <article className="box">
                <Icon name="file" />
                <h3>CV Maker</h3>
                <p>Build a CV with a live preview and save it as a PDF.</p>
                <Link className="btn btn-primary" to={`/editor/${first.id}`}>Start your CV</Link>
              </article>
            )}
            {tools.map((t) => (
              <article key={t.path} className="box">
                <Icon name={t.icon} color={t.color} />
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                {t.ready ? <Link className="btn btn-primary" to={t.path}>{t.action}</Link> : <span className="soon">Coming soon</span>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2 className="section-title">CV tips</h2>
        <p className="section-text">Small changes that make a CV easier to read.</p>
        <div className="card-grid four">
          {tips.map(([title, text]) => (
            <article key={title} className="box">
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap faq">
        <h2 className="section-title">Frequently asked questions</h2>
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>

      <section className="wrap">
        <div className="cta">
          <h2>Ready for your next interview?</h2>
          <p>Make your CV now and download it as a PDF.</p>
          {first && <Link className="btn" to={`/editor/${first.id}`}>Create my CV</Link>}
        </div>
      </section>

      {viewing && <TemplateViewer template={viewing} onClose={() => setViewing(null)} />}
    </>
  );
}
