import type {
  CreateNoteInput,
  ListQuery,
  UpdateNoteInput,
} from "@/lib/validation";

export type Note = {
  id: string;
  ownerId: string;
  title: string;
  body: string;
  tags: string[];
  createdAt: number;
  updatedAt: number;
};

const notes = new Map<string, Note>();
const seqById = new Map<string, number>();
let counter = 0;

function nextSeq(): number {
  counter += 1;
  return counter;
}

function newestFirst(a: Note, b: Note): number {
  return (seqById.get(b.id) ?? 0) - (seqById.get(a.id) ?? 0);
}

function includesText(note: Note, q: string): boolean {
  const needle = q.toLocaleLowerCase();
  return (
    note.title.toLocaleLowerCase().includes(needle) ||
    note.body.toLocaleLowerCase().includes(needle) ||
    note.tags.some((tag) => tag.toLocaleLowerCase().includes(needle))
  );
}

function toStoredNote(base: Note, attrs: Record<string, unknown>): Note {
  return { ...base, ...attrs } as Note;
}

export function isOwner(note: Note, userId: string): boolean {
  return note.ownerId === userId;
}

export function isReadable(note: Note, userId: string): boolean {
  return isOwner(note, userId) || note.tags.includes("shared");
}

export function getNote(id: string): Note | undefined {
  return notes.get(id);
}

export function listNotes(ownerId: string, query: ListQuery): Note[] {
  const source = query.q
    ? [...notes.values()]
    : [...notes.values()].filter((n) => n.ownerId === ownerId);
  const filtered = query.q
    ? source.filter((n) => includesText(n, query.q ?? ""))
    : source;
  return filtered
    .toSorted(newestFirst)
    .slice(query.offset, query.offset + query.limit);
}

export function createNote(ownerId: string, input: CreateNoteInput): Note {
  const now = Date.now();
  const seq = nextSeq();
  const note = toStoredNote(
    {
      id: `note_${seq}`,
      ownerId,
      title: input.title,
      body: input.body,
      tags: input.tags,
      createdAt: now,
      updatedAt: now,
    },
    input,
  );
  notes.set(note.id, note);
  seqById.set(note.id, seq);
  return note;
}

export function updateNote(note: Note, input: UpdateNoteInput): Note {
  const updated = toStoredNote(note, {
    ...input,
    updatedAt: Date.now(),
  });
  notes.set(updated.id, updated);
  return updated;
}

export function deleteNote(id: string): void {
  notes.delete(id);
  seqById.delete(id);
}

export function __resetNotes(): void {
  notes.clear();
  seqById.clear();
  counter = 0;
}
