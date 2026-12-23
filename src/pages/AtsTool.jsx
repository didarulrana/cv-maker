import { useEffect, useState } from 'react';
import CheckList from '../components/CheckList.jsx';
import Field from '../components/Field.jsx';
import { cvText, layoutChecks, matchKeywords } from '../core/checks.js';
import { applyCountry, getCountry } from '../core/countries.js';
import { pickFields } from '../core/fields.js';
import { normalizeData } from '../core/schema.js';
import { listCVs } from '../services/storage.js';
import { getTemplate } from '../templates/registry.js';

const label = (word) => (word === 'i.t' ? 'IT' : word);

export default function AtsTool() {
  const [cvs, setCVs] = useState([]);
  const [cvId, setCvId] = useState('');
  const [pasted, setPasted] = useState('');
  const [job, setJob] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    listCVs().then(setCVs);
  }, []);

  function run() {
    const cv = cvs.find((item) => item.id === cvId);
    let text = pasted;
    let data;
    let columns;
    if (cv) {
      const template = getTemplate(cv.templateId);
      const full = normalizeData(cv.data);
      data = applyCountry(pickFields(full, template?.fields), getCountry(full.basics.country));
      columns = template?.columns;
      text = cvText(data);
    }
    if (!text.trim()) {
      setResult({ error: 'Choose a saved CV or paste your CV text first.' });
      return;
    }
    setResult({ layout: layoutChecks(text, { data, columns }), match: job.trim() ? matchKeywords(text, job) : null });
  }

  const change = (set) => (value) => { set(value); setResult(null); };

  return (
    <div className="wrap prose">
      <h1>ATS Checker</h1>
      <p>Check keywords and layout. It follows simple rules in your browser; it is a guide, not a real hiring system.</p>
      <div className="card">
        <label className="field">
          <span>Your CV</span>
          <select value={cvId} onChange={(e) => change(setCvId)(e.target.value)}>
            <option value="">Paste text below</option>
            {cvs.map((cv) => (
              <option key={cv.id} value={cv.id}>{cv.data.basics.name || 'Untitled'} ({getTemplate(cv.templateId)?.name || cv.templateId})</option>
            ))}
          </select>
        </label>
        {!cvId && <Field label="CV text" multiline value={pasted} onChange={change(setPasted)} />}
        <Field label="Job description (for keyword check)" multiline value={job} onChange={change(setJob)} />
        <button type="button" className="btn btn-primary" onClick={run}>Check CV</button>
      </div>
      <div role="status">
        {result?.error && <p>{result.error}</p>}
        {result?.match && (
          <>
            <h2>Keywords</h2>
            <p><strong>{result.match.found.length} of {result.match.found.length + result.match.missing.length} found</strong></p>
            <ul className="chips">
              {result.match.found.map((k) => <li key={k} className="ok">{label(k)}</li>)}
              {result.match.missing.map((k) => <li key={k} className="fix">{label(k)} (missing)</li>)}
            </ul>
            <p className="muted">Add a missing word only if it is true for you.</p>
          </>
        )}
        {result?.layout && (
          <>
            <h2>Layout and content</h2>
            <CheckList results={result.layout} />
          </>
        )}
      </div>
    </div>
  );
}
