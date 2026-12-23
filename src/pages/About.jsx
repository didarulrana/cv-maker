import { Link } from 'react-router-dom';
import { useT } from '../components/i18n.jsx';
import { PORTFOLIO_URL } from '../core/config.js';

export default function About() {
  const tr = useT();
  return (
    <div className="wrap prose">
      <h1>{tr('About')}</h1>
      <p>{tr('CV Maker is a free tool for making a clean CV: pick a template, fill in the form, check the live preview and save it as a PDF.')}</p>
      <p>{tr('You do not need an account. Your CVs stay in your own browser.')}</p>
      <p>
        {tr('Made by')} <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">Didarul Islam Rana</a>{tr(', an IT professional in Dhaka, Bangladesh.')}
      </p>
      <p><Link className="btn btn-primary" to="/">{tr('Make your CV')}</Link></p>
    </div>
  );
}
