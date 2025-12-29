import type { RequestHandler } from "express";
import { config } from "../config.js";
import { ForbiddenError } from "../types.js";
import { deleteAllUsers } from "../db/queries/users.js";

export const handlerHits: RequestHandler = (_req, res) => {
  res.send(`Hits: ${config.api.fileserverHits}`);
};

export const handlerMetrics: RequestHandler = (_req, res) => {
  res.set("Content-Type", "text/html; charset=utf-8");
  res.send(`<!doctype html>
<html>
  <body>
    <h1>Welcome, Chirpy Admin</h1>
    <p>Chirpy has been visited ${config.api.fileserverHits} times!</p>
  </body>
</html>`);
};

export const handlerReset: RequestHandler = async (_req, res) => {
  if (config.api.platform !== "dev") {
    throw new ForbiddenError(
      "This endpoint can only be accessed in a development environment.",
    );
  }

  await deleteAllUsers();

  config.api.fileserverHits = 0;
  res.send(`Hits: ${config.api.fileserverHits}`);
};
