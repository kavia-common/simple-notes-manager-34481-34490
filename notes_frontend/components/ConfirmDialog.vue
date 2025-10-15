<template>
  <div v-if="open" class="overlay" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
    <div class="modal surface-card">
      <h3 id="confirm-title">{{ title }}</h3>
      <p class="message">{{ message }}</p>
      <div class="actions">
        <button class="btn btn-outline" @click="$emit('cancel')">Cancel</button>
        <button class="btn" style="background: var(--color-error)" @click="$emit('confirm')">Delete</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// PUBLIC_INTERFACE
defineProps<{
  open: boolean;
  title?: string;
  message?: string;
}>();
defineEmits<{
  (e: 'confirm'): void;
  (e: 'cancel'): void;
}>();
</script>

<style scoped>
@import '~/assets/css/theme.css';

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(17,24,39,0.45);
  display: grid;
  place-items: center;
  z-index: 50;
}

.modal {
  width: min(92vw, 440px);
  padding: 18px;
  border-radius: var(--radius-md);
}

.message {
  color: #4B5563;
}

.actions {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
