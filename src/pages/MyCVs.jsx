import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Thumbnail from '../components/Thumbnail.jsx';
import { downloadCV } from '../components/download.js';
import { normalizeData } from '../core/schema.js';
import { deleteCV, importJSON, listCVs } from '../services/storage.js';
import { getTemplate } from '../templates/registry.js';

export default function MyCVs() {
  const [cvs, setCVs] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    listCVs().then(setCVs);
  }, []);

  async function remove(cv) {
    if (!window.confirm('Delete this CV?')) return;
    await deleteCV(cv.id);
    setCVs(await listCVs());
  }

  async function importFile(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;
    try {
      const cv = await importJSON(await file.text());
      navigate(`/editor/${cv.templateId}/${cv.id}`);
    } catch (e) {
      setError(e.message);
      input.value = '';
    }
  }

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>My CVs</h1>
        <label className="btn file-btn">
          Import JSON
          <input className="visually-hidden" type="file" accept=".json,application/json" onChange={importFile} />
        </label>
      </div>
      <p className="muted">Your CVs are saved only in this browser. Export JSON to keep a backup.</p>
      {error && <p role="alert">{error}</p>}
      {cvs.length === 0 ? (
        <div className="empty">
          <p>No saved CVs yet. Create one, or import a JSON backup.</p>
          <Link className="btn btn-primary" to="/">Choose a template</Link>
        </div>
      ) : (
        <ul className="grid list">
          {[...cvs].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map((cv) => {
            const template = getTemplate(cv.templateId);
            const edit = `/editor/${cv.templateId}/${cv.id}`;
            return (
              <li key={cv.id} className="tile">
                {template && (
                  <Link to={edit} tabIndex={-1}><Thumbnail template={template} data={normalizeData(cv.data)} /></Link>
                )}
                <strong>{cv.data.basics.name || 'Untitled'}</strong>
                <span className="muted">Saved {new Date(cv.updatedAt).toLocaleString()}</span>
                <div className="actions">
                  <Link className="btn btn-primary" to={edit}>Edit</Link>
                  <button type="button" className="btn" onClick={() => downloadCV(cv)}>Export JSON</button>
                  <button type="button" className="btn btn-danger" onClick={() => remove(cv)}>Delete</button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
