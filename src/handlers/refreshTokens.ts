import type { RequestHandler } from "express";
import { getBearerToken, makeJWT } from "../auth.js";
import {
  getUserFromRefreshToken,
  revokeRefreshToken,
} from "../db/queries/refreshTokens.js";
import { NotFoundError } from "../types.js";
import { config } from "../config.js";

export const handlerRefreshToken: RequestHandler = async (req, res) => {
  const refreshToken = getBearerToken(req);
  const user = await getUserFromRefreshToken(refreshToken);
  if (!user) {
    throw new NotFoundError("User not found");
  }

  const accessToken = makeJWT(user.id, 3600, config.api.secret);
  res.send({ token: accessToken });
};

export const handlerRevokeToken: RequestHandler = async (req, res) => {
  const refreshToken = getBearerToken(req);
  await revokeRefreshToken(refreshToken);
  res.sendStatus(204);
};
