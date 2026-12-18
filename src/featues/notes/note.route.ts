import { Router } from "express"
import { createNote, getAllNotes } from "./note.repository.ts"
import { type ISNote } from "./note.schema.ts";
import { controllerUpdateNote, controllerGetNote, controllerDeleteNote } from "./note.controller.ts";
export const noteApp = Router()


noteApp.get("/", async (req, res) => {
  const allNotes = await getAllNotes();
  res.status(200).json({
    satus: "ok",
    message: "Notes fetched succesfully",
    data: allNotes
  })
})

noteApp.post("/", async function (req, res) {
  const noteData = req.body as ISNote;
  const newNote = await createNote(noteData);
  res.status(201).json({
    satus: "ok",
    message: "Note created succesfully",
    data: newNote
  });
})

noteApp.get("/:id", controllerGetNote);
noteApp.patch("/:id", controllerUpdateNote);
noteApp.delete("/:id", controllerDeleteNote);