import type { RequestHandler } from "express";
import { BadRequestError } from "../types.js";
import { createUser } from "../db/queries/users.js";

export const handlerCreateUser: RequestHandler = async (req, res) => {
  if (!req.body.email) {
    throw new BadRequestError("Invalid payload");
  }

  const email = req.body.email;
  const user = await createUser({ email });

  if (!user) {
    throw new Error("Error creating user");
  }

  res.status(201).send(user);
};
