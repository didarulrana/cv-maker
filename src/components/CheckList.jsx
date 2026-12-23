export default function CheckList({ results }) {
  return (
    <>
      <p><strong>{results.filter((r) => r.ok).length} of {results.length} checks passed</strong></p>
      <ul className="checks">
        {results.map((r) => (
          <li key={r.text} className={r.ok ? 'ok' : 'fix'}>
            <b>{r.ok ? 'Good' : 'Fix'}</b> {r.text}
          </li>
        ))}
      </ul>
    </>
  );
}
