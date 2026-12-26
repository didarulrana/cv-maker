import { useState } from 'react';
import Cropper from '../components/Cropper.jsx';
import Field from '../components/Field.jsx';
import { exportFrame, saveBlob } from '../core/image.js';
import ToolHero from '../components/ToolHero.jsx';
import { PhotoArt } from '../components/ToolArt.jsx';
import { useT } from '../components/i18n.jsx';

// Common sizes for Bangladesh online job applications (Teletalk). Always check the circular.
const presets = {
  photo: { label: 'Photo', width: '300', height: '300', maxKB: '100', fit: 'cover' },
  signature: { label: 'Signature', width: '300', height: '80', maxKB: '60', fit: 'contain' },
};

const inRange = (n) => n >= 20 && n <= 4000;

export default function PhotoTool() {
  const tr = useT();
  const [kind, setKind] = useState('photo');
  const [size, setSize] = useState(presets.photo);
  const [picked, setPicked] = useState(null);
  const [status, setStatus] = useState('');

  const width = Math.round(Number(size.width));
  const height = Math.round(Number(size.height));
  const maxKB = Number(size.maxKB);
  const valid = inRange(width) && inRange(height);
  const set = (key) => (value) => { setSize({ ...size, [key]: value }); setStatus(''); };

  function choose(next) {
    setKind(next);
    setSize(presets[next]);
    setPicked(null);
    setStatus('');
  }

  async function download() {
    const blob = await exportFrame(picked.image, { width, height, maxKB, view: picked.view, fit: size.fit });
    const kb = Math.ceil(blob.size / 1024);
    saveBlob(blob, `${kind}-${width}x${height}.jpg`);
    setStatus(maxKB && blob.size > maxKB * 1024
      ? ['Saved {kb} KB, still above {max} KB. Use a smaller width and height.', { kb, max: maxKB }]
      : ['Saved {width}×{height} px, {kb} KB.', { width, height, kb }]);
  }

  return (
    <>
    <ToolHero title="Photo & Signature" text="Resize your photo or signature for job applications. The image never leaves your device." action="Resize image">
      <PhotoArt />
    </ToolHero>
    <div className="wrap prose">
      <div className="actions" role="group" aria-label={tr('What to resize')}>
        {Object.entries(presets).map(([key, p]) => (
          <button key={key} type="button" className={`btn${kind === key ? ' btn-primary' : ''}`} aria-pressed={kind === key} onClick={() => choose(key)}>{tr(p.label)}</button>
        ))}
      </div>
      <div className="card">
        <div className="size-row">
          <Field label="Width (px)" type="number" value={size.width} onChange={set('width')} />
          <Field label="Height (px)" type="number" value={size.height} onChange={set('height')} />
          <Field label="Max size (KB)" type="number" value={size.maxKB} onChange={set('maxKB')} />
        </div>
        <p className="muted">{tr('Sizes are common values. Check your job circular before you upload.')}</p>
        {valid ? <Cropper key={kind} width={width} height={height} fit={size.fit} onReady={setPicked} /> : <p>{tr('Width and height must be from 20 to 4000.')}</p>}
        <button type="button" className="btn btn-accent" disabled={!picked || !valid} onClick={download}>{tr('Download JPG')}</button>
        <p role="status">{status && tr(...status)}</p>
      </div>
    </div>
    </>
  );
}
