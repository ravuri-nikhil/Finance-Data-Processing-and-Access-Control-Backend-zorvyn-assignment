import type { Request, Response } from "express";
import { loginLogic } from "../services/auth.services";
import catchAsync from "../utils/catchAsync";
import ApiResponse from "../utils/ApiResponse";

const login = catchAsync(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const result = await loginLogic(email, password);

  return res.status(200).json(new ApiResponse(200, result, "Login successful"));
});

const me = catchAsync(async (req: Request, res: Response) => {
  const { passwordHash, ...safeUser } = req.user!;
  res.status(200).json(new ApiResponse(200, safeUser, "User fetched"));
});

export { login, me };
