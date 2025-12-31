import type { RequestHandler } from "express";
import { BadRequestError, NotFoundError, UnauthorizedError } from "../types.js";
import { upgradeUser } from "../db/queries/users.js";
import { getAPIKey } from "../auth.js";
import { config } from "../config.js";

export const handlerPolkaWebhooks: RequestHandler = async (req, res) => {
  const apiKey = getAPIKey(req);
  if (apiKey !== config.api.polkaKey) {
    throw new UnauthorizedError("Invalid API key");
  }

  const event: string | undefined = req.body.event;
  const userId: string | undefined = req.body.data?.userId;

  if (event !== "user.upgraded") {
    res.sendStatus(204);
    return;
  }

  if (!userId) {
    throw new BadRequestError("User ID required");
  }

  const upgradedUser = await upgradeUser(userId);
  if (!upgradedUser) {
    throw new NotFoundError("User not found");
  }

  res.sendStatus(204);
};
