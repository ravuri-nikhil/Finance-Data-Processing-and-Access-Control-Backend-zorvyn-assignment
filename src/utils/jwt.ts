import jwt, { type SignOptions } from "jsonwebtoken";

interface JwtPayload {
  userId: string;
}

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
if (!ACCESS_TOKEN_SECRET) {
  throw new Error("ACCESS_TOKEN_SECRET is not defined");
}

const ACCESS_TOKEN_EXPIRY: SignOptions["expiresIn"] =
  (process.env.ACCESS_TOKEN_EXPIRY as SignOptions["expiresIn"]) || "1d";

const generateToken = (userId: string): string => {
  return jwt.sign(
    {
      userId,
    },
    ACCESS_TOKEN_SECRET,
    {
      expiresIn: ACCESS_TOKEN_EXPIRY,
    }
  );
};

const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, ACCESS_TOKEN_SECRET) as JwtPayload;
};

export { generateToken, verifyToken };
