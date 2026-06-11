import { afterEach, describe, expect, it } from "vitest";
import {
  __resetNotes,
  createNote,
  deleteNote,
  getNote,
  isOwner,
  isReadable,
  listNotes,
  updateNote,
} from "@/lib/notes";

afterEach(() => {
  __resetNotes();
});

describe("notes store", () => {
  it("creates a note owned by the given user", () => {
    const note = createNote("user_a", {
      title: "T",
      body: "B",
      tags: ["work"],
    });
    expect(note.ownerId).toBe("user_a");
    expect(getNote(note.id)?.title).toBe("T");
  });

  it("checks ownership", () => {
    const note = createNote("user_a", { title: "T", body: "B", tags: [] });
    expect(isOwner(note, "user_a")).toBe(true);
    expect(isOwner(note, "user_b")).toBe(false);
  });

  it("marks shared notes as readable", () => {
    const note = createNote("user_a", {
      title: "Shared planning",
      body: "B",
      tags: ["shared"],
    });
    expect(isReadable(note, "user_b")).toBe(true);
  });

  it("lists a user's notes, newest first", () => {
    createNote("user_a", { title: "A1", body: "B", tags: [] });
    createNote("user_b", { title: "B1", body: "B", tags: [] });
    createNote("user_a", { title: "A2", body: "B", tags: [] });

    const aNotes = listNotes("user_a", { limit: 20, offset: 0 });
    expect(aNotes).toHaveLength(2);
    expect(aNotes.every((n) => n.ownerId === "user_a")).toBe(true);
    expect(aNotes[0].title).toBe("A2");
  });

  it("supports paging", () => {
    for (let i = 0; i < 5; i += 1) {
      createNote("user_a", { title: `N${i}`, body: "B", tags: [] });
    }
    expect(listNotes("user_a", { limit: 2, offset: 0 })).toHaveLength(2);
    expect(listNotes("user_a", { limit: 2, offset: 4 })).toHaveLength(1);
  });

  it("filters notes by text", () => {
    createNote("user_a", { title: "Release notes", body: "B", tags: [] });
    createNote("user_a", { title: "Draft", body: "B", tags: [] });
    const found = listNotes("user_a", { limit: 20, offset: 0, q: "release" });
    expect(found).toHaveLength(1);
  });

  it("updates note content", () => {
    const note = createNote("user_a", { title: "T", body: "B", tags: [] });
    const updated = updateNote(note, { title: "T2" });
    expect(updated.title).toBe("T2");
    expect(updated.body).toBe("B");
  });

  it("deletes a note", () => {
    const note = createNote("user_a", { title: "T", body: "B", tags: [] });
    deleteNote(note.id);
    expect(getNote(note.id)).toBeUndefined();
  });
});
