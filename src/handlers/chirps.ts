import type { RequestHandler } from "express";
import { BadRequestError, NotFoundError } from "../types.js";
import {
  createChirp,
  findChirpById,
  findChirps,
} from "../db/queries/chirps.js";
import { getBearerToken, validateJWT } from "../auth.js";
import { config } from "../config.js";

const blacklistedWords = ["kerfuffle", "sharbert", "fornax"];

export const handlerCreateChirp: RequestHandler = async (req, res) => {
  const token = getBearerToken(req);
  const userId = validateJWT(token, config.api.secret);
  const body: string | undefined = req.body.body;
  if (!body) {
    throw new BadRequestError("Invalid payload");
  }

  if (body.length > 140) {
    throw new BadRequestError("Chirp is too long. Max length is 140");
  }

  const words = body.split(" ");
  const cleanedBody = words
    .map((word) =>
      blacklistedWords.includes(word.toLowerCase()) ? "****" : word,
    )
    .join(" ");

  const chirp = await createChirp({ body: cleanedBody, userId });
  if (!chirp) {
    throw new Error("Error creating chirp");
  }

  res.status(201).send(chirp);
};

export const handlerFindChirps: RequestHandler = async (_req, res) => {
  const chirps = await findChirps();

  res.send(chirps);
};

export const handlerFindChirp: RequestHandler = async (req, res) => {
  const chirpID = req.params.chirpID;
  if (!chirpID) {
    throw new BadRequestError("Invalid or missing chirp ID");
  }

  const chirp = await findChirpById(chirpID);
  if (!chirp) {
    throw new NotFoundError("Chirp not found");
  }

  res.send(chirp);
};
