import type { Request, Response } from "express";
import {
  createNote,
  deleteNote,
  getNoteById,
  getNotes,
  updateNote,
} from "../services/notes.service.js";
import { noteSchema, updateNoteSchema } from "../schemas/note.js";
import z from "zod";
import { parseNoteId } from "../utils/parseNoteId.js";

async function getNotesController(_: Request, res: Response) {
  const notes = await getNotes();
  return res.json(notes);
}

async function getNoteByIdController(
  req: Request<{ id: string }>,
  res: Response,
) {
  const id = parseNoteId(req.params.id);

  if (id === null) {
    return res.status(400).send("Некорректный id");
  }

  const note = await getNoteById(id);

  if (!note) {
    return res.status(404).send("Заметка не найдена");
  }

  return res.json(note);
}

async function createNoteController(req: Request, res: Response) {
  const result = noteSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: z.treeifyError(result.error),
    });
  }

  const note = await createNote(result.data);

  return res.status(201).json(note);
}

async function updateNoteController(
  req: Request<{ id: string }>,
  res: Response,
) {
  const id = parseNoteId(req.params.id);
  const result = updateNoteSchema.safeParse(req.body);

  if (id === null) {
    return res.status(400).send("Некорректный id");
  }

  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: z.treeifyError(result.error),
    });
  }

  const updatedNote = await updateNote(id, result.data);

  return res.status(200).json(updatedNote);
}

async function deleteNoteController(
  req: Request<{ id: string }>,
  res: Response,
) {
  const id = parseNoteId(req.params.id);

  if (id === null) {
    return res.status(400).send("Некорректный id");
  }

  await deleteNote(id);

  return res.status(204).end();
}

export {
  getNotesController,
  getNoteByIdController,
  createNoteController,
  updateNoteController,
  deleteNoteController,
};
