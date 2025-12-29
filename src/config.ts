import type { MigrationConfig } from "drizzle-orm/migrator";
import { envOrThrow } from "./utils.js";

process.loadEnvFile();

type APIConfig = {
  fileserverHits: number;
  platform: string;
};

type DBConfig = {
  url: string;
  migrationConfig: MigrationConfig;
};

export const migrationConfig: MigrationConfig = {
  migrationsFolder: "drizzle",
};

export const config: { api: APIConfig; db: DBConfig } = {
  api: {
    fileserverHits: 0,
    platform: envOrThrow("PLATFORM"),
  },
  db: {
    url: envOrThrow("DB_URL"),
    migrationConfig: migrationConfig,
  },
};
