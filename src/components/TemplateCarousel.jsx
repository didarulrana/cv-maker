import { useEffect, useRef, useState } from 'react';
import TemplateCard from './TemplateCard.jsx';
import { useT } from './i18n.jsx';

const DELAY = 3000;
const TOUCH_REST = 6000; // leave the row alone for a while after a swipe

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A row of template cards that slides by itself and starts again after the last one.
export default function TemplateCarousel({ templates, onView, stop }) {
  const tr = useT();
  const row = useRef(null);
  const touched = useRef(0);
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);

  // Start in the middle, so a card peeks in from both sides.
  useEffect(() => {
    const node = row.current;
    const card = node.children[Math.floor(node.children.length / 2)];
    if (!card) return;
    node.scrollLeft += card.getBoundingClientRect().left - node.getBoundingClientRect().left - (node.clientWidth - card.offsetWidth) / 2;
  }, []);

  const move = (direction) => {
    const node = row.current;
    const [first, second] = node.children;
    if (!second) return;
    const end = node.scrollWidth - node.clientWidth;
    let left = node.scrollLeft + direction * (second.offsetLeft - first.offsetLeft);
    if (direction > 0 && node.scrollLeft >= end - 4) left = 0;
    if (direction < 0 && node.scrollLeft <= 4) left = end;
    node.scrollTo({ left, behavior: reducedMotion() ? 'auto' : 'smooth' });
  };

  const running = playing && !hover && !focus && !stop;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => Date.now() - touched.current > TOUCH_REST && move(1), DELAY);
    return () => clearInterval(timer);
  }, [running]);

  const touch = () => { touched.current = Date.now(); };

  return (
    <div className="carousel">
      <div className="carousel-buttons">
        <button type="button" className="btn" aria-label={tr('Previous templates')} onClick={() => { touch(); move(-1); }}>‹</button>
        <button type="button" className="btn" aria-label={tr(playing ? 'Pause slideshow' : 'Play slideshow')} onClick={() => { touched.current = 0; setPlaying(!playing); }}>{playing ? '❚❚' : '▶'}</button>
        <button type="button" className="btn" aria-label={tr('Next templates')} onClick={() => { touch(); move(1); }}>›</button>
      </div>
      <div
        className="tile-row"
        ref={row}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(false)}
        onFocus={(e) => e.target.matches(':focus-visible') && setFocus(true)}
        onBlur={() => setFocus(false)}
        onTouchStart={touch}
        onTouchEnd={touch}
      >
        {templates.map((t) => <TemplateCard key={t.id} template={t} onView={onView} />)}
      </div>
    </div>
  );
}
