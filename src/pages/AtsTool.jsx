import { useEffect, useState } from 'react';
import CheckList from '../components/CheckList.jsx';
import Field from '../components/Field.jsx';
import { atsScore, cvText, layoutChecks, matchKeywords } from '../core/checks.js';
import { applyCountry, getCountry } from '../core/countries.js';
import { applyHidden } from '../core/layout.js';
import { pickFields } from '../core/fields.js';
import { normalizeData } from '../core/schema.js';
import { listCVs } from '../services/storage.js';
import { getTemplate } from '../templates/registry.js';
import ToolHero from '../components/ToolHero.jsx';
import { AtsArt } from '../components/ToolArt.jsx';
import { useT } from '../components/i18n.jsx';

const label = (word) => (word === 'i.t' ? 'IT' : word);

export default function AtsTool() {
  const tr = useT();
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
      data = applyHidden(applyCountry(pickFields(full, template?.fields), getCountry(full.basics.country)));
      columns = template?.columns;
      text = cvText(data);
    }
    if (!text.trim()) {
      setResult({ error: 'Choose a saved CV or paste your CV text first.' });
      return;
    }
    const layout = layoutChecks(text, { data, columns });
    const match = job.trim() ? matchKeywords(text, job) : null;
    setResult({ layout, match, score: atsScore(layout, match) });
  }

  const change = (set) => (value) => { set(value); setResult(null); };

  return (
    <>
    <ToolHero title="ATS Checker" text="Check keywords and layout. It follows simple rules in your browser; it is a guide, not a real hiring system." action="Check your CV">
      <AtsArt />
    </ToolHero>
    <div className="wrap prose">
      <div className="card">
        <label className="field">
          <span>{tr('Your CV')}</span>
          <select value={cvId} onChange={(e) => change(setCvId)(e.target.value)}>
            <option value="">{tr('Paste text below')}</option>
            {cvs.map((cv) => (
              <option key={cv.id} value={cv.id}>{cv.name || cv.data.basics.name || tr('Untitled')} ({getTemplate(cv.templateId)?.name || cv.templateId})</option>
            ))}
          </select>
        </label>
        {!cvId && <Field label="CV text" multiline value={pasted} onChange={change(setPasted)} />}
        <Field label="Job description (for keyword check)" multiline value={job} onChange={change(setJob)} />
        <button type="button" className="btn btn-primary" onClick={run}>{tr('Check CV')}</button>
      </div>
      <div role="status">
        {result?.error && <p>{tr(result.error)}</p>}
        {result?.layout && (
          <div className="card">
            <h2>{tr('ATS score: {n}/100', { n: result.score })}</h2>
            <progress max="100" value={result.score} />
            <p className="muted">{tr(result.match ? 'An estimate by our own rules: keywords 60%, layout and content 40%. Real hiring systems differ.' : 'An estimate by our own rules, from layout and content only. Add a job description to include keywords.')}</p>
          </div>
        )}
        {result?.match && (
          <>
            <h2>{tr('Keywords')}</h2>
            <p><strong>{tr('{n} of {total} found', { n: result.match.found.length, total: result.match.found.length + result.match.missing.length })}</strong></p>
            <ul className="chips">
              {result.match.found.map((k) => <li key={k} className="ok">{label(k)}</li>)}
              {result.match.missing.map((k) => <li key={k} className="fix">{label(k)} ({tr('missing')})</li>)}
            </ul>
            <p className="muted">{tr('Add a missing word only if it is true for you.')}</p>
          </>
        )}
        {result?.layout && (
          <>
            <h2>{tr('Layout and content')}</h2>
            <CheckList results={result.layout} />
          </>
        )}
      </div>
    </div>
    </>
  );
}
