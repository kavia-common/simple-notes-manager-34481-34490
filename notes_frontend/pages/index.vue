<template>
  <AppShell>
    <template #sidebar>
      <SearchBar v-model="search" />
      <div class="sidebar-actions">
        <NuxtLink to="/notes/new" class="btn" style="width:100%">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="white" stroke-width="2" stroke-linecap="round"/>
          </svg>
          New Note
        </NuxtLink>
      </div>
    </template>

    <div class="list-container">
      <h2 class="page-title">Your Notes</h2>

      <div v-if="loading" class="grid list">
        <div v-for="i in 6" :key="i" class="surface-card shimmer" style="height: 120px;"></div>
      </div>

      <div v-else-if="!notes.length" class="empty-state surface-card" style="padding: 28px;">
        <p>No notes yet. Create your first note to get started.</p>
        <NuxtLink to="/notes/new" class="btn" style="margin-top:12px;">Create Note</NuxtLink>
      </div>

      <div v-else class="list">
        <NoteCard v-for="n in notes" :key="n.id" :note="n" />
      </div>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '~/components/AppShell.vue';
import SearchBar from '~/components/SearchBar.vue';
import NoteCard from '~/components/NoteCard.vue';
import { useNotes } from '~/composables/useNotes';

const { notes, loading, search, setSearch, refresh } = useNotes();

if (process.client) {
  const url = new URL(window.location.href);
  const q = url.searchParams.get('q') || '';
  if (q) setSearch(q);
}

onMounted(() => {
  refresh();
});
</script>

<style scoped>
@import '~/assets/css/theme.css';

.page-title {
  margin: 0 0 10px 0;
}

.sidebar-actions {
  margin-top: 10px;
}

.list-container {
  display: grid;
  gap: 12px;
}
</style>
