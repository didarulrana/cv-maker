import { useT } from './i18n.jsx';
const ISO = /^\d{4}-\d{2}-\d{2}$/;

// Calendar input. With allowPresent, the value can also be "Present".
export default function DateField({ label, value = '', onChange, allowPresent }) {
  const tr = useT();
  const present = allowPresent && value === 'Present';
  const picked = ISO.test(value);

  return (
    <div className="field">
      <label>
        <span>{tr(label)}</span>
        <input type="date" value={picked ? value : ''} disabled={present} onChange={(e) => onChange(e.target.value)} />
      </label>
      {value && !picked && !present && <small>{tr('Now shows “{value}”. Pick a date to replace it.', { value })}</small>}
      {allowPresent && (
        <label className="check">
          <input type="checkbox" checked={present} onChange={(e) => onChange(e.target.checked ? 'Present' : '')} />
          {tr('Current / Present')}
        </label>
      )}
    </div>
  );
}
