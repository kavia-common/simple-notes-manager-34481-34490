import type { Note, NoteCreate } from '~/types/note';

const STORAGE_KEY = 'ocean_notes_v1';

/**
 * A thin storage layer abstracting persistence for notes.
 * Currently implemented with localStorage, can be swapped with API calls later.
 */
class NotesStorage {
  // PUBLIC_INTERFACE
  /** Returns all notes from storage, sorted by updatedAt desc */
  async list(): Promise<Note[]> {
    const notes = this._read();
    return notes.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  // PUBLIC_INTERFACE
  /** Get single note by id */
  async get(id: string): Promise<Note | null> {
    const notes = this._read();
    return notes.find(n => n.id === id) ?? null;
  }

  // PUBLIC_INTERFACE
  /** Create a new note */
  async create(payload: NoteCreate): Promise<Note> {
    const now = new Date().toISOString();
    const note: Note = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title: payload.title.trim(),
      content: payload.content,
      createdAt: now,
      updatedAt: now,
    };
    const notes = this._read();
    notes.push(note);
    this._write(notes);
    return note;
  }

  // PUBLIC_INTERFACE
  /** Update a note by id */
  async update(id: string, payload: Partial<NoteCreate>): Promise<Note | null> {
    const notes = this._read();
    const idx = notes.findIndex(n => n.id === id);
    if (idx === -1) return null;
    const updated: Note = {
      ...notes[idx],
      title: payload.title !== undefined ? payload.title.trim() : notes[idx].title,
      content: payload.content !== undefined ? payload.content : notes[idx].content,
      updatedAt: new Date().toISOString(),
    };
    notes[idx] = updated;
    this._write(notes);
    return updated;
  }

  // PUBLIC_INTERFACE
  /** Delete a note by id */
  async remove(id: string): Promise<boolean> {
    const notes = this._read();
    const next = notes.filter(n => n.id !== id);
    const changed = next.length !== notes.length;
    if (changed) this._write(next);
    return changed;
  }

  private _read(): Note[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Note[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private _write(notes: Note[]) {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // ignore quota errors
    }
  }
}

export const notesStorage = new NotesStorage();
