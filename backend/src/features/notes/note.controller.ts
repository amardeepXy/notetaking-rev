import type { Request, Response } from "express";
import { deleteNote, findNote, updateNote } from "./note.repository.ts";
import type { ISNote } from "./note.schema.ts";

export async function controllerGetNote(req: Request, res: Response){
    const {id}  = req.params as {id: string};

    if(!id?.trim()){
        return res.status(400).json({
            status: "bad",
            message: "Note id is required"
        })
    }

    const foundNote = await findNote(id);

    if(!foundNote) return res.status(404).json({status: "bad", message: "Note not found"});

    return res.status(200).json({
        status: "ok",
        message: "Note found",
        data: foundNote
    });

}

export async function controllerUpdateNote(req: Request, res: Response){
    const {id} = req.params as {id: string};
    const noteUpdates = req.body as Partial<ISNote> | null
    if(!id?.trim()?.length) return res.status(400).json({status: "bad", message: "Note ID is required"});

    
    if(!noteUpdates){
        return res.status(400).json({
            status: "bad",
            message: "Invalid note updates data"
        })
    }

    if(Object.keys(noteUpdates).length == 0){
        return res.status(400).json({
            status: "bad",
            message: "At least one field is required to update"
        });
    }

    const updatedNote = await updateNote(id, noteUpdates);
    if(!updatedNote) return res.status(404).json({
            status: "bad",
            message: "Note not found"
        })

    return res.status(201).json({
        status: "ok",
        message: "Note updated successfully",
        data: updatedNote
    })
}

export async function controllerDeleteNote(req: Request, res: Response){
    const {id} = req.params as {id: string | undefined}

    if(!id) return res.status(400).json({
        status: "bad",
        message: "Note ID Parameter is required"
    })

    const deletedNote = await deleteNote(id);
    
    if(!deletedNote) return res.status(404).json({
        status: "bad",
        message: "Note not found"
    })

    return res.status(201).json({
        status: "ok",
        message: "Note deleted successfully",
        data: deletedNote
    });
}