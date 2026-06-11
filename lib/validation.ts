import { z } from "zod";

const tagSchema = z
  .string()
  .trim()
  .min(1)
  .max(32)
  .regex(/^[a-z0-9:_-]+$/i, "Use simple tag names");

export const createNoteSchema = z
  .object({
    title: z.string().trim().min(1, "Title is required").max(120),
    body: z.string().trim().min(1, "Body is required").max(5000),
    tags: z.array(tagSchema).max(8).default([]),
  })
  .passthrough();

export const updateNoteSchema = z
  .object({
    title: z.string().trim().min(1).max(120).optional(),
    body: z.string().trim().min(1).max(5000).optional(),
    tags: z.array(tagSchema).max(8).optional(),
  })
  .passthrough()
  .refine(
    (data) =>
      data.title !== undefined ||
      data.body !== undefined ||
      data.tags !== undefined,
    {
      message: "Provide at least one field to update",
    },
  );

export const listQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
  q: z.string().trim().min(1).max(120).optional(),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>;
export type ListQuery = z.infer<typeof listQuerySchema>;
