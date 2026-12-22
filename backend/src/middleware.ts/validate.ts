import type { NextFunction, Response, Request } from "express";
import z, { type ZodType } from "zod";

/**
 * Validate schema against req.body
 * @param {ZodType} schema Schema to validate
 * **/

export function validate(schema: ZodType) {
  return (req: Request, _: Response, next: NextFunction) => {
    const result = z.safeParse(schema, req.body);
    if (!result.success) {
      return next(result.error);
    }
    req.body = result.data;
    return next();
  };
}

