import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import CVForm from '../components/CVForm.jsx';
import Preview from '../components/Preview.jsx';
import { downloadCV } from '../components/download.js';
import { createCV, normalizeData } from '../core/schema.js';
import { exportPDF } from '../services/export.js';
import { getCV, saveCV } from '../services/storage.js';
import { getTemplate } from '../templates/registry.js';

export default function Editor() {
  const { templateId, cvId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const template = getTemplate(templateId);
  const [cv, setCV] = useState(() => (cvId ? null : createCV(templateId)));
  const [status, setStatus] = useState(state?.saved ? 'Saved' : '');
  const [dirty, setDirty] = useState(false);
  const [tab, setTab] = useState('form');

  useEffect(() => {
    if (!cvId) return;
    getCV(cvId).then((found) =>
      found ? setCV({ ...found, data: normalizeData(found.data) }) : setStatus('CV not found'),
    );
  }, [cvId]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  if (!template) return <p className="wrap">Template not found.</p>;
  if (!cv) return <p className="wrap">{status || 'Loading...'}</p>;

  function change(data) {
    setCV({ ...cv, data });
    setDirty(true);
    setStatus('Unsaved changes');
  }

  async function save() {
    try {
      const saved = await saveCV({ ...cv, templateId });
      setCV(saved);
      setDirty(false);
      setStatus('Saved');
      if (!cvId) navigate(`/editor/${templateId}/${saved.id}`, { replace: true, state: { saved: true } });
    } catch {
      setStatus('Save failed: browser storage is full or blocked');
    }
  }

  return (
    <div className="wrap wrap-wide">
      <div className={`editor show-${tab}`}>
        <div className="editor-side">
          <div className="actions toolbar">
            <button type="button" className="btn btn-primary" onClick={() => exportPDF(`CV ${cv.data.basics.name}`.trim())}>Save PDF</button>
            <button type="button" className="btn" onClick={save}>Save</button>
            <button type="button" className="btn" onClick={() => downloadCV(cv)}>Export JSON</button>
            <span role="status">{status}</span>
          </div>
          <div className="tabs">
            {['form', 'preview'].map((name) => (
              <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)}>
                {name === 'form' ? 'Form' : 'Preview'}
              </button>
            ))}
          </div>
          <CVForm data={cv.data} onChange={change} />
        </div>
        <Preview template={template} data={cv.data} placeholders />
      </div>
    </div>
  );
}
