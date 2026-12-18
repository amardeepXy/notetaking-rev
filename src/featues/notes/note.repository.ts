import { Note } from "./note.model.ts";
import { type ISNote } from "./note.schema.ts";

export async function getAllNotes() {
  const allNotes = await Note.find().lean();
  return allNotes;
}

export async function createNote(note: ISNote) {
  const newNote = new Note(note);
  newNote.isNew = true;
  await newNote.save();
  const newDbNote = await Note.findById(newNote._id);
  return newDbNote;
}

export async function findNote(id: string){
  return Note.findById(id).lean();
}

export async function updateNote(id: string, data: Partial<Omit<ISNote, "password">>){
  return await Note.findByIdAndUpdate(id, { $set: data}, {returnDocument: "after", runValidators: true});
}

export async function deleteNote(id: string){
  return await Note.deleteOne({_id: id}, {returnDocument: "after"});
}