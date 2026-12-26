import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { demoData } from '../core/demo.js';
import { BANNER, designs, drawBanner, loadFonts } from '../core/banner.js';
import { saveBlob } from '../core/image.js';
import { useT } from '../components/i18n.jsx';

// Shown in the preview until the user types something. Never downloaded.
const sample = { name: 'Your Name', title: 'Your job title | Your main skill', slogan: 'A short line about how you help' };

// The hero shows three finished designs, without phone or email.
const showcase = ['silver', 'forest', 'sunrise'].map((id) => designs.find((d) => d.id === id));

function Sample({ design }) {
  const canvas = useRef(null);
  useEffect(() => {
    let stale = false;
    const { name, title, photo } = demoData.basics;
    const shown = { name, title, slogan: 'Leading with knowledge, growing with technology' };
    const image = new Image();
    image.src = photo || '';
    Promise.all([loadFonts(Object.values(shown).join('')), image.decode()].map((p) => p.catch(() => {}))).then(() => {
      if (!stale) drawBanner(canvas.current, { ...shown, design, photo: image.width ? image : null });
    });
    return () => { stale = true; };
  }, [design]);
  return <canvas ref={canvas} width={BANNER.width} height={BANNER.height} />;
}

export default function BannerTool() {
  const tr = useT();
  const canvas = useRef(null);
  const maker = useRef(null);
  const [text, setText] = useState({ name: '', title: '', slogan: '', phone: '', email: '' });
  const [designId, setDesignId] = useState(designs[0].id);
  const [photo, setPhoto] = useState(null);
  const [mark, setMark] = useState(true);
  const [error, setError] = useState('');
  const design = designs.find((d) => d.id === designId);
  const empty = !Object.values(text).some((v) => v.trim()) && !photo;

  useEffect(() => {
    let stale = false;
    const shown = empty ? sample : text;
    loadFonts(Object.values(shown).join('')).finally(() => {
      if (!stale) drawBanner(canvas.current, { ...shown, design, photo, mark });
    });
    return () => { stale = true; };
  }, [text, design, photo, mark, empty]);

  async function pick(event) {
    const file = event.target.files[0];
    if (!file) return;
    try {
      setPhoto(await createImageBitmap(file));
      setError('');
    } catch {
      setError('Could not read this image');
    }
  }

  const download = () => canvas.current.toBlob((blob) => saveBlob(blob, 'linkedin-banner.png'), 'image/png');

  const field = (key, label, max, type = 'text') => (
    <label className="field">
      <span>{tr(label)}</span>
      <input type={type} value={text[key]} maxLength={max} placeholder={sample[key] && tr(sample[key])} onChange={(e) => setText({ ...text, [key]: e.target.value })} />
    </label>
  );

  return (
    <>
    <section className="hero">
      <div className="hero-copy">
        <span className="pill">{tr('Free career tool')}</span>
        <h1>{tr('LinkedIn Banner Maker')}</h1>
        <p>{tr('Make a banner for your LinkedIn profile. The image never leaves your device.')}</p>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={() => maker.current.scrollIntoView({ behavior: 'smooth' })}>{tr('Make your banner')}</button>
          <Link className="btn" to="/templates">{tr('Browse templates')}</Link>
        </div>
      </div>
      <div className="banner-fan" aria-hidden="true">
        {showcase.map((d) => <Sample key={d.id} design={d} />)}
      </div>
    </section>
    <div className="wrap prose banner-tool" ref={maker}>
      <div className="banner-preview">
        <canvas ref={canvas} width={BANNER.width} height={BANNER.height} role="img" aria-label={tr('Banner preview')} />
        <span aria-hidden="true">{tr('Profile photo')}</span>
      </div>
      <p className="muted">{tr('The dashed circle shows where LinkedIn puts your profile photo. It is not part of the download.')}</p>
      <div className="card">
        <div className="filters" role="group" aria-label={tr('Design')}>
          {designs.map((d) => (
            <button key={d.id} type="button" className={`btn${d.id === designId ? ' btn-primary' : ''}`} aria-pressed={d.id === designId} onClick={() => setDesignId(d.id)}>
              <i style={{ background: `linear-gradient(120deg, ${d.bg[0]}, ${d.bg[2]})` }} aria-hidden="true" />{tr(d.name)}
            </button>
          ))}
        </div>
        {field('name', 'Name', 40)}
        {field('title', 'Job title', 90)}
        {field('slogan', 'Slogan', 100)}
        {field('phone', 'Phone (optional)', 25, 'tel')}
        {field('email', 'Email (optional)', 50, 'email')}
        <p className="muted">{tr('Everyone who opens your profile can see the text on your banner.')}</p>
        <label className="field">
          <span>{tr('Photo (optional)')}</span>
          <input type="file" accept="image/*" onChange={pick} />
        </label>
        {photo && <button type="button" className="btn" onClick={() => setPhoto(null)}>{tr('Remove photo')}</button>}
        {error && <p role="alert">{tr(error)}</p>}
        <label className="banner-mark">
          <input type="checkbox" checked={mark} onChange={(e) => setMark(e.target.checked)} />
          {tr('Show a small "Made with SohojCV" in the corner')}
        </label>
        <button type="button" className="btn btn-accent" disabled={empty} onClick={download}>{tr('Download PNG')}</button>
        <p className="muted">{BANNER.width} × {BANNER.height} px</p>
      </div>
    </div>
    </>
  );
}
