import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TemplateViewer from '../components/TemplateViewer.jsx';
import Thumbnail from '../components/Thumbnail.jsx';
import { demoData } from '../core/demo.js';
import TemplateCarousel from '../components/TemplateCarousel.jsx';
import Icon from '../components/Icon.jsx';
import { countries } from '../core/countries.js';
import { faqs, reasons, ticks, tips } from '../core/home.js';
import { tools } from '../core/tools.js';
import { templates } from '../templates/registry.js';
import { useT } from '../components/i18n.jsx';

export default function Gallery() {
  const tr = useT();
  const list = useRef(null);
  const first = templates[0];
  const featured = templates.filter((t) => t.featured).slice(0, 6);
  const [viewing, setViewing] = useState(null);
  const scrollToTemplates = () => list.current.scrollIntoView({ behavior: 'smooth' });

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="pill">{tr('Free CV maker for job seekers')}</span>
          <h1>{tr('Your CV, ready to send today')}</h1>
          <p>{tr('Pick a template, fill in your details, watch the preview and save it as a PDF.')}</p>
          <div className="hero-actions">
            {first && <Link className="btn btn-primary" to={`/editor/${first.id}`}>{tr('Create my CV')}</Link>}
            <button type="button" className="btn" onClick={scrollToTemplates}>{tr('See templates')}</button>
          </div>
          <ul className="stamps" aria-label={tr('Country formats')}>
            {countries.map((c) => <li key={c.code}>{tr(c.name)}{!c.ready && <small> {tr('soon')}</small>}</li>)}
          </ul>
          <ul className="ticks">
            {ticks.map((t) => <li key={t}>{tr(t)}</li>)}
          </ul>
        </div>
        {/* Real pages from the templates; wide screens only. */}
        {featured.length > 1 && (
          <div className="hero-pages" aria-hidden="true">
            {[featured[1], featured[0]].map((t) => <Thumbnail key={t.id} template={t} data={demoData} />)}
          </div>
        )}
      </section>

      <section className="band">
        <div className="wrap">
          <h2 ref={list} className="section-title">{tr('CV templates')}</h2>
          <p className="section-text">{tr('Look inside a design first, then use the one you like.')}</p>
          <TemplateCarousel templates={featured} onView={setViewing} stop={Boolean(viewing)} />
          <p className="view-all"><Link className="btn" to="/templates">{tr('View All Templates')}</Link></p>
        </div>
      </section>

      <section className="wrap">
        <h2 className="section-title">{tr('Why use SohojCV?')}</h2>
        <p className="section-text">{tr('Simple things that save you time when you apply.')}</p>
        <div className="card-grid three">
          {reasons.map(([icon, title, text]) => (
            <article key={title} className="box">
              <Icon name={icon} />
              <h3>{tr(title)}</h3>
              <p>{tr(text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="section-title">{tr('Career tools')}</h2>
          <p className="section-text">{tr('Everything else you need for an application.')}</p>
          <div className="card-grid three">
            {first && (
              <article className="box">
                <Icon name="file" />
                <h3>{tr('SohojCV')}</h3>
                <p>{tr('Build a CV with a live preview and save it as a PDF.')}</p>
                <Link className="btn btn-primary" to={`/editor/${first.id}`}>{tr('Start your CV')}</Link>
              </article>
            )}
            {tools.map((t) => (
              <article key={t.path} className="box">
                <Icon name={t.icon} color={t.color} />
                <h3>{tr(t.name)}</h3>
                <p>{tr(t.text)}</p>
                {t.ready ? <Link className="btn btn-primary" to={t.path}>{tr(t.action)}</Link> : <span className="soon">{tr('Coming soon')}</span>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2 className="section-title">{tr('CV tips')}</h2>
        <p className="section-text">{tr('Small changes that make a CV easier to read.')}</p>
        <div className="card-grid four">
          {tips.map(([title, text]) => (
            <article key={title} className="box">
              <h3>{tr(title)}</h3>
              <p>{tr(text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap faq">
        <h2 className="section-title">{tr('Frequently asked questions')}</h2>
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{tr(question)}</summary>
            <p>{tr(answer)}</p>
          </details>
        ))}
      </section>

      <section className="wrap">
        <div className="cta">
          <h2>{tr('Ready for your next interview?')}</h2>
          <p>{tr('Make your CV now and download it as a PDF.')}</p>
          {first && <Link className="btn" to={`/editor/${first.id}`}>{tr('Create my CV')}</Link>}
        </div>
      </section>

      {viewing && <TemplateViewer template={viewing} onClose={() => setViewing(null)} />}
    </>
  );
}
