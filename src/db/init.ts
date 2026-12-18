import mongoose from "mongoose";
import { appConfig } from "../config.ts";

export async function connectMongo() {
  try {
    return await mongoose.connect(appConfig.mongoUri)

  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}
