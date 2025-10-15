<template>
  <div class="search-bar surface-card">
    <label class="sr-only" for="search">Search notes</label>
    <div class="field">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" class="icon">
        <path d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <input
        id="search"
        class="input"
        type="text"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        placeholder="Search notes by title or content..."
        aria-label="Search notes"
      />
      <button v-if="modelValue" class="clear" @click="$emit('update:modelValue','')" aria-label="Clear search">
        ✕
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// PUBLIC_INTERFACE
defineProps<{ modelValue: string }>();
defineEmits<{ (e: 'update:modelValue', value: string): void }>();
</script>

<style scoped>
@import '~/assets/css/theme.css';

.search-bar {
  padding: 10px;
  border-radius: var(--radius-md);
}

.field {
  position: relative;
}

.icon {
  position: absolute;
  top: 50%;
  left: 10px;
  transform: translateY(-50%);
  color: #6B7280;
}

.input {
  padding-left: 34px;
  padding-right: 30px;
}

.clear {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #6B7280;
  font-size: 16px;
  cursor: pointer;
}
.sr-only {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0,0,0,0);
  border: 0;
}
</style>
