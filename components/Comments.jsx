import { useCallback, useEffect, useState } from 'react';
import { addComment, listComments } from './commentspress.js';
import CommentForm from './CommentForm.jsx';
import CommentItem from './CommentItem.jsx';
import SignIn from './SignIn.jsx';

export default function Comments({ page }) {
  const [list, setList] = useState(null);
  const [session, setSession] = useState(null);
  const [note, setNote] = useState('');
  const token = session?.access_token;

  const load = useCallback(
    () => listComments(page, token).then(setList, (problem) => setNote(problem.message)),
    [page, token],
  );
  useEffect(() => { load(); }, [load]);

  if (!list) return <p>{note || 'Loading comments…'}</p>;
  const { locked_comments, moderate_comments, unlimited_replies } = list.page_info;

  async function send(body, parent_id) {
    const added = await addComment(page, { body, parent_id }, token);
    const waits = added.held || moderate_comments;
    setNote(waits ? 'Thank you. Your comment will appear once someone has approved it.' : '');
    await load();
  }

  function reply(comment) {
    if (!session || locked_comments || (comment.parent_id && !unlimited_replies)) return null;
    // A new reply changes the key, which closes the form again.
    return (
      <details key={comment.children?.length}>
        <summary>Reply</summary>
        <CommentForm label={`Reply to ${comment.display_name}`} onSend={(body) => send(body, comment.id)} />
      </details>
    );
  }

  return (
    <>
      {locked_comments && <p>Comments are closed.</p>}
      {!locked_comments && !session && <SignIn onSignIn={setSession} />}
      {!locked_comments && session && <CommentForm label="Your comment" onSend={(body) => send(body)} />}
      {session && (
        <p>Signed in as {session.user.display_name}. <button onClick={() => setSession(null)}>Sign out</button></p>
      )}
      <p role="status">{note}</p>
      <ul className="comments">
        {list.data.map((comment) => <CommentItem key={comment.id} comment={comment} actions={reply} />)}
      </ul>
      {!list.data.length && <p>No comments yet.</p>}
    </>
  );
}
