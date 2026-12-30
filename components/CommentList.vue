<script setup>
import { ref, watchEffect } from 'vue';
import { listComments } from './commentspress.js';
import CommentItem from './CommentItem.vue';

const props = defineProps(['page']);
const comments = ref(null);
const error = ref('');

watchEffect(async (onCleanup) => {
  let current = true;
  onCleanup(() => { current = false; });
  try {
    const list = await listComments(props.page);
    if (current) comments.value = list.data;
  } catch (problem) {
    if (current) error.value = problem.message;
  }
});
</script>

<template>
  <p v-if="error" role="alert">{{ error }}</p>
  <p v-else-if="!comments">Loading comments…</p>
  <p v-else-if="!comments.length">No comments yet.</p>
  <ul v-else class="comments">
    <CommentItem v-for="comment in comments" :key="comment.id" :comment="comment" />
  </ul>
</template>
