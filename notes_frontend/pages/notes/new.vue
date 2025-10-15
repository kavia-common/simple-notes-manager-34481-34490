<template>
  <AppShell>
    <template #sidebar>
      <div class="surface-card info">
        <div class="badge">Tip</div>
        <p>Create a new note. Title is required.</p>
      </div>
    </template>

    <div class="container">
      <h2 class="page-title">New Note</h2>
      <NoteEditor v-model="form" @save="save" @cancel="cancel" />
    </div>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '~/components/AppShell.vue';
import NoteEditor from '~/components/NoteEditor.vue';
import { useNotes } from '~/composables/useNotes';

const router = useRouter();
const { create } = useNotes();

const form = ref({ title: '', content: '' });

async function save() {
  if (!form.value.title.trim()) return;
  const n = await create({ title: form.value.title, content: form.value.content });
  router.push(`/notes/${n.id}`);
}

function cancel() {
  router.push('/');
}
</script>

<style scoped>
@import '~/assets/css/theme.css';

.container {
  display: grid;
  gap: 12px;
}

.info {
  padding: 12px;
  border-radius: var(--radius-md);
}
</style>
