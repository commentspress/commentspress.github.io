import './server.js';
import '../components/comments.css';
import { createApp } from 'vue';
import CommentList from '../components/CommentList.vue';
import Comments from '../components/Comments.vue';
import ContactForm from '../components/ContactForm.vue';

const components = { CommentList, Comments, ContactForm };
for (const box of document.querySelectorAll('[data-preview]')) {
  const name = box.dataset.preview;
  createApp(components[name], name === 'ContactForm' ? {} : { page: 'my-first-post' }).mount(box);
}
