import type { RequestHandler } from "express";
import { BadRequestError, UnauthorizedError } from "../types.js";
import { findUserByEmail } from "../db/queries/users.js";
import { checkPasswordHash, makeJWT } from "../auth.js";
import { config } from "../config.js";
import type { UserResponse } from "../db/schema.js";

type UserWithToken = UserResponse & { token: string };

export const handlerLogin: RequestHandler = async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  const expiresInSeconds = Math.min(req.body.expiresInSeconds ?? 3600, 3600);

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

  const token = makeJWT(user.id, expiresInSeconds, config.api.secret);

  const userWithToken: UserWithToken = {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    token,
  };

  res.send(userWithToken);
};
