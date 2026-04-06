import { prisma } from "../configs/prisma";
import { comparePassword } from "../utils/password";
import { generateToken } from "../utils/jwt";
import ApiError from "../utils/ApiError";

const loginLogic = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  if (user.status !== "ACTIVE") {
    throw new ApiError(403, "User is inactive");
  }

  const isMatch = await comparePassword(password, user.passwordHash);

  if (!isMatch) {
    throw new ApiError(401, "Invalid credentials");
  }

  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: {
      lastLoginAt: new Date(),
    },
  });

  const token = generateToken(user.id);

  return {
    token,
    user: {
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
    },
  };
};

export { loginLogic };
