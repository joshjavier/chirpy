import type { RequestHandler } from "express";
import { BadRequestError } from "../types.js";
import { createChirp, findChirps } from "../db/queries/chirps.js";

const blacklistedWords = ["kerfuffle", "sharbert", "fornax"];

export const handlerCreateChirp: RequestHandler = async (req, res) => {
  if (!req.body.body || !req.body.userId) {
    throw new BadRequestError("Invalid payload");
  }

  const body: string = req.body.body;
  const userId: string = req.body.userId;
  if (body.length > 140) {
    throw new BadRequestError("Chirp is too long. Max length is 140");
  }

  const words = body.split(" ");
  const cleanedBody = words
    .map((word) =>
      blacklistedWords.includes(word.toLowerCase()) ? "****" : word,
    )
    .join(" ");

  const chirp = await createChirp({ body, userId });
  if (!chirp) {
    throw new Error("Error creating chirp");
  }

  res.status(201).send(chirp);
};

export const handlerFindChirps: RequestHandler = async (req, res) => {
  const chirps = await findChirps();

  res.send(chirps);
};
