import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";

export const validate =
  (schema: ZodTypeAny, target: "body" | "query" | "params" = "body") =>
  (request: Request, _response: Response, next: NextFunction) => {
    (request as Request & Record<typeof target, unknown>)[target] = schema.parse(request[target]);
    next();
  };
