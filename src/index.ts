import "dotenv/config";
import { prisma } from "./configs/prisma";
import app from "./app.js";

prisma
  .$connect()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on port ${process.env.PORT || 8000}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
    process.exit(1);
  });

process.on("SIGINT", async () => {
  console.log("Stopping server, disconnecting prisma...");
  await prisma.$disconnect();
  process.exit(0);
});
