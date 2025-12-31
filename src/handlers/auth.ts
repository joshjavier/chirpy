import type { RequestHandler } from "express";
import { BadRequestError, UnauthorizedError } from "../types.js";
import { findUserByEmail } from "../db/queries/users.js";
import { checkPasswordHash, makeJWT, makeRefreshToken } from "../auth.js";
import { config } from "../config.js";
import type { UserResponse } from "../db/schema.js";
import { createRefreshToken } from "../db/queries/refreshTokens.js";

const ACCESS_TOKEN_EXPIRES_IN_SECONDS = 3600; // 1 hour
const REFRESH_TOKEN_EXPIRES_IN_SECONDS = 60 * 86400; // 60 days

type UserWithToken = UserResponse & { token: string; refreshToken: string };

export const handlerLogin: RequestHandler = async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  if (!email || !password) {
    throw new BadRequestError("Invalid payload");
  }

  const user = await findUserByEmail(email);
  if (!user) {
    throw new UnauthorizedError("Incorrect email or password");
  }

  const isCorrectPassword = await checkPasswordHash(
    password,
    user.hashedPassword,
  );
  if (!isCorrectPassword) {
    throw new UnauthorizedError("Incorrect email or password");
  }

  const token = makeJWT(
    user.id,
    ACCESS_TOKEN_EXPIRES_IN_SECONDS,
    config.api.secret,
  );
  const refreshToken = await createRefreshToken(
    makeRefreshToken(),
    REFRESH_TOKEN_EXPIRES_IN_SECONDS,
    user.id,
  );
  if (!refreshToken) {
    throw new Error("Error creating a refresh token");
  }

  const userWithToken: UserWithToken = {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    isChirpyRed: user.isChirpyRed,
    token,
    refreshToken: refreshToken.token,
  };

  res.send(userWithToken);
};
