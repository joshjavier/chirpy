import type { RequestHandler } from "express";
import { BadRequestError } from "../types.js";
import { createUser, updateUser } from "../db/queries/users.js";
import { getBearerToken, hashPassword, validateJWT } from "../auth.js";
import type { UserResponse } from "../db/schema.js";
import { config } from "../config.js";

export const handlerCreateUser: RequestHandler = async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  if (!email || !password) {
    throw new BadRequestError("Invalid payload");
  }

  const hashedPassword = await hashPassword(password);
  const user = await createUser({ email, hashedPassword });

  if (!user) {
    throw new Error("Error creating user");
  }

  const userResponse: UserResponse = {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    isChirpyRed: user.isChirpyRed,
  };

  res.status(201).send(userResponse);
};

export const handlerUpdateUser: RequestHandler = async (req, res) => {
  const accessToken = getBearerToken(req);
  const userID = validateJWT(accessToken, config.api.secret);
  const email: string | undefined = req.body.email;
  const password: string | undefined = req.body.password;

  if (!email || !password) {
    throw new BadRequestError("Invalid request body");
  }

  const hashedPassword = await hashPassword(password);
  const updatedUser = await updateUser(userID, { email, hashedPassword });

  if (!updatedUser) {
    throw new Error("Error updating user");
  }

  const userResponse: UserResponse = {
    id: updatedUser.id,
    email: updatedUser.email,
    createdAt: updatedUser.createdAt,
    updatedAt: updatedUser.updatedAt,
    isChirpyRed: updatedUser.isChirpyRed,
  };

  res.send(userResponse);
};
