import { Router } from "express";
import { verifyAuth } from "../middlewares/auth.middleware";
import { verifyRole } from "../middlewares/role.middleware";
import { Role } from "../../generated/prisma/enums";
import validate from "../middlewares/validation.middleware";
import {
  createUserSchema,
  getUsersQuerySchema,
  updateUserSchema,
  userIdParamSchema,
} from "../validators/user.validators";
import {
  createUser,
  getUsers,
  updateUser,
} from "../controllers/user.controllers";

const userRouter = Router();

userRouter
  .route("/")
  .post(
    verifyAuth,
    verifyRole(Role.ADMIN),
    validate(createUserSchema),
    createUser
  );

userRouter
  .route("/")
  .get(
    verifyAuth,
    verifyRole(Role.ADMIN),
    validate(getUsersQuerySchema),
    getUsers
  );

userRouter
  .route("/:id")
  .patch(
    verifyAuth,
    verifyRole(Role.ADMIN),
    validate(userIdParamSchema),
    validate(updateUserSchema),
    updateUser
  );

export default userRouter;
