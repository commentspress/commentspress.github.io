import { useState } from 'react';
import { sendMessage } from './commentspress.js';

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function send(event) {
    event.preventDefault();
    setError('');
    try {
      await sendMessage(Object.fromEntries(new FormData(event.currentTarget)));
      setSent(true);
    } catch (problem) {
      setError(problem.message);
    }
  }

  if (sent) return <p role="status">Thank you, we have your message.</p>;
  return (
    <form className="comment-form" onSubmit={send}>
      <label>Email <input name="email" type="email" autoComplete="email" required /></label>
      <label>Subject <input name="subject" /></label>
      <label>Message <textarea name="message" rows="4" required /></label>
      {/* People do not see this field. A message that fills it in is thrown away. */}
      <input name="website" hidden />
      <button>Send</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
