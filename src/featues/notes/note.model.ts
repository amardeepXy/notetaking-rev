import { model, ObjectId, Schema, type Document } from "mongoose";

interface INoteModel extends Document {
  title: string;
  content: string;
  tags: string[];
  endDate: Date;
  // For Scheduled
  startDate: Date;
  isCompleted: boolean;
  isRecurring: boolean;
  reccuring: "DAILY" | "WEEKLY" | "MONTHLY" | "ONCE";
  createdBy: ObjectId
}

const noteSchema = new Schema<INoteModel>({
  title: {
    type: String,
    required: true,
    minlength: 5,
    trim: true,
  },
  content: {
    type: String,
    trim: true,
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
    // required: true
  },
  tags: {
    type: [String]
  },
  endDate: {
    type: Date,
    min: Date.now(),
  },
  startDate: {
    type: Date,
    default: Date.now(),
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  isRecurring: {
    type: Boolean,
    default: false,
    required: true
  },
  reccuring: {
    type: String,
    required: true,
    enum: ["DAILY", "WEEKLY", "MONTHLY", "ONCE"],
    default: "ONCE"
  }
}, { timestamps: true })

export const Note = model<INoteModel>("Note", noteSchema);

