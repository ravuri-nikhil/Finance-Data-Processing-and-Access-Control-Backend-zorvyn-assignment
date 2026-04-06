import type { Request, Response, NextFunction } from "express";
import { Role } from "../../generated/prisma/enums";
import ApiError from "../utils/ApiError";

const verifyRole =
  (...allowedRoles: Role[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      throw new ApiError(401, "Unauthorized");
    }

    if (!allowedRoles.includes(user.role)) {
      throw new ApiError(403, "Forbidden: insufficient permissions");
    }

    next();
  };

export { verifyRole };
