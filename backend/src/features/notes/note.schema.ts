import {z}  from "zod";
export interface ISNote {
  title: string;
  content?: string;
  tags?: string[];
  endDate?: Date;
  // For Scheduled
  startDate?: Date;
  isCompleted: boolean;
  isRecurring: boolean;
  reccuring: "DAILY" | "WEEKLY" | "MONTHLY" | "ONCE";
  createdBy: string
}

export const createNoteSchema = z.object({
  title: z.string("Note title is required").min(5, "Title cannot be less than 5 characters").max(150, "Title cannot be more than 150 charcters"),
  content: z.string().optional(),
  tags: z.array(z.string()).default([""]),
  isCompleted: z.boolean().default(false),
});

export const updateNoteSchema = createNoteSchema.partial().refine(data => Object.keys(data).length > 0, "At least one field is required");


// DTOs
export type createNoteDTO = z.infer<typeof createNoteSchema>;

export type updateNoteDTO = z.infer<typeof updateNoteSchema>;