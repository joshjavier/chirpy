import type { ErrorRequestHandler, RequestHandler } from "express";
import { config } from "./config.js";
import {
  BadRequestError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
} from "./types.js";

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
  config.api.fileserverHits++;
  next();
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let status = 500;
  let errorMessage = "Something went wrong on our end";

  if (err instanceof BadRequestError) {
    status = 400;
    errorMessage = err.message;
  }
  if (err instanceof UnauthorizedError) {
    status = 401;
    errorMessage = err.message;
  }
  if (err instanceof ForbiddenError) {
    status = 403;
    errorMessage = err.message;
  }
  if (err instanceof NotFoundError) {
    status = 404;
    errorMessage = err.message;
  }

  if (status >= 500) {
    console.log(err);
  }

  res.status(status).send({ error: errorMessage });
};
