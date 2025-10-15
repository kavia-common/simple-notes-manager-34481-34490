<template>
  <form class="editor surface-card" @submit.prevent="onSave">
    <div class="field">
      <label class="label" for="title">Title</label>
      <input id="title" class="input" v-model="local.title" placeholder="Enter note title" required aria-required="true" />
    </div>

    <div class="field">
      <label class="label" for="content">Content</label>
      <textarea id="content" class="textarea" v-model="local.content" rows="12" placeholder="Write your note..."></textarea>
    </div>

    <div class="actions">
      <button type="button" class="btn btn-outline" @click="$emit('cancel')">Cancel</button>
      <button type="submit" class="btn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 13l4 4L19 7" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Save
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';

// PUBLIC_INTERFACE
const props = defineProps<{
  modelValue: { title: string; content: string }
}>();
const emit = defineEmits<{
  (e: 'update:modelValue', value: { title: string; content: string }): void;
  (e: 'save'): void;
  (e: 'cancel'): void;
}>();

const local = reactive({ title: props.modelValue.title, content: props.modelValue.content });

watch(() => props.modelValue, (v) => {
  local.title = v.title;
  local.content = v.content;
});

watch(local, (v) => emit('update:modelValue', { title: v.title, content: v.content }), { deep: true });

function onSave() {
  emit('save');
}
</script>

<style scoped>
@import '~/assets/css/theme.css';

.editor {
  padding: 14px;
  border-radius: var(--radius-md);
}

.field + .field {
  margin-top: 12px;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 14px;
}
</style>
