import { Router } from "express";
import { login, me } from "../controllers/auth.controllers";
import { verifyAuth } from "../middlewares/auth.middleware";
import validate from "../middlewares/validation.middleware";
import { loginSchema } from "../validators/auth.validators";

const authRouter = Router();

authRouter.route("/login").post(validate(loginSchema), login);
authRouter.route("/me").get(verifyAuth, me);

export default authRouter;
