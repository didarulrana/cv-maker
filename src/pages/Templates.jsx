import { useState } from 'react';
import TemplateCard from '../components/TemplateCard.jsx';
import TemplateViewer from '../components/TemplateViewer.jsx';
import { useT } from '../components/i18n.jsx';
import { templates } from '../templates/registry.js';

const categories = [...new Set(templates.map((t) => t.category).filter(Boolean))];

export default function Templates() {
  const tr = useT();
  const [viewing, setViewing] = useState(null);
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase();

  const shown = templates.filter((t) => {
    if (category && t.category !== category) return false;
    // Matches the English text and the text in the chosen language.
    const text = [t.name, t.category, t.description].filter(Boolean).flatMap((v) => [v, tr(v)]);
    return text.join(' ').toLowerCase().includes(words);
  });

  return (
    <div className="wrap templates-page">
      <h1 className="section-title">{tr('Explore CV Templates')}</h1>
      <p className="section-text">{tr('Find the perfect professional CV template for your career.')}</p>
      <div className="template-tools">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tr('Search templates')} aria-label={tr('Search templates')} />
        <div className="filters" role="group" aria-label={tr('Categories')}>
          {['', ...categories].map((c) => (
            <button key={c} type="button" className={`btn${category === c ? ' btn-primary' : ''}`} aria-pressed={category === c} onClick={() => setCategory(c)}>{tr(c || 'All')}</button>
          ))}
        </div>
      </div>
      {shown.length === 0 && <p className="section-text" role="status">{tr('No templates match your search.')}</p>}
      <div className="grid">
        {shown.map((t) => <TemplateCard key={t.id} template={t} onView={setViewing} details />)}
      </div>
      {viewing && <TemplateViewer template={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
