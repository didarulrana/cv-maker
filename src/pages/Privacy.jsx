import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <div className="wrap prose">
      <h1>Privacy Policy</h1>
      <p>Last updated: 23 December 2026</p>
      <h2>Your CV data</h2>
      <p>Everything you type, including your photo, is saved only in this browser on your device. It is not uploaded to us, and we cannot see it.</p>
      <p>Clearing your browser data deletes your saved CVs. Use Export JSON to keep a backup. Anyone who uses the same browser can open them, so remove your CVs on a shared computer.</p>
      <h2>Contact form</h2>
      <p>If you send a message, your name, email and message go to our email through Web3Forms, an outside service. We use them only to reply to you.</p>
      <h2>Hosting</h2>
      <p>The site is hosted on GitHub Pages. GitHub may record technical data such as your IP address when you visit.</p>
      <h2>Cookies and tracking</h2>
      <p>This site does not set cookies and has no ads or analytics.</p>
      <h2>Questions</h2>
      <p>Use the <Link to="/contact">Contact</Link> page.</p>
    </div>
  );
}
