import mongoose from "mongoose";
import { appConfig } from "../config.ts";

export async function connectMongo() {
  try {
    if(!appConfig.mongoUri || !appConfig.mongoUri.trim().length) throw new Error("[ERROR] MONGO_URI is not set in environment");
    return await mongoose.connect(appConfig.mongoUri)

  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}
