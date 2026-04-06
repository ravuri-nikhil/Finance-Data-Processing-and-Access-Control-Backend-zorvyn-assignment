import { prisma } from "../src/configs/prisma";
import bcrypt from "bcrypt";

async function main() {
  // hash passwords
  const password = await bcrypt.hash("password123", 10);

  // create users
  const admin = await prisma.user.upsert({
    where: { email: "admin@zorvyn.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@zorvyn.com",
      passwordHash: password,
      role: "ADMIN",
      status: "ACTIVE",
    },
  });

  const analyst = await prisma.user.upsert({
    where: { email: "analyst@zorvyn.com" },
    update: {},
    create: {
      name: "Analyst User",
      email: "analyst@zorvyn.com",
      passwordHash: password,
      role: "ANALYST",
      status: "ACTIVE",
    },
  });

  const viewer = await prisma.user.upsert({
    where: { email: "viewer@zorvyn.com" },
    update: {},
    create: {
      name: "Viewer User",
      email: "viewer@zorvyn.com",
      passwordHash: password,
      role: "VIEWER",
      status: "ACTIVE",
    },
  });

  // create financial records
  await prisma.financialRecord.createMany({
    data: [
      {
        amount: 50000,
        type: "INCOME",
        category: "Salary",
        date: new Date(),
        notes: "Monthly salary",
        createdById: admin.id,
      },
      {
        amount: 2000,
        type: "EXPENSE",
        category: "Food",
        date: new Date(),
        notes: "Groceries",
        createdById: admin.id,
      },
      {
        amount: 1500,
        type: "EXPENSE",
        category: "Transport",
        date: new Date(),
        notes: "Fuel",
        createdById: admin.id,
      },
    ],
  });

  console.log("Seed data inserted");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
