import { useRef, useState } from 'react';
import Field, { LinesField } from './Field.jsx';
import { useT } from './i18n.jsx';
import { columnsFor } from '../core/layout.js';

const NAMES = {
  summary: 'Summary', experience: 'Experience', internships: 'Internships', volunteer: 'Volunteer Experience',
  education: 'Education', certifications: 'Certifications', trainings: 'Training', workshops: 'Workshops',
  awards: 'Awards', skills: 'Skills', software: 'Software', languages: 'Languages', projects: 'Projects',
  hobbies: 'Hobbies', references: 'References', personal: 'Personal information', declaration: 'Declaration',
};

// Order, hide and add sections. A section moves inside its own column of the design.
export default function SectionManager({ data, template, allowed, onChange }) {
  const tr = useT();
  const [dragged, setDragged] = useState('');
  const saved = data.order[template.id] || [];
  const columns = columnsFor(template.layout, data, saved);
  const saveOrder = (order) => onChange({ ...data, order: { ...data.order, [template.id]: order } });
  const visible = (column) => column.filter((block) => block.split(' ').some(allowed));
  const name = (id) => {
    const own = data.custom.find((c) => c.id === id);
    return own ? own.title || tr('New section') : tr(NAMES[id]);
  };

  // Moves a block to where `target` is, then saves the order of every column.
  function move(column, block, target) {
    if (!target || block === target) return;
    const next = columns.map((list, i) => {
      if (i !== column) return list;
      const rest = list.filter((b) => b !== block);
      rest.splice(list.indexOf(target), 0, block);
      return rest;
    });
    saveOrder(next.flat().flatMap((b) => b.split(' ')));
  }

  // The window listeners outlive renders, so they read the newest `move` from here.
  const latest = useRef(move);
  latest.current = move;

  // Pointer events work with a mouse and with a finger.
  function startDrag(event, column, block) {
    event.preventDefault();
    setDragged(block);
    const over = (e) => {
      const row = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-block]');
      if (row && Number(row.dataset.column) === column) latest.current(column, block, row.dataset.block);
    };
    const stop = () => {
      setDragged('');
      window.removeEventListener('pointermove', over);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
    };
    window.addEventListener('pointermove', over);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
  }

  const toggle = (id) =>
    onChange({ ...data, hidden: data.hidden.includes(id) ? data.hidden.filter((h) => h !== id) : [...data.hidden, id] });

  const update = (id, key, value) =>
    onChange({ ...data, custom: data.custom.map((c) => (c.id === id ? { ...c, [key]: value } : c)) });
  const add = () =>
    onChange({ ...data, custom: [...data.custom, { id: `custom-${crypto.randomUUID().slice(0, 8)}`, title: '', bullets: [] }] });
  const remove = (id) => onChange({
    ...data,
    custom: data.custom.filter((c) => c.id !== id),
    hidden: data.hidden.filter((h) => h !== id),
  });

  return (
    <>
      {columns.map((column, c) => (
        <fieldset key={c}>
          <legend>{tr(columns.length === 1 ? 'Order of sections' : c === 0 ? 'Left column' : 'Right column')}</legend>
          <ul className="section-list">
            {visible(column).map((block, i, list) => (
              <li key={block} data-block={block} data-column={c} className={dragged === block ? 'dragging' : ''}>
                <span className="drag-handle" aria-hidden="true" onPointerDown={(e) => startDrag(e, c, block)}>⠿</span>
                <span className="section-names">
                  {block.split(' ').filter(allowed).map((id) => (
                    <label key={id}>
                      <input type="checkbox" checked={!data.hidden.includes(id)} onChange={() => toggle(id)} />
                      {name(id)}
                    </label>
                  ))}
                </span>
                <button type="button" aria-label={tr('Move up')} title={tr('Move up')} disabled={i === 0} onClick={() => move(c, block, list[i - 1])}>↑</button>
                <button type="button" aria-label={tr('Move down')} title={tr('Move down')} disabled={i === list.length - 1} onClick={() => move(c, block, list[i + 1])}>↓</button>
              </li>
            ))}
          </ul>
        </fieldset>
      ))}
      {saved.length > 0 && (
        <button type="button" className="btn" onClick={() => saveOrder([])}>{tr('Reset order')}</button>
      )}
      <fieldset>
        <legend>{tr('Custom sections')}</legend>
        {data.custom.map((section) => (
          <div className="entry" key={section.id}>
            <Field label="Section title" value={section.title} onChange={(v) => update(section.id, 'title', v)} />
            <LinesField label="Content" value={section.bullets} onChange={(v) => update(section.id, 'bullets', v)} />
            <div className="actions">
              <button type="button" onClick={() => remove(section.id)}>{tr('Remove')}</button>
            </div>
          </div>
        ))}
        <button type="button" onClick={add}>{tr('+ Add section')}</button>
      </fieldset>
    </>
  );
}
