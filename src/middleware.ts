import type { ErrorRequestHandler, RequestHandler } from "express";
import { config } from "./config.js";

export const middlewareLogResponses: RequestHandler = (req, res, next) => {
  res.on("finish", () => {
    if (res.statusCode < 200 || res.statusCode > 299) {
      console.log(
        `[NON-OK] ${req.method} ${req.url} - Status: ${res.statusCode}`,
      );
    }
  });
  next();
};

export const middlewareMetricsInc: RequestHandler = (_req, _res, next) => {
  config.fileserverHits++;
  next();
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }
  console.log(err);
  res.status(500).send({ error: "Something went wrong on our end" });
};
