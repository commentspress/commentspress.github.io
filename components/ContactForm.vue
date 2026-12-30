<script setup>
import { reactive, ref } from 'vue';
import { sendMessage } from './commentspress.js';

const message = reactive({ email: '', subject: '', message: '', website: '' });
const sent = ref(false);
const error = ref('');

async function submit() {
  error.value = '';
  try {
    await sendMessage(message);
    sent.value = true;
  } catch (problem) {
    error.value = problem.message;
  }
}
</script>

<template>
  <p v-if="sent" role="status">Thank you, we have your message.</p>
  <form v-else class="comment-form" @submit.prevent="submit">
    <label>Email <input v-model="message.email" type="email" autocomplete="email" required></label>
    <label>Subject <input v-model="message.subject"></label>
    <label>Message <textarea v-model="message.message" rows="4" required></textarea></label>
    <!-- People do not see this field. A message that fills it in is thrown away. -->
    <input v-model="message.website" hidden>
    <button>Send</button>
    <p v-if="error" role="alert">{{ error }}</p>
  </form>
</template>
