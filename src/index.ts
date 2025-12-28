import express, { type RequestHandler } from "express";
import { middlewareLogResponses, middlewareMetricsInc } from "./middleware.js";
import { handlerReadiness } from "./handlers/readiness.js";
import { handlerHits, handlerReset } from "./handlers/hits.js";

const app = express();
const PORT = 8080;

app.use(middlewareLogResponses);

app.get("/healthz", handlerReadiness);
app.get("/metrics", handlerHits);
app.get("/reset", handlerReset);

app.use("/app", middlewareMetricsInc, express.static("public"));

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
