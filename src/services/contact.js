// NOW: Web3Forms email relay. LATER: own backend.
import { WEB3FORMS_KEY } from '../core/config.js';

export async function canSendMessage() {
  return Boolean(WEB3FORMS_KEY);
}

export async function sendMessage({ name, email, subject, message, botcheck = false }) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: subject?.trim() || 'CV Maker contact form', name, email, message, botcheck }),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message || 'Send failed');
}
