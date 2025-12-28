import express, { type RequestHandler } from "express";
import { middlewareLogResponses, middlewareMetricsInc } from "./middleware.js";
import { handlerReadiness } from "./handlers/readiness.js";
import { handlerHits, handlerReset } from "./handlers/hits.js";

const app = express();
const PORT = 8080;

app.use(middlewareLogResponses);

app.get("/api/healthz", handlerReadiness);
app.get("/api/metrics", handlerHits);
app.get("/api/reset", handlerReset);

app.use("/app", middlewareMetricsInc, express.static("public"));

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
