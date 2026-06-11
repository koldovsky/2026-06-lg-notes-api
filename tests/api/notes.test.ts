import { afterEach, describe, expect, it } from "vitest";
import {
  GET as listNotesRoute,
  POST as createNoteRoute,
} from "@/app/api/notes/route";
import {
  DELETE as deleteNoteRoute,
  GET as getNoteRoute,
  PATCH as updateNoteRoute,
} from "@/app/api/notes/[id]/route";
import { __resetNotes } from "@/lib/notes";

afterEach(() => {
  __resetNotes();
});

function req(
  url: string,
  init?: RequestInit & { userId?: string },
): Request {
  const headers = new Headers(init?.headers);
  if (init?.userId) {
    headers.set("authorization", `Bearer demo:${init.userId}`);
  }
  return new Request(url, { ...init, headers });
}

async function createNote(userId: string, title = "T"): Promise<{ id: string }> {
  const res = await createNoteRoute(
    req("http://localhost/api/notes", {
      method: "POST",
      userId,
      body: JSON.stringify({ title, body: "B", tags: [] }),
    }),
  );
  const data = (await res.json()) as { note: { id: string } };
  return data.note;
}

describe("POST /api/notes", () => {
  it("401 without a session", async () => {
    const res = await createNoteRoute(
      req("http://localhost/api/notes", {
        method: "POST",
        body: JSON.stringify({ title: "T", body: "B", tags: [] }),
      }),
    );
    expect(res.status).toBe(401);
  });

  it("400 on invalid body", async () => {
    const res = await createNoteRoute(
      req("http://localhost/api/notes", {
        method: "POST",
        userId: "user_a",
        body: JSON.stringify({ title: "" }),
      }),
    );
    expect(res.status).toBe(400);
  });

  it("201 with valid body", async () => {
    const res = await createNoteRoute(
      req("http://localhost/api/notes", {
        method: "POST",
        userId: "user_a",
        body: JSON.stringify({
          title: "Release notes",
          body: "B",
          tags: ["release"],
        }),
      }),
    );
    expect(res.status).toBe(201);
    const data = (await res.json()) as { note: { ownerId: string } };
    expect(data.note.ownerId).toBe("user_a");
  });
});

describe("GET /api/notes/[id]", () => {
  it("200 for the owner", async () => {
    const note = await createNote("user_a");

    const res = await getNoteRoute(
      req(`http://localhost/api/notes/${note.id}`, { userId: "user_a" }),
      { params: Promise.resolve({ id: note.id }) },
    );
    expect(res.status).toBe(200);
  });

  it("403 for a private note owned by another user", async () => {
    const note = await createNote("user_a");

    const res = await getNoteRoute(
      req(`http://localhost/api/notes/${note.id}`, { userId: "user_b" }),
      { params: Promise.resolve({ id: note.id }) },
    );
    expect(res.status).toBe(403);
  });
});

describe("PATCH /api/notes/[id]", () => {
  it("updates note content", async () => {
    const note = await createNote("user_a");

    const res = await updateNoteRoute(
      req(`http://localhost/api/notes/${note.id}`, {
        method: "PATCH",
        userId: "user_a",
        body: JSON.stringify({ title: "Updated" }),
      }),
      { params: Promise.resolve({ id: note.id }) },
    );
    expect(res.status).toBe(200);
    const data = (await res.json()) as { note: { title: string } };
    expect(data.note.title).toBe("Updated");
  });
});

describe("DELETE /api/notes/[id]", () => {
  it("deletes the owner's note", async () => {
    const note = await createNote("user_a");

    const res = await deleteNoteRoute(
      req(`http://localhost/api/notes/${note.id}`, {
        method: "DELETE",
        userId: "user_a",
      }),
      { params: Promise.resolve({ id: note.id }) },
    );
    expect(res.status).toBe(204);
  });
});

describe("GET /api/notes", () => {
  it("lists only the current user's notes", async () => {
    await createNote("user_a", "A");
    await createNote("user_b", "B");

    const res = listNotesRoute(
      req("http://localhost/api/notes", { userId: "user_a" }),
    );
    const data = (await res.json()) as { items: unknown[] };
    expect(data.items).toHaveLength(1);
  });

  it("filters by search text", async () => {
    await createNote("user_a", "Release");
    await createNote("user_a", "Draft");

    const res = listNotesRoute(
      req("http://localhost/api/notes?q=release", { userId: "user_a" }),
    );
    const data = (await res.json()) as { items: unknown[] };
    expect(data.items).toHaveLength(1);
  });
});
