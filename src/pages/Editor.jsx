import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CVForm from '../components/CVForm.jsx';
import Loading from '../components/Loading.jsx';
import Preview from '../components/Preview.jsx';
import { downloadCV } from '../components/download.js';
import { cvText } from '../core/checks.js';
import { getCountry, templateForCountry } from '../core/countries.js';
import { createCV, normalizeData } from '../core/schema.js';
import { exportPDF } from '../services/export.js';
import { getCV, saveCV } from '../services/storage.js';
import { getTemplate, templates } from '../templates/registry.js';
import { useT } from '../components/i18n.jsx';

const AUTOSAVE_DELAY = 800; // ms after the last change
const hasContent = (data) => Boolean(cvText(data).trim() || data.basics.photo);

// draftKey keeps this editor mounted when a new CV gets its own URL.
export default function Editor({ draftKey }) {
  const tr = useT();
  const { templateId, cvId } = useParams();
  const navigate = useNavigate();
  const template = getTemplate(templateId);
  const [cv, setCV] = useState(() => (cvId ? null : createCV(templateId)));
  const [status, setStatus] = useState('');
  const [tab, setTab] = useState('form');
  const [step, setStep] = useState(0);
  const [createdId, setCreatedId] = useState(null);
  const pending = useRef(null); // the CV waiting to be saved
  const timer = useRef(0);
  const stored = useRef(Boolean(cvId)); // is this CV in storage already?
  const failed = useRef(false);

  // Saves whatever is waiting. Uses only refs and setters, so it is safe to call late.
  async function flush() {
    clearTimeout(timer.current);
    const next = pending.current;
    if (!next) return;
    pending.current = null;
    try {
      const saved = await saveCV(next);
      stored.current = true;
      failed.current = false;
      setCV((current) => ({ ...current, updatedAt: saved.updatedAt }));
      setCreatedId(saved.id);
      if (!pending.current) setStatus('Saved');
    } catch {
      pending.current ??= next;
      failed.current = true;
      setStatus('Save failed: browser storage is full or blocked');
    }
  }

  useEffect(() => {
    // A CV saved just now is already on screen; loading it again could drop new typing.
    if (!cvId || cv?.id === cvId) return;
    getCV(cvId).then((found) =>
      found ? setCV({ ...found, data: normalizeData(found.data) }) : setStatus('CV not found'),
    );
  }, [cvId]);

  // Leaving the editor, closing the tab or switching apps saves at once.
  useEffect(() => {
    const onHide = () => document.visibilityState === 'hidden' && flush();
    const onUnload = (event) => {
      flush();
      if (failed.current) event.preventDefault();
    };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('beforeunload', onUnload);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('beforeunload', onUnload);
      flush();
    };
  }, []);

  // Give a newly saved CV its own URL, unless the user is already going elsewhere.
  useEffect(() => {
    if (createdId && !cvId && window.location.hash === `#/editor/${templateId}`) {
      navigate(`/editor/${templateId}/${createdId}`, { replace: true, state: { draft: draftKey } });
    }
  }, [createdId]);

  if (!template) return <p className="wrap">{tr('Template not found.')}</p>;
  if (!cv) return status ? <p className="wrap">{tr(status)}</p> : <Loading />;

  function change(data) {
    if (data.basics.country !== cv.data.basics.country) {
      const id = templateForCountry(data.basics.country, templateId, templates);
      if (id !== templateId) {
        switchTemplate(id, data);
        return;
      }
    }
    const next = { ...cv, templateId, data };
    setCV(next);
    clearTimeout(timer.current);
    // A new CV is not stored until something is typed into it.
    if (!stored.current && !hasContent(data)) {
      pending.current = null;
      setStatus('');
      return;
    }
    pending.current = next;
    setStatus('Unsaved changes');
    timer.current = setTimeout(flush, AUTOSAVE_DELAY);
  }

  function save() {
    pending.current = { ...cv, templateId };
    flush();
  }

  // Only the design changes: the data stays, including parts this design does not show.
  async function switchTemplate(id, data = cv.data) {
    const next = { ...cv, templateId: id, data };
    setCV(next);
    if (stored.current || pending.current || (data !== cv.data && hasContent(data))) {
      pending.current = next;
      await flush();
    }
    navigate(stored.current ? `/editor/${id}/${next.id}` : `/editor/${id}`, { replace: true, state: { draft: draftKey } });
  }

  const country = getCountry(cv.data.basics.country);
  // Bangladesh shows one plain list; the others put their own designs first.
  const suited = country.code === 'BD' ? [] : templates.filter((t) => t.regions?.includes(country.code));
  const options = (list) => list.map((t) => <option key={t.id} value={t.id}>{t.name}</option>);

  return (
    <div className="wrap wrap-wide">
      <div className="actions toolbar">
        <select className="toolbar-template" aria-label={tr('Template')} value={template.id} onChange={(e) => switchTemplate(e.target.value)}>
          {suited.length ? (
            <>
              <optgroup label={tr('Recommended for {name}', { name: tr(country.name) })}>{options(suited)}</optgroup>
              <optgroup label={tr('Other templates')}>{options(templates.filter((t) => !suited.includes(t)))}</optgroup>
            </>
          ) : options(templates)}
        </select>
        <span role="status">{tr(status)}</span>
        <button type="button" className="btn" onClick={() => downloadCV(cv)}>{tr('Export JSON')}</button>
        <button type="button" className="btn" onClick={save}>{tr('Save')}</button>
        <button type="button" className="btn btn-primary" onClick={() => exportPDF(`CV ${cv.data.basics.name}`.trim())}>{tr('Save PDF')}</button>
      </div>
      <div className="tabs">
        {['form', 'preview'].map((name) => (
          <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)}>
            {tr(name === 'form' ? 'Form' : 'Preview')}
          </button>
        ))}
      </div>
      <div className={`editor show-${tab}`}>
        <CVForm data={cv.data} template={template} step={step} onStep={setStep} onChange={change} />
        <Preview template={template} data={cv.data} editing />
      </div>
    </div>
  );
}
