import { useT } from './i18n.jsx';

export default function Field({ label, value = '', onChange, multiline, type = 'text', placeholder }) {
  const tr = useT();
  return (
    <label className="field">
      <span>{tr(label)}</span>
      {multiline ? (
        <textarea rows="4" placeholder={placeholder && tr(placeholder)} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input type={type} placeholder={placeholder && tr(placeholder)} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

// One item per line. Blank lines are kept while typing; templates skip them.
export function LinesField({ label, value = [], onChange }) {
  const tr = useT();
  return (
    <Field
      label={`${tr(label)} (${tr('one per line')})`}
      multiline
      value={value.join('\n')}
      onChange={(text) => onChange(text === '' ? [] : text.split('\n'))}
    />
  );
}
