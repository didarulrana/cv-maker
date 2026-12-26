import { useState } from 'react';
import CheckList from '../components/CheckList.jsx';
import Field from '../components/Field.jsx';
import { summaryChecks } from '../core/checks.js';
import ToolHero from '../components/ToolHero.jsx';
import { SummaryArt } from '../components/ToolArt.jsx';
import { useT } from '../components/i18n.jsx';

export default function SummaryTool() {
  const tr = useT();
  const [text, setText] = useState('');

  return (
    <>
    <ToolHero title="Summary Checker" text="Paste your CV summary (in English) and improve it. The checks run in your browser." action="Check summary">
      <SummaryArt />
    </ToolHero>
    <div className="wrap prose">
      <div className="card">
        <Field label="Your summary" multiline value={text} onChange={setText} />
      </div>
      {text.trim() && <CheckList results={summaryChecks(text)} />}
    </div>
    </>
  );
}
