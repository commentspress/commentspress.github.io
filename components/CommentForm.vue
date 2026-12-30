<script setup>
import { ref } from 'vue';

const props = defineProps(['label', 'send']);
const body = ref('');
const error = ref('');
const busy = ref(false);

async function submit() {
  busy.value = true;
  error.value = '';
  try {
    await props.send(body.value);
    body.value = '';
  } catch (problem) {
    error.value = problem.message;
  }
  busy.value = false;
}
</script>

<template>
  <form class="comment-form" @submit.prevent="submit">
    <label>{{ label }} <textarea v-model="body" rows="3" required></textarea></label>
    <button :disabled="busy">Send</button>
    <p v-if="error" role="alert">{{ error }}</p>
  </form>
</template>
