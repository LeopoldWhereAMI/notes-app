import type z from 'zod';

import { prisma } from '../lib/prisma.js';
import type { noteSchema, updateNoteSchema } from '../schemas/note.js';

type CreateNoteInput = z.infer<typeof noteSchema>;
type UpdateNoteInput = z.infer<typeof updateNoteSchema>;

function getNotes() {
  return prisma.note.findMany();
}

function getNoteById(id: number) {
  return prisma.note.findUnique({
    where: { id },
  });
}

function createNote(data: CreateNoteInput) {
  return prisma.note.create({ data });
}

function updateNote(id: number, data: UpdateNoteInput) {
  const updateData: { title?: string; content?: string } = {};

  if (data.title !== undefined) {
    updateData.title = data.title;
  }

  if (data.content !== undefined) {
    updateData.content = data.content;
  }

  return prisma.note.update({
    where: { id },
    data: updateData,
  });
}

function deleteNote(id: number) {
  return prisma.note.delete({ where: { id } });
}
export { createNote, deleteNote, getNoteById, getNotes, updateNote };
