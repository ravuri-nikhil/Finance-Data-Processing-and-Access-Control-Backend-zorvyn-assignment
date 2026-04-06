import type { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/jwt";
import { prisma } from "../configs/prisma";
import ApiError from "../utils/ApiError";
import catchAsync from "../utils/catchAsync";

const verifyAuth = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer "))
      throw new ApiError(401, "Unauthorized");

    const token = header.split(" ")[1];
    if (!token) throw new ApiError(401, "Unauthorized");
    const decoded = verifyToken(token);

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });
    if (!user) throw new ApiError(401, "User not found");

    if (user.status !== "ACTIVE") throw new ApiError(403, "User inactive");

    req.user = user;

    next();
  }
);

export { verifyAuth };
