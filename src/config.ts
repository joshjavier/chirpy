process.loadEnvFile();

type APIConfig = {
  fileserverHits: number;
  dbUrl: string;
};

if (!process.env.DB_URL) {
  throw new Error("Missing `DB_URL` environment variable");
}

export const config: APIConfig = {
  fileserverHits: 0,
  dbUrl: process.env.DB_URL,
};
