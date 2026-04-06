import { verifyAuth } from "../middlewares/auth.middleware";
import { verifyRole } from "../middlewares/role.middleware";
import { Role } from "../../generated/prisma/enums";
import { Router } from "express";
import validate from "../middlewares/validation.middleware";
import {
  createRecordSchema,
  recordIdParamSchema,
  recordQuerySchema,
  updateRecordSchema,
} from "../validators/record.validators";
import {
  createRecord,
  deleteRecord,
  getRecordById,
  getRecords,
  updateRecord,
} from "../controllers/record.controllers";

const recordRouter = Router();

recordRouter
  .route("/")
  .post(
    verifyAuth,
    verifyRole(Role.ADMIN),
    validate(createRecordSchema),
    createRecord
  );

recordRouter
  .route("/")
  .get(
    verifyAuth,
    verifyRole(Role.ANALYST, Role.ADMIN),
    validate(recordQuerySchema),
    getRecords
  );

recordRouter
  .route("/:id")
  .get(
    verifyAuth,
    verifyRole(Role.ANALYST, Role.ADMIN),
    validate(recordIdParamSchema),
    getRecordById
  );

recordRouter
  .route("/:id")
  .patch(
    verifyAuth,
    verifyRole(Role.ADMIN),
    validate(recordIdParamSchema),
    validate(updateRecordSchema),
    updateRecord
  );

recordRouter
  .route("/:id")
  .delete(
    verifyAuth,
    verifyRole(Role.ADMIN),
    validate(recordIdParamSchema),
    deleteRecord
  );

export default recordRouter;
