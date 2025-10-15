<template>
  <AppShell>
    <template #sidebar>
      <div class="surface-card meta">
        <div class="row">
          <span class="label-small">Created</span>
          <span class="value">{{ new Date(note?.createdAt || '').toLocaleString() }}</span>
        </div>
        <div class="row">
          <span class="label-small">Updated</span>
          <span class="value">{{ new Date(note?.updatedAt || '').toLocaleString() }}</span>
        </div>
        <div class="actions">
          <button class="btn btn-outline" @click="goBack">Back</button>
          <button class="btn" style="background: var(--color-error)" @click="confirmOpen = true">Delete</button>
        </div>
      </div>
    </template>

    <div class="container" v-if="ready">
      <h2 class="page-title">Edit Note</h2>
      <NoteEditor v-model="form" @save="save" @cancel="goBack" />
    </div>

    <div v-else class="container">
      <div class="surface-card shimmer" style="height: 260px;"></div>
    </div>

    <ConfirmDialog
      :open="confirmOpen"
      title="Delete note?"
      message="This action cannot be undone."
      @confirm="onDelete"
      @cancel="confirmOpen = false"
    />
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '~/components/AppShell.vue';
import NoteEditor from '~/components/NoteEditor.vue';
import ConfirmDialog from '~/components/ConfirmDialog.vue';
import { useNotes } from '~/composables/useNotes';
import type { Note } from '~/types/note';

const route = useRoute();
const router = useRouter();
const { rawNotes, update, remove, refresh } = useNotes();

const id = route.params.id as string;
const note = computed<Note | undefined>(() => rawNotes.value.find(n => n.id === id));

const ready = ref(false);
const form = ref({ title: '', content: '' });
const confirmOpen = ref(false);

onMounted(async () => {
  await refresh();
  if (note.value) {
    form.value.title = note.value.title;
    form.value.content = note.value.content;
  }
  ready.value = true;
});

async function save() {
  if (!form.value.title.trim()) return;
  await update(id, { title: form.value.title, content: form.value.content });
  // no navigation needed
}

function goBack() {
  router.push('/');
}

async function onDelete() {
  confirmOpen.value = false;
  const ok = await remove(id);
  if (ok) router.push('/');
}
</script>

<style scoped>
@import '~/assets/css/theme.css';

.container {
  display: grid;
  gap: 12px;
}

.meta {
  padding: 12px;
  border-radius: var(--radius-md);
  display: grid;
  gap: 10px;
}

.row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.label-small {
  color: #6B7280;
  font-size: 12px;
}

.value {
  font-weight: 600;
}

.actions {
  display: flex;
  gap: 8px;
  justify-content: space-between;
  margin-top: 10px;
}
</style>
