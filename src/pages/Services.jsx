import { Link } from 'react-router-dom';
import Thumbnail from '../components/Thumbnail.jsx';
import { demoData } from '../core/demo.js';
import { process, services } from '../core/services.js';
import { templates } from '../templates/registry.js';
import { useT } from '../components/i18n.jsx';

const Ask = ({ service, className = 'btn btn-primary', children }) => (
  <Link className={className} to="/contact" state={{ subject: service ? `Service request: ${service.name}` : 'Service request' }}>
    {children}
  </Link>
);

export default function Services() {
  const tr = useT();
  const [cv, letter, linkedin] = services;
  const design = templates[templates.length - 1];

  const features = [
    [cv, design && <div className="visual-page"><Thumbnail template={design} data={demoData} /></div>],
    [letter, (
      <div className="visual-letter" lang="en">
        <strong>Dear Hiring Manager,</strong>
        <p>I am writing to apply for the IT Officer position at [Company].</p>
        <p>My relevant skills include [your skills].</p>
        <p>Sincerely,<br />[Your name]</p>
      </div>
    )],
    [linkedin, (
      // A sample profile header. The site owner's own details, without phone or email.
      <div className="visual-profile" lang="en">
        <div className="cover">
          <b>Leading with knowledge,<br />growing with technology</b>
          <small>IT Support &amp; Networking</small>
        </div>
        <img className="avatar" src={demoData.basics.photo} alt="" />
        <strong>Didarul Islam (Rana)</strong>
        <span>Google Workspace | IT Support Specialist | Network Administration | MikroTik &amp; Cisco | 4+ Years Experience</span>
        <small>Dhaka, Bangladesh · <em>Contact info</em></small>
        <ul>
          <li><i>S</i>Steelmark Group</li>
          <li><i>N</i>Northern University Bangladesh</li>
        </ul>
        <div className="chips"><i>Open to</i><i>Add section</i></div>
      </div>
    )],
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="pill">{tr('Writing services')}</span>
          <h1>{tr('Get your job documents written for you')}</h1>
          <p>{tr('No time to write? Send your details and get help with your CV, cover letter or LinkedIn profile.')}</p>
          <div className="hero-actions">
            <Ask>{tr('Request a service')}</Ask>
            <Link className="btn" to="/">{tr('Make it yourself for free')}</Link>
          </div>
        </div>
        {/* The three services at a glance: CV page, cover letter, profile. */}
        <div className="stack" aria-hidden="true">
          {features.map(([service, visual]) => <div key={service.id}>{visual}</div>)}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="section-title">{tr('How it works')}</h2>
          <ol className="steps">
            {process.map(([title, text]) => (
              <li key={title} className="box"><strong>{tr(title)}</strong><span>{tr(text)}</span></li>
            ))}
          </ol>
        </div>
      </section>

      {features.map(([service, visual]) => (
        <section key={service.id} className="wrap feature">
          <div>
            <h2>{tr(service.name)}</h2>
            <p>{tr(service.text)}</p>
            <ul className="points">{service.points.map((p) => <li key={p}>{tr(p)}</li>)}</ul>
            <Ask service={service}>{tr('Request {name}', { name: tr(service.name) })}</Ask>
          </div>
          <div className="visual" aria-hidden="true">{visual}</div>
        </section>
      ))}

      <section className="band">
        <div className="wrap">
          <h2 className="section-title">{tr('Choose your service')}</h2>
          <p className="section-text">{tr('We confirm the price before any work starts.')}</p>
          <div className="card-grid three">
            {services.map((s) => (
              <article key={s.id} className="box">
                <h3>{tr(s.name)}</h3>
                <strong className="price">{s.price || tr('Price on request')}</strong>
                <ul className="points">{s.points.map((p) => <li key={p}>{tr(p)}</li>)}</ul>
                <Ask service={s}>{tr('Choose')}</Ask>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="cta">
          <h2>{tr('Prefer to do it yourself?')}</h2>
          <p>{tr('SohojCV and its career tools are free.')}</p>
          <Link className="btn" to="/">{tr('Start free')}</Link>
        </div>
      </section>
    </>
  );
}
