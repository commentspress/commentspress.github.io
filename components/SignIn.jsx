import { useState } from 'react';
import { signIn } from './commentspress.js';

export default function SignIn({ onSignIn }) {
  const [error, setError] = useState('');

  async function send(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError('');
    try {
      onSignIn(await signIn(form.get('email'), form.get('password')));
    } catch (problem) {
      setError(problem.message);
    }
  }

  return (
    <form className="comment-form" onSubmit={send}>
      <label>Email <input name="email" type="email" autoComplete="username" required /></label>
      <label>Password <input name="password" type="password" autoComplete="current-password" required /></label>
      <button>Sign in to comment</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
