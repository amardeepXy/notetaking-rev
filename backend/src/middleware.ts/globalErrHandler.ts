import type { NextFunction, Request, Response } from "express";
import { MongooseError } from "mongoose";
import { ZodError } from "zod";

export function errorHanlder(
  err: unknown,
  _: Request,
  res: Response,
  __: NextFunction,
) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      status: "bad",
      message: "Validation Failed",
      errors: err.issues.map((issue) => ({
        field: issue.path[0],
        message: issue.message,
        code: issue.code,
      })),
    });
  }

  if (err instanceof MongooseError) {
    console.log("Mongoose Error: ");
    return res.status(500).json({
      status: "bad",
      message: err.message,
    });
  }

  console.log("Application Error");

  console.error(err);

  return res.status(500).json({
    status: "bad",
    messgae: "Something went wrong",
  });
}

