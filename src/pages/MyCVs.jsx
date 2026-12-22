import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { downloadCV } from '../components/download.js';
import { deleteCV, importJSON, listCVs } from '../services/storage.js';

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
    <>
      <h1>My CVs</h1>
      <label className="field">
        <span>Import JSON</span>
        <input type="file" accept=".json,application/json" onChange={importFile} />
      </label>
      {error && <p role="alert">{error}</p>}
      {cvs.length === 0 ? (
        <p>No saved CVs yet.</p>
      ) : (
        <ul className="list">
          {[...cvs].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map((cv) => (
            <li key={cv.id} className="card">
              <strong>{cv.data.basics.name || 'Untitled'}</strong>
              <div>{cv.templateId} · {new Date(cv.updatedAt).toLocaleString()}</div>
              <div className="actions">
                <Link to={`/editor/${cv.templateId}/${cv.id}`}>Edit</Link>
                <button type="button" onClick={() => downloadCV(cv)}>Export JSON</button>
                <button type="button" onClick={() => remove(cv)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
