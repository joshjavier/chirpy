import type { RequestHandler } from "express";
import { config } from "../config.js";

export const handlerHits: RequestHandler = (_req, res) => {
  res.send(`Hits: ${config.fileserverHits}`);
};

export const handlerReset: RequestHandler = (req, res) => {
  config.fileserverHits = 0;
  res.send(`Hits: ${config.fileserverHits}`);
};
