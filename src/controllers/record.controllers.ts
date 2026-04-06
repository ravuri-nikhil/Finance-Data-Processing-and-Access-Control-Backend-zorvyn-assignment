import type { Request, Response } from "express";
import ApiResponse from "../utils/ApiResponse";
import catchAsync from "../utils/catchAsync";
import {
  createRecordLogic,
  deleteRecordLogic,
  getRecordByIdLogic,
  getRecordsLogic,
  updateRecordLogic,
} from "../services/record.services";

export const createRecord = catchAsync(async (req: Request, res: Response) => {
  const record = await createRecordLogic(req.body, req.user!.id);

  return res.status(201).json(new ApiResponse(201, record, "Record created"));
});

export const getRecords = catchAsync(async (req: Request, res: Response) => {
  const result = await getRecordsLogic(req.query);

  return res.status(200).json(new ApiResponse(200, result, "Records fetched"));
});

export const getRecordById = catchAsync(async (req: Request, res: Response) => {
  const record = await getRecordByIdLogic(req.params.id as string);

  return res.status(200).json(new ApiResponse(200, record, "Record fetched"));
});

export const updateRecord = catchAsync(async (req: Request, res: Response) => {
  const record = await updateRecordLogic(
    req.params.id as string,
    req.body,
    req.user!.id
  );

  return res.status(200).json(new ApiResponse(200, record, "Record updated"));
});

export const deleteRecord = catchAsync(async (req: Request, res: Response) => {
  const result = await deleteRecordLogic(req.params.id as string);

  return res.status(200).json(new ApiResponse(200, result, "Record deleted"));
});
