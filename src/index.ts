import express, { type RequestHandler } from "express";
import { middlewareLogResponses, middlewareMetricsInc } from "./middleware.js";
import { handlerReadiness } from "./handlers/readiness.js";
import { handlerMetrics, handlerReset } from "./handlers/hits.js";

const app = express();
const PORT = 8080;

app.use(middlewareLogResponses);

app.get("/api/healthz", handlerReadiness);
app.get("/admin/metrics", handlerMetrics);
app.post("/admin/reset", handlerReset);

app.use("/app", middlewareMetricsInc, express.static("public"));

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
