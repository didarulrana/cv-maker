import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Thumbnail from '../components/Thumbnail.jsx';
import Loading from '../components/Loading.jsx';
import { downloadBackup, downloadCV } from '../components/download.js';
import { normalizeData } from '../core/schema.js';
import { deleteCV, duplicateCV, importJSON, listCVs, renameCV } from '../services/storage.js';
import { getTemplate } from '../templates/registry.js';
import { useT } from '../components/i18n.jsx';

export default function MyCVs() {
  const tr = useT();
  const [cvs, setCVs] = useState(null); // null while loading
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    listCVs().then(setCVs);
  }, []);

  async function remove(cv) {
    if (!window.confirm(tr('Delete this CV?'))) return;
    await deleteCV(cv.id);
    setCVs(await listCVs());
  }

  const title = (cv) => cv.name || cv.data.basics.name || tr('Untitled');

  // Runs a storage change, then shows the new list.
  async function change(action) {
    setError('');
    try {
      await action();
    } catch {
      setError('Save failed: browser storage is full or blocked');
    }
    setCVs(await listCVs());
  }

  function rename(cv) {
    const name = window.prompt(tr('New name for this CV'), title(cv));
    if (name !== null) change(() => renameCV(cv.id, name));
  }

  async function importFile(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;
    try {
      const cv = await importJSON(await file.text());
      if (cv) {
        navigate(`/editor/${cv.templateId}/${cv.id}`);
        return;
      }
      setError('');
      setCVs(await listCVs());
      input.value = '';
    } catch (e) {
      setError(e.message);
      input.value = '';
    }
  }

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{tr('My CVs')}</h1>
        <div className="actions">
          {cvs?.length > 0 && <button type="button" className="btn" onClick={downloadBackup}>{tr('Backup all CVs')}</button>}
          <label className="btn file-btn">
            {tr('Restore / Import')}
            <input className="visually-hidden" type="file" accept=".json,application/json" onChange={importFile} />
          </label>
        </div>
      </div>
      <p className="muted">{tr('Your CVs are saved only in this browser. Back them up to keep a copy.')}</p>
      {error && <p role="alert">{tr(error)}</p>}
      {cvs === null ? <Loading /> : cvs.length === 0 ? (
        <div className="empty">
          <p>{tr('No saved CVs yet. Create one, or import a JSON backup.')}</p>
          <Link className="btn btn-primary" to="/">{tr('Choose a template')}</Link>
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
                <strong>{title(cv)}</strong>
                <span className="muted">{tr('Saved')} {new Date(cv.updatedAt).toLocaleString()}</span>
                <div className="actions">
                  <Link className="btn btn-primary" to={edit}>{tr('Edit')}</Link>
                  <button type="button" className="btn" onClick={() => rename(cv)}>{tr('Rename')}</button>
                  <button type="button" className="btn" onClick={() => change(() => duplicateCV(cv.id, `${title(cv)} (${tr('copy')})`))}>{tr('Duplicate')}</button>
                  <button type="button" className="btn" onClick={() => downloadCV(cv)}>{tr('Export JSON')}</button>
                  <button type="button" className="btn btn-danger" onClick={() => remove(cv)}>{tr('Delete')}</button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
