import './server.js';
import '../components/comments.css';
import { createRoot } from 'react-dom/client';
import CommentList from '../components/CommentList.jsx';
import Comments from '../components/Comments.jsx';
import ContactForm from '../components/ContactForm.jsx';

const components = { CommentList, Comments, ContactForm };
for (const box of document.querySelectorAll('[data-preview]')) {
  const Component = components[box.dataset.preview];
  createRoot(box).render(<Component page="my-first-post" />);
}
