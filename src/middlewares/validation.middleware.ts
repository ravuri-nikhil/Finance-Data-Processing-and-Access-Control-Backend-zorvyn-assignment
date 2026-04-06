import type { Request, Response, NextFunction } from "express";
import { ZodType, ZodError } from "zod";
import ApiError from "../utils/ApiError";

const validate = (schema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const zodError: ZodError = result.error;
      const formattedErrors = zodError.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));

      throw new ApiError(422, "Validation failed", formattedErrors);
    }

    next();
  };
};

export default validate;
