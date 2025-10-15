<template>
  <NuxtLink class="card surface-card" :to="`/notes/${note.id}`" :aria-label="`Open note ${note.title || 'Untitled'}`">
    <div class="title-row">
      <h3 class="title">{{ note.title || 'Untitled' }}</h3>
      <span class="badge">Updated {{ fromNow(note.updatedAt) }}</span>
    </div>
    <p class="snippet">{{ snippet }}</p>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Note } from '~/types/note';

// PUBLIC_INTERFACE
const props = defineProps<{
  note: Note
}>();

const snippet = computed(() => {
  const text = (props.note.content || '').replace(/\s+/g, ' ').trim();
  return text.length > 140 ? text.slice(0, 140) + '…' : text;
});

function fromNow(iso: string): string {
  const d = new Date(iso).getTime();
  const diff = Date.now() - d;
  const mins = Math.round(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}
</script>

<style scoped>
@import '~/assets/css/theme.css';

.card {
  display: block;
  padding: 14px;
  text-decoration: none;
  color: inherit;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast), border-color var(--transition-fast);
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  border-color: rgba(37,99,235,0.25);
}

.title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.title {
  margin: 0;
  font-size: 1.05rem;
}

.snippet {
  margin: 0;
  color: #4B5563;
  line-height: 1.4;
}
</style>
