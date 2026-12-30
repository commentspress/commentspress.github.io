<script setup>
import { ref, watch } from 'vue';
import { addComment, listComments } from './commentspress.js';
import CommentForm from './CommentForm.vue';
import CommentItem from './CommentItem.vue';
import SignIn from './SignIn.vue';

const props = defineProps(['page']);
const list = ref(null);
const session = ref(null);
const note = ref('');

async function load() {
  try {
    list.value = await listComments(props.page, session.value?.access_token);
  } catch (problem) {
    note.value = problem.message;
  }
}
watch([() => props.page, session], load, { immediate: true });

async function send(body, parent_id) {
  const added = await addComment(props.page, { body, parent_id }, session.value.access_token);
  const waits = added.held || list.value.page_info.moderate_comments;
  note.value = waits ? 'Thank you. Your comment will appear once someone has approved it.' : '';
  await load();
}

function canReply(comment) {
  const { locked_comments, unlimited_replies } = list.value.page_info;
  return session.value && !locked_comments && (!comment.parent_id || unlimited_replies);
}
</script>

<template>
  <p v-if="!list">{{ note || 'Loading comments…' }}</p>
  <template v-else>
    <p v-if="list.page_info.locked_comments">Comments are closed.</p>
    <SignIn v-else-if="!session" @sign-in="session = $event" />
    <CommentForm v-else label="Your comment" :send="(body) => send(body)" />
    <p v-if="session">
      Signed in as {{ session.user.display_name }}. <button @click="session = null">Sign out</button>
    </p>
    <p role="status">{{ note }}</p>
    <ul class="comments">
      <CommentItem v-for="item in list.data" :key="item.id" :comment="item" v-slot="{ comment }">
        <!-- A new reply changes the key, which closes the form again. -->
        <details v-if="canReply(comment)" :key="comment.children?.length">
          <summary>Reply</summary>
          <CommentForm :label="`Reply to ${comment.display_name}`" :send="(body) => send(body, comment.id)" />
        </details>
      </CommentItem>
    </ul>
    <p v-if="!list.data.length">No comments yet.</p>
  </template>
</template>
