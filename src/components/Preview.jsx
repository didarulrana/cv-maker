import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import useGhostText, { canGhost } from './useGhostText.js';
import { applyCountry, getCountry } from '../core/countries.js';
import { pickFields } from '../core/fields.js';
import { toDisplay } from '../core/format.js';
import { applyHidden } from '../core/layout.js';
import { withPlaceholders } from '../core/placeholder.js';
import { useT } from './i18n.jsx';

const A4_WIDTH = 794; // px at 96dpi
const STEPS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]; // relative to "fit width"

// editing: zoom buttons and light sample text for empty fields (screen only).
export default function Preview({ template, data, editing = false }) {
  const tr = useT();
  const { Component } = template;
  const box = useRef(null);
  const page = useRef(null);
  const [fit, setFit] = useState(1);
  const [step, setStep] = useState(STEPS.indexOf(1));
  const scale = fit * STEPS[step];
  const ghost = editing && canGhost;
  const { fields } = template;
  const country = getCountry(data.basics.country);
  // A template gets only its own section order.
  const order = data.order?.[template.id] || [];
  const shown = useMemo(
    () => toDisplay(applyHidden(applyCountry(pickFields(ghost ? withPlaceholders(data) : data, fields), country))),
    [ghost, data, fields, country],
  );
  const printed = useMemo(
    () => toDisplay(applyHidden(applyCountry(pickFields(data, fields), country))),
    [data, fields, country],
  );
  useGhostText(page, shown);

  // Fits the A4 page to the panel width. Printing ignores this (print.css).
  // Measured before the first paint, so the page never shows full size and then shrinks.
  useLayoutEffect(() => {
    const node = box.current;
    const apply = (width) => { if (width > 0) setFit(Math.min(1, width / A4_WIDTH)); };
    const style = getComputedStyle(node);
    apply(node.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight));
    const observer = new ResizeObserver(([entry]) => apply(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="preview" ref={box}>
      {editing && (
        <div className="zoom-bar">
          <button type="button" aria-label={tr('Zoom out')} disabled={step === 0} onClick={() => setStep(step - 1)}>−</button>
          <button type="button" title={tr('Reset zoom')} onClick={() => setStep(STEPS.indexOf(1))}>{Math.round(scale * 100)}%</button>
          <button type="button" aria-label={tr('Zoom in')} disabled={step === STEPS.length - 1} onClick={() => setStep(step + 1)}>+</button>
        </div>
      )}
      <div lang="en" className={`preview-scale${ghost ? ' screen-only' : ''}`} ref={page} style={{ zoom: scale }}>
        <Component data={{ ...shown, order }} />
      </div>
      {ghost && (
        <div lang="en" className="print-only">
          <Component data={{ ...printed, order }} />
        </div>
      )}
    </div>
  );
}
