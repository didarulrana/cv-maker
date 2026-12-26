import { Link } from 'react-router-dom';
import { tools } from '../core/tools.js';
import { templates } from '../templates/registry.js';
import { useT } from './i18n.jsx';
import HomeLink from './HomeLink.jsx';

const Column = ({ title, links }) => (
  <div>
    <h2>{title}</h2>
    <ul>
      {links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
    </ul>
  </div>
);

export default function Footer() {
  const tr = useT();
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <HomeLink dark />
          <p>{tr('A free CV and job application toolkit that runs in your browser.')}</p>
        </div>
        <Column title={tr('Career tools')} links={tools.filter((t) => t.ready).map((t) => [t.path, tr(t.name)])} />
        <Column
          title={tr('Templates')}
          links={[...templates.slice(0, 5).map((t) => [`/editor/${t.id}`, t.name]), ['/templates', tr('View all {n} templates', { n: templates.length })]]}
        />
        <Column title={tr('Company')} links={[['/services', tr('Services')], ['/about', tr('About')], ['/contact', tr('Contact')], ['/privacy', tr('Privacy Policy')]]} />
      </div>
      <div className="footer-bottom">
        <span>© 2026 SohojCV</span>
        <span>
          {tr('Made by')}{' '}
          <a href="https://didarulrana.github.io/" target="_blank" rel="noopener noreferrer">Didarul Islam Rana</a>
        </span>
      </div>
    </footer>
  );
}
