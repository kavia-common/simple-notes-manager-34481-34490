import { ref, computed, watch } from 'vue';
import type { Note, NoteCreate } from '~/types/note';
import { notesStorage } from '~/services/notesStorage';

const notes = ref<Note[]>([]);
const loading = ref<boolean>(false);
const search = ref<string>('');
const initialized = ref<boolean>(false);

// PUBLIC_INTERFACE
export function useNotes() {
  if (!initialized.value) {
    init();
  }

  const filtered = computed(() => {
    if (!search.value.trim()) return notes.value;
    const q = search.value.toLowerCase();
    return notes.value.filter(n =>
      n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q),
    );
  });

  // Keep notes sorted by updatedAt descending
  const sorted = computed(() =>
    [...filtered.value].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
  );

  // PUBLIC_INTERFACE
  async function refresh() {
    loading.value = true;
    try {
      notes.value = await notesStorage.list();
    } finally {
      loading.value = false;
    }
  }

  // PUBLIC_INTERFACE
  async function create(payload: NoteCreate) {
    const n = await notesStorage.create(payload);
    notes.value = [n, ...notes.value];
    return n;
  }

  // PUBLIC_INTERFACE
  async function update(id: string, payload: Partial<NoteCreate>) {
    const updated = await notesStorage.update(id, payload);
    if (!updated) return null;
    notes.value = notes.value.map(n => (n.id === id ? updated : n));
    return updated;
  }

  // PUBLIC_INTERFACE
  async function remove(id: string) {
    const ok = await notesStorage.remove(id);
    if (ok) {
      notes.value = notes.value.filter(n => n.id !== id);
    }
    return ok;
  }

  return {
    notes: sorted,
    rawNotes: notes,
    loading,
    search,
    setSearch: (v: string) => (search.value = v),
    refresh,
    create,
    update,
    remove,
  };
}

async function init() {
  initialized.value = true;
  await notesStorage.list().then(list => (notes.value = list));
  // Persist to localStorage via storage layer is automatic; we only update local state here.
}

// Keep search in query string for UX
if (process.client) {
  watch(search, (val) => {
    const url = new URL(window.location.href);
    if (val) url.searchParams.set('q', val);
    else url.searchParams.delete('q');
    window.history.replaceState({}, '', url.toString());
  }, { flush: 'post' });
}
