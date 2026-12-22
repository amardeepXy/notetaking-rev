import "dotenv/config";
import { app } from "./server.ts";
import { connectMongo } from "./db/init.ts";

await connectMongo();
console.log("Mongodb connected");

app.listen(3000, () => {
  console.log("Server is listening on port http://127.0.0.1:3000");
})
