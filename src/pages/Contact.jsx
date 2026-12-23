import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Field from '../components/Field.jsx';
import { FACEBOOK_URL } from '../core/config.js';
import { canSendMessage, sendMessage } from '../services/contact.js';

const empty = { name: '', email: '', message: '' };

export default function Contact() {
  const [ready, setReady] = useState(null);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    canSendMessage().then(setReady);
  }, []);

  const set = (key) => (value) => setForm({ ...form, [key]: value });

  async function submit(event) {
    event.preventDefault();
    if (Object.values(form).some((v) => !v.trim())) {
      setStatus('Please fill in your name, email and message.');
      return;
    }
    setSending(true);
    setStatus('Sending...');
    try {
      await sendMessage({ ...form, botcheck: event.target.botcheck.checked });
      setForm(empty);
      setStatus('Message sent. Thank you!');
    } catch {
      setStatus('Could not send the message. Please try again.');
    }
    setSending(false);
  }

  return (
    <div className="wrap prose">
      <h1>Contact</h1>
      <p>Questions, problems or a CV design you would like to see? Send a message.</p>
      {FACEBOOK_URL && <p><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Message us on Facebook</a></p>}
      {ready === false && <p role="status">The email form is not set up yet.</p>}
      {ready && (
        <form className="card" onSubmit={submit}>
          <Field label="Your name" value={form.name} onChange={set('name')} />
          <Field label="Your email" type="email" value={form.email} onChange={set('email')} />
          <Field label="Message" multiline value={form.message} onChange={set('message')} />
          {/* Spam trap: people never see or tick this. */}
          <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
          <button type="submit" className="btn btn-primary" disabled={sending}>Send message</button>
          <p role="status">{status}</p>
          <p className="muted">Your message is delivered by Web3Forms. See the <Link to="/privacy">Privacy Policy</Link>.</p>
        </form>
      )}
    </div>
  );
}
