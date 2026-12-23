import { Link } from 'react-router-dom';
import { useT } from '../components/i18n.jsx';

export default function Privacy() {
  const tr = useT();
  return (
    <div className="wrap prose">
      <h1>{tr('Privacy Policy')}</h1>
      <p>{tr('Last updated: 23 December 2026')}</p>
      <h2>{tr('Your CV data')}</h2>
      <p>{tr('Everything you type, including your photo, is saved only in this browser on your device. It is not uploaded to us, and we cannot see it.')}</p>
      <p>{tr('Clearing your browser data deletes your saved CVs. Use Export JSON to keep a backup. Anyone who uses the same browser can open them, so remove your CVs on a shared computer.')}</p>
      <p>{tr('Your language choice is also saved in this browser.')}</p>
      <h2>{tr('Contact form')}</h2>
      <p>{tr('If you send a message, your name, email and message go to our email through Web3Forms, an outside service. We use them only to reply to you.')}</p>
      <h2>{tr('Hosting')}</h2>
      <p>{tr('The site is hosted on GitHub Pages. GitHub may record technical data such as your IP address when you visit.')}</p>
      <h2>{tr('Cookies and tracking')}</h2>
      <p>{tr('This site does not set cookies and has no ads or analytics.')}</p>
      <h2>{tr('Questions')}</h2>
      <p><Link to="/contact">{tr('Go to the Contact page')}</Link></p>
    </div>
  );
}
