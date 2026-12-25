import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { reasons } from '../core/home.js';
import { useT } from '../components/i18n.jsx';
import { PORTFOLIO_URL } from '../core/config.js';

export default function About() {
  const tr = useT();
  return (
    <>
      <div className="wrap prose about">
        <h1>{tr('About')}</h1>
        <p>{tr('SohojCV is a free tool for making a clean CV: pick a template, fill in the form, check the live preview and save it as a PDF.')}</p>
        <p>{tr('You do not need an account. Your CVs stay in your own browser.')}</p>
        <p>
          {tr('Made by')} <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">Didarul Islam Rana</a>{tr(', an IT professional in Dhaka, Bangladesh.')}
        </p>
        <p><Link className="btn btn-primary" to="/">{tr('Make your CV')}</Link></p>
      </div>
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
    </>
  );
}
