import { useEffect, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Link, useLocation } from 'react-router-dom';
import Faq from '../components/Faq.jsx';
import Field from '../components/Field.jsx';
import { CONTACT_EMAIL, FACEBOOK_URL } from '../core/config.js';
import { canSendMessage, sendMessage } from '../services/contact.js';
import { useT } from '../components/i18n.jsx';

const empty = { name: '', email: '', subject: '', message: '' };

const Info = ({ icon, label, title, children }) => (
  <li className="info-card">
    <Icon name={icon} />
    <div>
      <span className="info-label">{label}</span>
      <strong>{title}</strong>
      <small>{children}</small>
    </div>
  </li>
);

export default function Contact() {
  const tr = useT();
  const [ready, setReady] = useState(null);
  const { state } = useLocation();
  const [form, setForm] = useState({ ...empty, subject: state?.subject || '' });
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    canSendMessage().then(setReady);
  }, []);

  const set = (key) => (value) => setForm({ ...form, [key]: value });

  async function submit(event) {
    event.preventDefault();
    if (['name', 'email', 'message'].some((key) => !form[key].trim())) {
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
    <>
      <div className="wrap contact">
        <section>
          <span className="pill">{tr('Support and feedback')}</span>
          <h1>{tr('Get in touch with us')}</h1>
          <p className="muted">{tr('Have a question, a problem or a CV design you would like to see? Send us a message.')}</p>
          <ul className="info-list">
            {FACEBOOK_URL && (
              <Info icon="f" label="Facebook" title={<a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">{tr('Message us')}</a>}>
                {tr('Opens in a new tab.')}
              </Info>
            )}
            <Info icon="mail" label={tr('Email support')} title={<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>}>
              {tr('Email us, or use the message form.')}
            </Info>
            <Info icon="clock" label={tr('Response time')} title={tr('As soon as we can')}>{tr('SohojCV is run by one person.')}</Info>
            <Info icon="pin" label={tr('Based in')} title={tr('Dhaka, Bangladesh')}>{tr('Made for job seekers.')}</Info>
          </ul>
          <p className="privacy-note">{tr('We use your details only to reply. No newsletters.')}</p>
        </section>
        <form className="card contact-form" onSubmit={submit}>
          <h2>{tr('Send us a message')}</h2>
          <p className="muted">{tr('Fill in the form below.')}</p>
          <div className="pair">
            <Field label="Name" placeholder="Your name" value={form.name} onChange={set('name')} />
            <Field label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
          </div>
          <Field label="Subject" placeholder="How can we help?" value={form.subject} onChange={set('subject')} />
          <Field label="Message" multiline placeholder="Type your message here." value={form.message} onChange={set('message')} />
          {/* Spam trap: people never see or tick this. */}
          <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
          <button type="submit" className="btn btn-primary btn-wide" disabled={!ready || sending} aria-busy={sending}>{sending && <span className="spinner" aria-hidden="true" />}{tr('Send message')}</button>
          <p role="status">{tr(ready === false ? 'The email form is not set up yet.' : status)}</p>
          <p className="muted">{tr('Your message is delivered by Web3Forms. See the')} <Link to="/privacy">{tr('Privacy Policy')}</Link>.</p>
        </form>
      </div>
      <Faq />
    </>
  );
}
