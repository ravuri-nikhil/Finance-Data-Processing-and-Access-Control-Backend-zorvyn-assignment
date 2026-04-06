import { Router } from "express";
import { verifyAuth } from "../middlewares/auth.middleware";
import validate from "../middlewares/validation.middleware";
import { dashboardQuerySchema } from "../validators/dashboard.validators";
import {
  getRecentActivity,
  getSummary,
  getTrends,
} from "../controllers/dashboard.controllers";

const dashboardRouter = Router();

dashboardRouter
  .route("/summary")
  .get(verifyAuth, validate(dashboardQuerySchema), getSummary);

dashboardRouter
  .route("/recent-activity")
  .get(verifyAuth, validate(dashboardQuerySchema), getRecentActivity);

dashboardRouter
  .route("/trends")
  .get(verifyAuth, validate(dashboardQuerySchema), getTrends);

export default dashboardRouter;
