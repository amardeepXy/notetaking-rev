import e,  {type  NextFunction,type  Request,type Response } from "express";
import { noteApp } from "./featues/notes/note.route.ts";

export const app = e();

app.use(e.json());
app.use(e.urlencoded());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Server is good and fine"
  })
})

app.use("/notes", noteApp)

app.use((req, res )=>{
  res.status(404).json({
    status: "bad",
    message: "Route not found"
  })
})

app.use((err: unknown, _: Request, res: Response, next:NextFunction) => {
  console.log("Wrong", err);
  res.status(500).json({
    status: "bad",
    message: "Something went wrong"
  })
})

