export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

export interface NoteCreate {
  title: string;
  content: string;
}

export interface NotesQuery {
  search?: string;
}
