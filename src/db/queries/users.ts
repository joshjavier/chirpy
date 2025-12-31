import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { users, type NewUser } from "../schema.js";

export async function createUser(user: NewUser) {
  const [result] = await db
    .insert(users)
    .values(user)
    .onConflictDoNothing()
    .returning();
  return result;
}

export async function findUserByEmail(email: string) {
  const [result] = await db.select().from(users).where(eq(users.email, email));
  return result;
}

export async function deleteAllUsers() {
  await db.delete(users);
}

export async function updateUser(userId: string, updated: NewUser) {
  const [result] = await db
    .update(users)
    .set({ email: updated.email, hashedPassword: updated.hashedPassword })
    .where(eq(users.id, userId))
    .returning();
  return result;
}

export async function upgradeUser(userId: string) {
  const [result] = await db
    .update(users)
    .set({ isChirpyRed: true })
    .where(eq(users.id, userId))
    .returning();
  return result;
}
