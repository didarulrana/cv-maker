import { useEffect, useMemo, useRef, useState } from 'react';
import useGhostText, { canGhost } from './useGhostText.js';
import { withPlaceholders } from '../core/placeholder.js';

const A4 = { width: 794, height: 1123 }; // px at 96dpi

// placeholders: show light sample text for empty fields (screen only).
export default function Preview({ template, data, placeholders = false }) {
  const { Component } = template;
  const box = useRef(null);
  const page = useRef(null);
  const [scale, setScale] = useState(1);
  const ghost = placeholders && canGhost;
  const shown = useMemo(() => (ghost ? withPlaceholders(data) : data), [ghost, data]);
  useGhostText(page, shown);

  // Scales the A4 page to the panel. Printing ignores this (print.css).
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width === 0) return;
      // The editor panel has a fixed height on wide screens, so fit the whole page in it.
      const fitHeight = placeholders && window.matchMedia('(min-width: 801px)').matches;
      setScale(Math.min(1, width / A4.width, fitHeight ? height / A4.height : 1));
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [placeholders]);

  return (
    <div className="preview" ref={box}>
      <div className={`preview-scale${ghost ? ' screen-only' : ''}`} ref={page} style={{ zoom: scale }}>
        <Component data={shown} />
      </div>
      {ghost && (
        <div className="print-only">
          <Component data={data} />
        </div>
      )}
    </div>
  );
}
