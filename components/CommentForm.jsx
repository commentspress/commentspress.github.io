import { useState } from 'react';

export default function CommentForm({ label, onSend }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setError('');
    try {
      await onSend(new FormData(form).get('body'));
      form.reset();
    } catch (problem) {
      setError(problem.message);
    }
    setBusy(false);
  }

  return (
    <form className="comment-form" onSubmit={send}>
      <label>{label} <textarea name="body" rows="3" required /></label>
      <button disabled={busy}>Send</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
