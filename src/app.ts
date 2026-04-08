import express from "express";
import cors from "cors";
import errorHandler from "./middlewares/error.middleware";
import { prisma } from "./configs/prisma";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);
// middleware to parse request body
app.use(express.json({ limit: "16kb" }));
// middleware to parse data in encoded url
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

//routes import
import authRouter from "./routes/auth.routes";
import recordRouter from "./routes/record.routes";
import userRouter from "./routes/user.routes";
import dashboardRouter from "./routes/dashboard.routes";

//routes declaration
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/records", recordRouter);
app.use("/api/v1/dashboard", dashboardRouter);

app.get("/api/v1/test-db", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

// custom middleware to handle errors
app.use(errorHandler);

export default app;
