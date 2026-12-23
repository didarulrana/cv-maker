import { countries, getCountry } from '../core/countries.js';

export default function CountryStamps({ value, onChange }) {
  const selected = getCountry(value);
  return (
    <div className="country">
      <div className="stamp-buttons" role="group" aria-label="CV country format">
        {countries.map((c) => (
          <button key={c.code} type="button" className="stamp" disabled={!c.ready} aria-pressed={c.code === selected.code} onClick={() => onChange(c.code)}>
            {c.name}
            {!c.ready && <small>Coming soon</small>}
          </button>
        ))}
      </div>
      <p className="hint" lang="bn">{selected.hint}</p>
    </div>
  );
}
