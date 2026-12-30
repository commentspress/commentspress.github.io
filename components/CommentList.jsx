import { useEffect, useState } from 'react';
import { listComments } from './commentspress.js';
import CommentItem from './CommentItem.jsx';

export default function CommentList({ page }) {
  const [comments, setComments] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let current = true;
    listComments(page).then(
      (list) => current && setComments(list.data),
      (problem) => current && setError(problem.message),
    );
    return () => { current = false; };
  }, [page]);

  if (error) return <p role="alert">{error}</p>;
  if (!comments) return <p>Loading comments…</p>;
  if (!comments.length) return <p>No comments yet.</p>;
  return (
    <ul className="comments">
      {comments.map((comment) => <CommentItem key={comment.id} comment={comment} />)}
    </ul>
  );
}
