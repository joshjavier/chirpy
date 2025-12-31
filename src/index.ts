import express from "express";
import {
  errorHandler,
  middlewareLogResponses,
  middlewareMetricsInc,
} from "./middleware.js";
import { handlerReadiness } from "./handlers/readiness.js";
import { handlerMetrics, handlerReset } from "./handlers/hits.js";
import {
  handlerCreateChirp,
  handlerDeleteChirp,
  handlerFindChirp,
  handlerFindChirps,
} from "./handlers/chirps.js";
import postgres from "postgres";
import { config } from "./config.js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { drizzle } from "drizzle-orm/postgres-js";
import { handlerCreateUser, handlerUpdateUser } from "./handlers/users.js";
import { handlerLogin } from "./handlers/auth.js";
import {
  handlerRefreshToken,
  handlerRevokeToken,
} from "./handlers/refreshTokens.js";
import { handlerPolkaWebhooks } from "./handlers/polka.js";

const migrationClient = postgres(config.db.url, { max: 1 });
await migrate(drizzle(migrationClient), config.db.migrationConfig);

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(middlewareLogResponses);

app.get("/api/healthz", handlerReadiness);
app.get("/admin/metrics", handlerMetrics);
app.post("/admin/reset", handlerReset);
app.post("/api/chirps", handlerCreateChirp);
app.post("/api/users", handlerCreateUser);
app.get("/api/chirps", handlerFindChirps);
app.get("/api/chirps/:chirpID", handlerFindChirp);
app.post("/api/login", handlerLogin);
app.post("/api/refresh", handlerRefreshToken);
app.post("/api/revoke", handlerRevokeToken);
app.put("/api/users", handlerUpdateUser);
app.delete("/api/chirps/:chirpID", handlerDeleteChirp);
app.post("/api/polka/webhooks", handlerPolkaWebhooks);

app.use("/app", middlewareMetricsInc, express.static("public"));

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
