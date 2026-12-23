import { useState } from 'react';
import CheckList from '../components/CheckList.jsx';
import Field from '../components/Field.jsx';
import { summaryChecks } from '../core/checks.js';
import { useT } from '../components/i18n.jsx';

export default function SummaryTool() {
  const tr = useT();
  const [text, setText] = useState('');

  return (
    <div className="wrap prose">
      <h1>{tr('Summary Checker')}</h1>
      <p>{tr('Paste your CV summary (in English) and improve it. The checks run in your browser.')}</p>
      <div className="card">
        <Field label="Your summary" multiline value={text} onChange={setText} />
      </div>
      {text.trim() && <CheckList results={summaryChecks(text)} />}
    </div>
  );
}
