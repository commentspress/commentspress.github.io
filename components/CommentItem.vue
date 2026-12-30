<script setup>
defineProps(['comment']);
</script>

<template>
  <li>
    <p><strong>{{ comment.display_name }}</strong> <time>{{ comment.created_at.slice(0, 10) }}</time></p>
    <p class="comment-body">{{ comment.body }}</p>
    <slot :comment="comment" />
    <ul v-if="comment.children">
      <CommentItem v-for="reply in comment.children" :key="reply.id" :comment="reply">
        <template #default="inner"><slot v-bind="inner" /></template>
      </CommentItem>
    </ul>
  </li>
</template>
