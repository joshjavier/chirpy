import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { refreshTokens, users } from "../schema.js";
import { UnauthorizedError } from "../../types.js";

export async function createRefreshToken(
  token: string,
  expiresInSeconds: number,
  userId: string,
) {
  const expiresAt = new Date(Date.now() + expiresInSeconds * 1000);
  const [result] = await db
    .insert(refreshTokens)
    .values({ token, expiresAt, userId })
    .returning();
  return result;
}

export async function getUserFromRefreshToken(token: string) {
  const [refreshToken] = await db
    .select()
    .from(refreshTokens)
    .where(eq(refreshTokens.token, token));

  if (!refreshToken) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  if (
    refreshToken.expiresAt.getTime() < Date.now() ||
    refreshToken.revokedAt != null
  ) {
    throw new UnauthorizedError("Refresh token is expired or revoked");
  }

  const [result] = await db
    .select()
    .from(users)
    .where(eq(users.id, refreshToken.userId));

  return result;
}

export async function revokeRefreshToken(token: string) {
  const now = new Date();
  await db
    .update(refreshTokens)
    .set({ revokedAt: now, updatedAt: now })
    .where(eq(refreshTokens.token, token));
}
