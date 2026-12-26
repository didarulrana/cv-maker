import { useState } from 'react';
import Cropper from '../components/Cropper.jsx';
import { exportFrame, saveBlob } from '../core/image.js';
import ToolHero from '../components/ToolHero.jsx';
import { PassportArt } from '../components/ToolArt.jsx';
import { useT } from '../components/i18n.jsx';

const DPI = 300;
const sizes = [
  { id: '35x45', label: '35 × 45 mm (passport, visa)', w: 35, h: 45 },
  { id: '40x50', label: '40 × 50 mm (passport size)', w: 40, h: 50 },
  { id: '51x51', label: '2 × 2 inch (US)', w: 50.8, h: 50.8 },
  { id: '20x25', label: '20 × 25 mm (stamp size)', w: 20, h: 25 },
];
const px = (mm) => Math.round((mm / 25.4) * DPI);

export default function PassportTool() {
  const tr = useT();
  const [id, setId] = useState(sizes[0].id);
  const [picked, setPicked] = useState(null);
  const size = sizes.find((s) => s.id === id);
  const width = px(size.w);
  const height = px(size.h);

  async function download() {
    const blob = await exportFrame(picked.image, { width, height, view: picked.view, fit: 'cover', dpi: DPI });
    saveBlob(blob, `passport-${size.id}mm.jpg`);
  }

  return (
    <>
    <ToolHero title="Passport Photo" text="Crop a photo to the size you need. The image never leaves your device." action="Crop photo">
      <PassportArt />
    </ToolHero>
    <div className="wrap prose">
      <div className="card">
        <label className="field">
          <span>{tr('Size')}</span>
          <select value={id} onChange={(e) => setId(e.target.value)}>
            {sizes.map((s) => <option key={s.id} value={s.id}>{tr(s.label)}</option>)}
          </select>
        </label>
        <p className="muted">{tr('Fit your head inside the oval. Check the photo rules of the office you apply to.')}</p>
        <Cropper width={width} height={height} guide onReady={setPicked} />
        <button type="button" className="btn btn-accent" disabled={!picked} onClick={download}>{tr('Download JPG')}</button>
        <p className="muted">{width} × {height} px, {DPI} dpi</p>
      </div>
    </div>
    </>
  );
}
