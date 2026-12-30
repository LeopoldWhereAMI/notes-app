import * as z from "zod";

const noteSchema = z.object({
  title: z.string().trim().min(1).max(200),
  content: z.string().trim().max(10_000).default(""),
});

const updateNoteSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    content: z.string().trim().max(10_000).optional(),
  })
  .refine((data) => data.title !== undefined || data.content !== undefined, {
    message: "Передай хотя бы одно поле",
  });

export { noteSchema, updateNoteSchema };
