import { useT } from './i18n.jsx';
export default function CheckList({ results }) {
  const tr = useT();
  return (
    <>
      <p><strong>{tr('{n} of {total} checks passed', { n: results.filter((r) => r.ok).length, total: results.length })}</strong></p>
      <ul className="checks">
        {results.map((r) => (
          <li key={r.text} className={r.ok ? 'ok' : 'fix'}>
            <b>{tr(r.ok ? 'Good' : 'Fix')}</b> {tr(r.text, r.vars)}
          </li>
        ))}
      </ul>
    </>
  );
}
