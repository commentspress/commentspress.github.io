<script setup>
import { ref } from 'vue';
import { signIn } from './commentspress.js';

const emit = defineEmits(['signIn']);
const email = ref('');
const password = ref('');
const error = ref('');

async function submit() {
  error.value = '';
  try {
    emit('signIn', await signIn(email.value, password.value));
  } catch (problem) {
    error.value = problem.message;
  }
}
</script>

<template>
  <form class="comment-form" @submit.prevent="submit">
    <label>Email <input v-model="email" type="email" autocomplete="username" required></label>
    <label>Password <input v-model="password" type="password" autocomplete="current-password" required></label>
    <button>Sign in to comment</button>
    <p v-if="error" role="alert">{{ error }}</p>
  </form>
</template>
