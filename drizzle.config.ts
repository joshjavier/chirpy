import { defineConfig } from "drizzle-kit";
import { envOrThrow } from "./src/utils.js";

process.loadEnvFile();

export default defineConfig({
  schema: "src/db/schema.ts",
  out: "drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: envOrThrow("DB_URL"),
  },
});
