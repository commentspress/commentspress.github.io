export default function CommentItem({ comment, actions }) {
  return (
    <li>
      <p><strong>{comment.display_name}</strong> <time>{comment.created_at.slice(0, 10)}</time></p>
      <p className="comment-body">{comment.body}</p>
      {actions?.(comment)}
      {comment.children && (
        <ul>
          {comment.children.map((reply) => <CommentItem key={reply.id} comment={reply} actions={actions} />)}
        </ul>
      )}
    </li>
  );
}
