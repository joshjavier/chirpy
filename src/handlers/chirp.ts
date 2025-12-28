import type { RequestHandler } from "express";

const blacklistedWords = ["kerfuffle", "sharbert", "fornax"];

export const handlerValidateChirp: RequestHandler = (req, res) => {
  if (!req.body.body) {
    throw new Error("Invalid payload");
  }

  const chirp: string = req.body.body;
  if (chirp.length > 140) {
    throw new Error("Chirp is too long");
  }

  const words = chirp.split(" ");
  const cleanedBody = words
    .map((word) =>
      blacklistedWords.includes(word.toLowerCase()) ? "****" : word,
    )
    .join(" ");

  res.send({ cleanedBody });
};
