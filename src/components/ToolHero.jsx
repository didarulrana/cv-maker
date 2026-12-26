import { Link } from 'react-router-dom';
import { useT } from './i18n.jsx';

// Top section of a career tool page. The main button scrolls to the tool below.
export default function ToolHero({ title, text, action, children }) {
  const tr = useT();
  const start = (event) => event.currentTarget.closest('.tool-hero').nextElementSibling.scrollIntoView({ behavior: 'smooth' });
  return (
    <div className="tool-hero screen-only">
      <section className="hero">
        <div className="hero-copy">
          <span className="pill">{tr('Free career tool')}</span>
          <h1>{tr(title)}</h1>
          <p>{tr(text)}</p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={start}>{tr(action)}</button>
            <Link className="btn" to="/templates">{tr('Browse templates')}</Link>
          </div>
        </div>
        {children}
      </section>
    </div>
  );
}
