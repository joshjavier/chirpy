import type { RequestHandler } from "express";
import { BadRequestError } from "../types.js";
import { createUser } from "../db/queries/users.js";
import { hashPassword } from "../auth.js";
import type { UserResponse } from "../db/schema.js";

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
  };

  res.status(201).send(userResponse);
};
