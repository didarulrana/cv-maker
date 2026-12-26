import { useState } from 'react';
import Field from '../components/Field.jsx';
import { styles, writeLetter } from '../core/coverLetter.js';
import { saveBlob } from '../core/image.js';
import { exportPDF } from '../services/export.js';
import ToolHero from '../components/ToolHero.jsx';
import { LetterArt } from '../components/ToolArt.jsx';
import { useT } from '../components/i18n.jsx';

const empty = { name: '', job: '', company: '', manager: '', skills: '', achievement: '' };

export default function CoverLetterTool() {
  const tr = useT();
  const [form, setForm] = useState(empty);
  const [style, setStyle] = useState(styles[0].id);
  const [edited, setEdited] = useState(null); // the user's own text, once they type in the draft
  const [status, setStatus] = useState('');
  const letter = edited ?? writeLetter(style, form);

  const set = (key) => (value) => { setForm({ ...form, [key]: value }); setStatus(''); };
  const discard = () => edited === null || window.confirm(tr('Replace your edited letter with a new draft?'));

  function choose(id) {
    if (!discard()) return;
    setStyle(id);
    setEdited(null);
    setStatus('');
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(letter);
      setStatus('Copied.');
    } catch {
      setStatus('Could not copy. Select the text and copy it yourself.');
    }
  }

  return (
    <>
    <ToolHero title="Cover Letter Generator" text="Fill in your details, pick a style, then edit any sentence. Nothing leaves your browser." action="Write a letter">
      <LetterArt />
    </ToolHero>
    <div className="wrap">
      <div className="screen-only">
        <div className="letter-grid">
          <section className="card">
            <h2>{tr('1. Application details')}</h2>
            <div className="pair">
              <Field label="Your name" placeholder="Your full name" value={form.name} onChange={set('name')} />
              <Field label="Job title" placeholder="e.g. IT Officer" value={form.job} onChange={set('job')} />
              <Field label="Company" placeholder="Company name" value={form.company} onChange={set('company')} />
              <Field label="Hiring manager (optional)" placeholder="Name, if known" value={form.manager} onChange={set('manager')} />
            </div>
            <Field label="Relevant skills" placeholder="e.g. networking, Windows Server" value={form.skills} onChange={set('skills')} />
            <Field label="Relevant achievement" multiline placeholder="A real project or result" value={form.achievement} onChange={set('achievement')} />
          </section>
          <section className="card">
            <h2>{tr('2. Your draft')}</h2>
            <div className="styles" role="group" aria-label={tr('Letter style')}>
              {styles.map((s) => (
                <button key={s.id} type="button" className={`btn${style === s.id ? ' btn-primary' : ''}`} aria-pressed={style === s.id} onClick={() => choose(s.id)}>{tr(s.label)}</button>
              ))}
            </div>
            <textarea className="draft" aria-label={tr('Cover letter (editable)')} value={letter} onChange={(e) => { setEdited(e.target.value); setStatus(''); }} />
            {edited !== null && (
              <p className="muted">
                {tr('You edited the letter, so the form no longer changes it.')}{' '}
                <button type="button" className="link" onClick={() => discard() && setEdited(null)}>{tr('Start again from the form')}</button>
              </p>
            )}
            <div className="actions">
              <button type="button" className="btn btn-accent" onClick={() => exportPDF(`Cover Letter ${form.name}`.trim())}>{tr('Save PDF')}</button>
              <button type="button" className="btn" onClick={copy}>{tr('Copy')}</button>
              <button type="button" className="btn" onClick={() => saveBlob(new Blob([letter], { type: 'text/plain' }), 'cover-letter.txt')}>{tr('Download .txt')}</button>
              <span role="status">{tr(status)}</span>
            </div>
          </section>
        </div>
      </div>
      <div className="print-only letter-print">{letter}</div>
    </div>
    </>
  );
}
