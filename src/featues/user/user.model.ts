import { model, Schema, type Document } from "mongoose";
import bcrypt from "bcrypt";

interface IUserModel extends Document {
  username: string;
  displayName: string;
  // profilePictureUrl: Url;
  email: string;
  password: string;
  refreshToken: string;
}

const userSchema = new Schema<IUserModel>({
  username: {
    type: String,
    lowercase: true,
    trim: true,
    unique: true,
    minlength: 3,
    required: true,
  },
  displayName: {
    type: String,
    length: 10
  },
  email: Schema.Types.String,
  password: Schema.Types.String,
}, { timestamps: true });


userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});;

userSchema.methods.comparePassword = async function (password: string) {
  return await bcrypt.compare(password, this.password);
}

export const User = model("User", userSchema);
