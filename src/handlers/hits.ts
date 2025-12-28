import type { RequestHandler } from "express";
import { config } from "../config.js";

export const handlerHits: RequestHandler = (_req, res) => {
  res.send(`Hits: ${config.fileserverHits}`);
};

export const handlerMetrics: RequestHandler = (_req, res) => {
  res.set("Content-Type", "text/html; charset=utf-8");
  res.send(`<!doctype html>
<html>
  <body>
    <h1>Welcome, Chirpy Admin</h1>
    <p>Chirpy has been visited ${config.fileserverHits} times!</p>
  </body>
</html>`);
};

export const handlerReset: RequestHandler = (_req, res) => {
  config.fileserverHits = 0;
  res.send(`Hits: ${config.fileserverHits}`);
};
