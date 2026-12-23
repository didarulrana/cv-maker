export default function Field({ label, value = '', onChange, multiline, type = 'text', placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      {multiline ? (
        <textarea rows="4" placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

// One item per line. Blank lines are kept while typing; templates skip them.
export function LinesField({ label, value = [], onChange }) {
  return (
    <Field
      label={`${label} (one per line)`}
      multiline
      value={value.join('\n')}
      onChange={(text) => onChange(text === '' ? [] : text.split('\n'))}
    />
  );
}
