import { Link } from 'react-router-dom';
import Thumbnail from './Thumbnail.jsx';
import { demoData } from '../core/demo.js';
import { useT } from './i18n.jsx';

// One template with its preview and buttons. `details` adds the category and description.
export default function TemplateCard({ template, onView, details }) {
  const tr = useT();
  return (
    <article className="tile">
      <div className="tile-open" onClick={() => onView(template)}>
        <Thumbnail template={template} data={demoData} />
      </div>
      <span className="tile-name">
        <strong>{template.name}</strong>
        <span className="badge">{tr(template.tier === 'free' ? 'Free' : 'Paid')}</span>
      </span>
      {details && (
        <>
          {template.category && <span className="tile-category">{tr(template.category)}</span>}
          {template.description && <p className="tile-text">{tr(template.description)}</p>}
        </>
      )}
      <div className="tile-actions">
        <button type="button" className="btn" aria-label={tr('View {name}', { name: template.name })} onClick={() => onView(template)}>{tr('View')}</button>
        <Link className="btn btn-primary" aria-label={tr('Use {name}', { name: template.name })} to={`/editor/${template.id}`}>{tr('Use template')}</Link>
      </div>
    </article>
  );
}
