import { requireSession } from "@/lib/auth";
import { badRequest, isResponse } from "@/lib/errors";
import { createNote, listNotes } from "@/lib/notes";
import { createNoteSchema, listQuerySchema } from "@/lib/validation";

export function GET(req: Request): Response {
  try {
    const session = requireSession(req);
    const { searchParams } = new URL(req.url);
    const parsed = listQuerySchema.safeParse({
      limit: searchParams.get("limit") ?? undefined,
      offset: searchParams.get("offset") ?? undefined,
      q: searchParams.get("q") ?? undefined,
    });
    if (!parsed.success) {
      return badRequest(parsed.error.issues[0]?.message ?? "Invalid query");
    }

    return Response.json({
      items: listNotes(session.user.id, parsed.data),
    });
  } catch (e) {
    if (isResponse(e)) return e;
    throw e;
  }
}

export async function POST(req: Request): Promise<Response> {
  try {
    const session = requireSession(req);
    const body = await req.json().catch(() => null);
    const parsed = createNoteSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.issues[0]?.message ?? "Invalid body");
    }

    const note = createNote(session.user.id, parsed.data);
    return Response.json({ note }, { status: 201 });
  } catch (e) {
    if (isResponse(e)) return e;
    throw e;
  }
}
