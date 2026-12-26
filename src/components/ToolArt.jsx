// Decorative hero pictures for the career tools. They are samples, so the text stays in English.
import { demoData } from '../core/demo.js';

const Art = ({ name, children }) => <div className={`art art-${name}`} lang="en" aria-hidden="true">{children}</div>;

const Photo = ({ className, caption }) => (
  <figure className={className}>
    <span><img src={demoData.basics.photo} alt="" /></span>
    <figcaption>{caption}</figcaption>
  </figure>
);

export const PhotoArt = () => (
  <Art name="photo">
    <Photo className="square" caption="300 × 300 px · 100 KB" />
    <figure className="sign">
      <svg viewBox="0 0 150 40"><path d="M6 30c10-26 22-28 18-10s10 14 18-2 12-6 8 6 12 8 20-6 6 12 18 6 14-14 20-8 4 14 18 6 14-10 20-8" /></svg>
      <figcaption>300 × 80 px · 60 KB</figcaption>
    </figure>
  </Art>
);

export const PassportArt = () => (
  <Art name="passport">
    <Photo className="visa" caption="35 × 45 mm" />
    <Photo className="us" caption="2 × 2 inch" />
  </Art>
);

export const AtsArt = () => (
  <Art name="ats">
    <div className="sheet">
      <strong>ATS score: 82/100</strong>
      <i className="meter"><i /></i>
      <ul className="chips">
        <li className="ok">networking</li>
        <li className="ok">windows server</li>
        <li className="ok">cisco</li>
        <li className="fix">firewall (missing)</li>
      </ul>
    </div>
  </Art>
);

export const SummaryArt = () => (
  <Art name="summary">
    <div className="sheet">
      <strong>Professional summary</strong>
      <p>IT professional with 4+ years of experience in network administration and user support.</p>
      <ul className="marks">
        <li>Good length</li>
        <li>Mentions experience</li>
        <li className="fix">Add one real result</li>
      </ul>
    </div>
  </Art>
);

export const LetterArt = () => (
  <Art name="letter">
    <div className="sheet" />
    <div className="sheet">
      <strong>Dear Hiring Manager,</strong>
      <p>I am writing to apply for the IT Officer position at [Company].</p>
      <p>My relevant skills include networking and user support.</p>
      <p>I would welcome the chance to discuss the role.</p>
      <p>Sincerely,<br />[Your name]</p>
    </div>
  </Art>
);
