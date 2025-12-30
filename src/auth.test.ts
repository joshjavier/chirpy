import { describe, it, expect, beforeAll } from "vitest";
import {
  checkPasswordHash,
  hashPassword,
  makeJWT,
  validateJWT,
} from "./auth.js";
import { UnauthorizedError } from "./types.js";

describe("Password Hashing", () => {
  const password1 = "correctPassword123!";
  const password2 = "anotherPassword456!";
  let hash1: string;
  let hash2: string;

  beforeAll(async () => {
    hash1 = await hashPassword(password1);
    hash2 = await hashPassword(password2);
  });

  it("should return true for the correct password", async () => {
    const result = await checkPasswordHash(password1, hash1);
    expect(result).toBe(true);
  });

  it("should return false for an incorrect password", async () => {
    const result = await checkPasswordHash("123456", hash2);
    expect(result).toBe(false);
  });
});

describe("JWT Validation", () => {
  const userID = "56bc6286-4c73-4f4b-9796-395639fba626";
  const expiresIn = 3000;
  const secret1 = "secret1";
  const secret2 = "secret2";
  let token1: string;
  let token2: string;

  beforeAll(() => {
    token1 = makeJWT(userID, expiresIn, secret1);
    token2 = makeJWT(userID, expiresIn, secret2);
  });

  it("should return the user's id from the token", () => {
    const result = validateJWT(token1, secret1);
    expect(result).toBe(userID);
  });

  it("should throw an error if secret is incorrect", () => {
    expect(() => validateJWT(token2, secret1)).toThrow(UnauthorizedError);
  });
});
