import { Role, UserStatus } from "../../generated/prisma/enums";
import { prisma } from "../configs/prisma";
import ApiError from "../utils/ApiError";
import { hashPassword } from "../utils/password";

export const createUserLogic = async (data: {
  name: string;
  email: string;
  password: string;
  role: Role;
  status?: UserStatus;
}) => {
  const existing = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existing) {
    throw new ApiError(409, "Email already exists");
  }

  const passwordHash = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash,
      role: data.role,
      status: data.status || "ACTIVE",
    },
  });
  const { passwordHash: _password, ...safeUser } = user;

  return safeUser;
};

export const getUsersLogic = async (query: any) => {
  const { page = "1", limit = "10", role, status, search } = query;

  const pageNum = Number(page);
  const limitNum = Number(limit);
  const skip = (pageNum - 1) * limitNum;

  const where: any = {};

  if (role) where.role = role;
  if (status) where.status = status;

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
    ];
  }

  const [usersWithPassword, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: limitNum,
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.count({ where }),
  ]);

  const users = usersWithPassword.map(({ passwordHash, ...user }) => user);

  const totalPages = Math.ceil(total / limitNum);

  return {
    users,
    total,
    page: pageNum,
    limit: limitNum,
    totalPages,
  };
};

export const updateUserLogic = async (
  userId: string,
  data: {
    name?: string;
    role?: Role;
    status?: UserStatus;
  },
  currentUserId: string
) => {
  if (userId === currentUserId) {
    if (data.status === UserStatus.INACTIVE) {
      throw new ApiError(400, "You cannot deactivate yourself");
    }

    if (data.role !== undefined) {
      throw new ApiError(400, "You cannot change your role yourself");
    }
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const updated = await prisma.user.update({
    where: { id: userId },
    data,
  });

  const { passwordHash, ...safeUser } = updated;

  return safeUser;
};
