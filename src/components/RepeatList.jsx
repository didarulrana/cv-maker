import DateField from './DateField.jsx';
import Field, { LinesField } from './Field.jsx';
import { useT } from './i18n.jsx';

export default function RepeatList({ title, fields, items, onChange }) {
  const tr = useT();
  const update = (index, key, value) =>
    onChange(items.map((item, i) => (i === index ? { ...item, [key]: value } : item)));

  const move = (index, step) => {
    const next = [...items];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    onChange(next);
  };

  const add = () =>
    onChange([...items, Object.fromEntries(fields.map((f) => [f.key, f.lines ? [] : '']))]);

  return (
    <fieldset>
      <legend>{tr(title)}</legend>
      {items.map((item, index) => (
        <div className="entry" key={index}>
          {fields.map((f) =>
            f.lines ? (
              <LinesField key={f.key} label={f.label} value={item[f.key]} onChange={(v) => update(index, f.key, v)} />
            ) : f.date ? (
              <DateField key={f.key} label={f.label} value={item[f.key]} allowPresent={f.present} onChange={(v) => update(index, f.key, v)} />
            ) : (
              <Field key={f.key} type={f.type} label={f.label} value={item[f.key]} onChange={(v) => update(index, f.key, v)} />
            ),
          )}
          <div className="actions">
            <button type="button" disabled={index === 0} onClick={() => move(index, -1)}>{tr('Up')}</button>
            <button type="button" disabled={index === items.length - 1} onClick={() => move(index, 1)}>{tr('Down')}</button>
            <button type="button" onClick={() => onChange(items.filter((_, i) => i !== index))}>{tr('Remove')}</button>
          </div>
        </div>
      ))}
      <button type="button" onClick={add}>{tr('+ Add')}</button>
    </fieldset>
  );
}
