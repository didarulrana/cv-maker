import { countries, getCountry } from '../core/countries.js';
import { useT } from './i18n.jsx';

export default function CountryStamps({ value, onChange }) {
  const tr = useT();
  const selected = getCountry(value);
  return (
    <div className="country">
      <div className="stamp-buttons" role="group" aria-label={tr('CV country format')}>
        {countries.map((c) => (
          <button key={c.code} type="button" className="stamp" disabled={!c.ready} aria-pressed={c.code === selected.code} onClick={() => onChange(c.code)}>
            {tr(c.name)}
            {!c.ready && <small>{tr('Coming soon')}</small>}
          </button>
        ))}
      </div>
      <p className="hint">{tr(selected.hint)}</p>
    </div>
  );
}
