import { randomBytes } from "node:crypto";
import argon2 from "argon2";
import jwt, { type JwtPayload } from "jsonwebtoken";
import type { Request } from "express";
import { UnauthorizedError } from "./types.js";

const TOKEN_ISSUER = "chirpy";

export async function hashPassword(password: string): Promise<string> {
  const hashedPassword = await argon2.hash(password);
  return hashedPassword;
}

export async function checkPasswordHash(
  password: string,
  hash: string,
): Promise<boolean> {
  return argon2.verify(hash, password);
}

type Payload = Pick<JwtPayload, "iss" | "sub" | "iat" | "exp">;

export function makeJWT(
  userID: string,
  expiresIn: number,
  secret: string,
): string {
  const issuedAt = Math.floor(Date.now() / 1000);
  const expiresAt = issuedAt + expiresIn;
  const payload: Payload = {
    iss: TOKEN_ISSUER,
    sub: userID,
    iat: issuedAt,
    exp: expiresAt,
  };
  const token = jwt.sign(payload, secret);
  return token;
}

export function validateJWT(tokenString: string, secret: string): string {
  let decoded: Payload | string;

  try {
    decoded = jwt.verify(tokenString, secret);
  } catch (err) {
    throw new UnauthorizedError("Invalid token");
  }

  if (typeof decoded === "string") {
    throw new UnauthorizedError("Invalid token");
  }

  if (decoded.iss !== TOKEN_ISSUER) {
    throw new UnauthorizedError("Invalid issuer");
  }

  const userID = decoded.sub;
  if (!userID) {
    throw new UnauthorizedError("No user ID in token");
  }

  return userID;
}

export function getBearerToken(req: Request): string {
  const header = req.get("Authorization");
  if (!header) {
    throw new UnauthorizedError("Invalid request");
  }

  const match = header.match(/^Bearer +(.+)$/);
  if (!match) {
    throw new UnauthorizedError("Invalid request");
  }

  const token = match[1];
  if (!token) {
    throw new UnauthorizedError("Missing bearer token");
  }

  return token;
}

export function makeRefreshToken(): string {
  const buf = randomBytes(32);
  return buf.toString("hex");
}

export function getAPIKey(req: Request): string {
  const header = req.get("Authorization");
  if (!header) {
    throw new UnauthorizedError("Invalid request");
  }

  const match = header.match(/^ApiKey +(.+)$/);
  if (!match) {
    throw new UnauthorizedError("Invalid request");
  }

  const apiKey = match[1];
  if (!apiKey) {
    throw new UnauthorizedError("Missing API key");
  }

  return apiKey;
}
