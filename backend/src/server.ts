import e from "express";
import { noteApp } from "./features/notes/note.route.ts";
import { errorHanlder } from "./middleware.ts/globalErrHandler.ts";
import cors from "cors";

export const app = e();

app.use(e.json());
app.use(e.urlencoded());

app.use(cors());

app.get("/health", (_, res) => {
  res.status(200).json({
    status: "ok",
    message: "Server is good and fine",
  });
});

app.use("/notes", noteApp);

app.use((_, res) => {
  res.status(404).json({
    status: "bad",
    message: "Route not found",
  });
});

app.use(errorHanlder);
