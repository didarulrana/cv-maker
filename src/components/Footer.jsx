import { Link } from 'react-router-dom';
import { tools } from '../core/tools.js';
import { templates } from '../templates/registry.js';

const Column = ({ title, links }) => (
  <div>
    <h2>{title}</h2>
    <ul>
      {links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link className="brand" to="/">CV Maker</Link>
          <p>A free CV and job application toolkit that runs in your browser.</p>
        </div>
        <Column title="Career tools" links={tools.filter((t) => t.ready).map((t) => [t.path, t.name])} />
        <Column title="Templates" links={templates.map((t) => [`/editor/${t.id}`, t.name])} />
        <Column title="Company" links={[['/services', 'Services'], ['/about', 'About'], ['/contact', 'Contact'], ['/privacy', 'Privacy Policy']]} />
      </div>
      <div className="footer-bottom">
        <span>© 2026 CV Maker</span>
        <span>
          Made by{' '}
          <a href="https://didarulrana.github.io/" target="_blank" rel="noopener noreferrer">Didarul Islam Rana</a>
        </span>
      </div>
    </footer>
  );
}
