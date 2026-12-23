import { useEffect, useRef, useState } from 'react';
import { drawFrame } from '../core/image.js';
import { useT } from './i18n.jsx';

const start = { zoom: 1, x: 0, y: 0 };

// Pick an image, then drag and zoom it inside a frame of width × height.
// fit: 'cover' fills the frame; 'contain' shows the whole image on white.
export default function Cropper({ width, height, fit = 'cover', guide, onReady }) {
  const tr = useT();
  const [image, setImage] = useState(null);
  const [view, setView] = useState(start);
  const [error, setError] = useState('');
  const canvas = useRef(null);
  const drag = useRef(null);
  const ratio = width / height;

  useEffect(() => {
    if (!image) return;
    canvas.current.width = 900;
    canvas.current.height = Math.round(900 / ratio);
    drawFrame(canvas.current, image, view, fit);
  }, [image, view, fit, ratio]);

  useEffect(() => {
    onReady(image ? { image, view } : null);
  }, [image, view, onReady]);

  useEffect(() => setView(start), [ratio, fit]);

  async function pick(event) {
    const file = event.target.files[0];
    if (!file) return;
    try {
      setImage(await createImageBitmap(file));
      setView(start);
      setError('');
    } catch {
      setError('Could not read this image. Use a JPG or PNG file.');
    }
  }

  const move = (dx, dy) => setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }));

  function pointerMove(event) {
    if (!drag.current) return;
    const box = canvas.current.getBoundingClientRect();
    move((event.clientX - drag.current.x) / box.width, (event.clientY - drag.current.y) / box.height);
    drag.current = { x: event.clientX, y: event.clientY };
  }

  function keyDown(event) {
    const step = { ArrowLeft: [-0.02, 0], ArrowRight: [0.02, 0], ArrowUp: [0, -0.02], ArrowDown: [0, 0.02] }[event.key];
    if (!step) return;
    event.preventDefault();
    move(...step);
  }

  return (
    <div className="cropper">
      <label className="field">
        <span>{tr('Choose image')}</span>
        <input type="file" accept="image/*" onChange={pick} />
      </label>
      {error && <p role="alert">{tr(error)}</p>}
      {image && (
        <>
          <div className="crop-frame" style={{ aspectRatio: ratio, width: `min(100%, ${Math.round(Math.min(420, 380 * ratio))}px)` }}>
            <canvas
              ref={canvas}
              tabIndex={0}
              aria-label={tr('Crop area. Drag or use the arrow keys to move the image.')}
              onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
              onPointerMove={pointerMove}
              onPointerUp={() => { drag.current = null; }}
              onPointerCancel={() => { drag.current = null; }}
              onKeyDown={keyDown}
            />
            {guide && <div className="face-guide" aria-hidden="true" />}
          </div>
          <label className="field">
            <span>{tr('Zoom')}</span>
            <input type="range" min={fit === 'contain' ? 0.5 : 1} max="4" step="0.01" value={view.zoom} onChange={(e) => setView({ ...view, zoom: Number(e.target.value) })} />
          </label>
          <p className="muted">{tr('Drag the image to move it.')}</p>
        </>
      )}
    </div>
  );
}
