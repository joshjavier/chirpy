import type { RequestHandler } from "express";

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
