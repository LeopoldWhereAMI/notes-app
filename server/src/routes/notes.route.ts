import express from "express";

import {
  createNoteController,
  deleteNoteController,
  getNoteByIdController,
  getNotesController,
  updateNoteController,
} from "../controllers/notes.controller.js";

const router = express.Router();

router.get("/", getNotesController);

router.get("/:id", getNoteByIdController);

router.post("/", createNoteController);

router.patch("/:id", updateNoteController);

router.delete("/:id", deleteNoteController);

export { router };
