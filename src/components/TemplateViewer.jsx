import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Preview from './Preview.jsx';
import { demoData } from '../core/demo.js';

const LABELS = [
  ['Photo', 'basics', 'photo'],
  ['Job title', 'basics', 'title'],
  ['Links', 'basics', 'links'],
  ['Summary', 'basics', 'summary'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Skills', 'skills'],
  ['Languages', 'languages'],
  ['Certifications', 'certifications'],
  ['Projects', 'projects'],
  ['Software', 'software'],
  ['Hobbies', 'hobbies'],
  ['Awards', 'awards'],
  ['References', 'references'],
  ['Personal information', 'personal'],
  ['Declaration', 'basics', 'declaration'],
];

const includes = (fields) =>
  LABELS.filter(([, section, key]) => !fields || (key ? fields[section]?.includes(key) : fields[section])).map(
    ([label]) => label,
  );

export default function TemplateViewer({ template, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const node = dialog.current;
    if (!node.open) node.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label={`${template.name} template`}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <div className="viewer-box">
        <div className="viewer-head">
          <h2>{template.name}</h2>
          <Link className="btn btn-primary" to={`/editor/${template.id}`}>Use this template</Link>
          <button type="button" className="btn" onClick={() => dialog.current.close()}>Close</button>
        </div>
        <ul className="chips" aria-label="Sections in this template">
          {includes(template.fields).map((label) => <li key={label}>{label}</li>)}
        </ul>
        <div className="viewer-page">
          <Preview template={template} data={demoData} />
        </div>
      </div>
    </dialog>
  );
}
