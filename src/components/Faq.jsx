import { faqs } from '../core/home.js';
import { useT } from './i18n.jsx';

export default function Faq() {
  const tr = useT();
  return (
    <section className="wrap faq">
      <h2 className="section-title">{tr('Frequently asked questions')}</h2>
      {faqs.map(([question, answer]) => (
        <details key={question}>
          <summary>{tr(question)}</summary>
          <p>{tr(answer)}</p>
        </details>
      ))}
    </section>
  );
}
