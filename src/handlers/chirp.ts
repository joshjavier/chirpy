import type { RequestHandler } from "express";

const blacklistedWords = ["kerfuffle", "sharbert", "fornax"];

export const handlerValidateChirp: RequestHandler = (req, res) => {
  try {
    if (!req.body.body) {
      throw new Error("Invalid payload shape");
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
  } catch (err) {
    res.status(400).send({
      error: err instanceof Error ? err.message : "Something went wrong",
    });
  }
};
