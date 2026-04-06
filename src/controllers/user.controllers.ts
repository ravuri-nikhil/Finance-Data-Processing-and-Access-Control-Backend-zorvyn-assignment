import type { Request, Response } from "express";
import ApiResponse from "../utils/ApiResponse";
import catchAsync from "../utils/catchAsync";
import {
  createUserLogic,
  getUsersLogic,
  updateUserLogic,
} from "../services/user.services";

export const createUser = catchAsync(async (req: Request, res: Response) => {
  const user = await createUserLogic(req.body);

  return res
    .status(201)
    .json(new ApiResponse(201, user, "User created successfully"));
});

export const getUsers = catchAsync(async (req: Request, res: Response) => {
  const result = await getUsersLogic(req.query);

  return res.status(200).json(new ApiResponse(200, result, "Users fetched"));
});

export const updateUser = catchAsync(async (req: Request, res: Response) => {
  const user = await updateUserLogic(
    req.params.id as string,
    req.body,
    req.user!.id
  );

  return res.status(200).json(new ApiResponse(200, user, "User updated"));
});
