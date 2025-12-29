import type { RequestHandler } from "express";
import { BadRequestError, UnauthorizedError } from "../types.js";
import { findUserByEmail } from "../db/queries/users.js";
import { checkPasswordHash } from "../auth.js";
import type { UserResponse } from "../db/schema.js";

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

  const userResponse: UserResponse = {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };

  res.send(userResponse);
};
