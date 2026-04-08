import type { Request, Response } from "express";
import catchAsync from "../utils/catchAsync";
import ApiResponse from "../utils/ApiResponse";
import {
  getRecentActivityLogic,
  getSummaryLogic,
  getTrendsLogic,
} from "../services/dashboard.services";

export const getSummary = catchAsync(async (req: Request, res: Response) => {
  const query: {
    fromDate?: string;
    toDate?: string;
    trendMonths?: string;
  } = {};

  if (typeof req.query.fromDate === "string")
    query.fromDate = req.query.fromDate;
  if (typeof req.query.toDate === "string") query.toDate = req.query.toDate;
  if (typeof req.query.trendMonths === "string")
    query.trendMonths = req.query.trendMonths;

  const result = await getSummaryLogic(query);

  return res
    .status(200)
    .json(new ApiResponse(200, result, "Dashboard summary fetched"));
});

export const getRecentActivity = catchAsync(
  async (req: Request, res: Response) => {
    const query: {
      fromDate?: string;
      toDate?: string;
    } = {};

    if (typeof req.query.fromDate === "string")
      query.fromDate = req.query.fromDate;
    if (typeof req.query.toDate === "string") query.toDate = req.query.toDate;

    const result = await getRecentActivityLogic(query);

    return res
      .status(200)
      .json(new ApiResponse(200, result, "Recent activity fetched"));
  }
);

export const getTrends = catchAsync(async (req: Request, res: Response) => {
  const query: {
    fromDate?: string;
    toDate?: string;
    trendMonths?: string;
  } = {};

  if (typeof req.query.fromDate === "string")
    query.fromDate = req.query.fromDate;
  if (typeof req.query.toDate === "string") query.toDate = req.query.toDate;
  if (typeof req.query.trendMonths === "string")
    query.trendMonths = req.query.trendMonths;

  const result = await getTrendsLogic(query);

  return res.status(200).json(new ApiResponse(200, result, "Trends fetched"));
});
