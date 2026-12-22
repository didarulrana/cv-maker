import { Link } from 'react-router-dom';
import { templates } from '../templates/registry.js';

export default function Gallery() {
  return (
    <>
      <h1>Choose a template</h1>
      <div className="grid">
        {templates.map((t) => (
          <Link key={t.id} className="card" to={`/editor/${t.id}`}>
            <strong>{t.name}</strong>
            <div>{t.id} · {t.tier}</div>
          </Link>
        ))}
      </div>
    </>
  );
}
