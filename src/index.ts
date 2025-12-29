import express from "express";
import {
  errorHandler,
  middlewareLogResponses,
  middlewareMetricsInc,
} from "./middleware.js";
import { handlerReadiness } from "./handlers/readiness.js";
import { handlerMetrics, handlerReset } from "./handlers/hits.js";
import { handlerValidateChirp } from "./handlers/chirp.js";
import postgres from "postgres";
import { config } from "./config.js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { drizzle } from "drizzle-orm/postgres-js";
import { handlerCreateUser } from "./handlers/users.js";

const migrationClient = postgres(config.db.url, { max: 1 });
await migrate(drizzle(migrationClient), config.db.migrationConfig);

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(middlewareLogResponses);

app.get("/api/healthz", handlerReadiness);
app.get("/admin/metrics", handlerMetrics);
app.post("/admin/reset", handlerReset);
app.post("/api/validate_chirp", handlerValidateChirp);
app.post("/api/users", handlerCreateUser);

app.use("/app", middlewareMetricsInc, express.static("public"));

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
