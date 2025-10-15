# Ocean Notes - Frontend

A Nuxt 3 frontend implementing a simple notes app with localStorage persistence and an abstraction layer ready to be swapped with an API (notes_database).

## Structure

- assets/css/theme.css — Ocean Professional theme variables and base UI styles.
- components/
  - AppShell.vue — Responsive layout with gradient header and collapsible sidebar.
  - SearchBar.vue — Search input for title/content filter.
  - NoteCard.vue — List item card.
  - NoteEditor.vue — Create/Edit form.
  - ConfirmDialog.vue — Accessible confirmation modal.
- composables/useNotes.ts — In-memory state, filtering, CRUD calls via storage service.
- services/notesStorage.ts — Storage abstraction (currently localStorage).
- pages/
  - index.vue — Notes list, search, empty state, shimmer.
  - notes/new.vue — Create note page.
  - notes/[id].vue — View/Edit/Delete note.

## Styling

Ocean Professional palette:
- Primary #2563EB, Secondary/Success #F59E0B, Error #EF4444
- Text #111827, Background #f9fafb, Surface #ffffff
- Rounded corners, subtle shadows, gradient header.

## Extending to API

Replace methods inside `services/notesStorage.ts` to call HTTP endpoints, keeping the same public interface:
- list(): Promise<Note[]>
- get(id): Promise<Note | null>
- create(payload)
- update(id, payload)
- remove(id)

No environment variables required in this step.
