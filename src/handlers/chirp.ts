import type { RequestHandler } from "express";
import { BadRequestError } from "../types.js";

const blacklistedWords = ["kerfuffle", "sharbert", "fornax"];

export const handlerValidateChirp: RequestHandler = (req, res) => {
  if (!req.body.body) {
    throw new BadRequestError("Invalid payload");
  }

  const chirp: string = req.body.body;
  if (chirp.length > 140) {
    throw new BadRequestError("Chirp is too long. Max length is 140");
  }

  const words = chirp.split(" ");
  const cleanedBody = words
    .map((word) =>
      blacklistedWords.includes(word.toLowerCase()) ? "****" : word,
    )
    .join(" ");

  res.send({ cleanedBody });
};
