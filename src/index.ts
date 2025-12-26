import express, { type RequestHandler } from "express";
import { middlewareLogResponses } from "./middleware.js";

const app = express();
const PORT = 8080;

app.use(middlewareLogResponses);

const handlerReadiness: RequestHandler = (req, res) => {
  res.set("Content-Type", "text/plain; charset=utf-8");
  res.send("OK");
};

app.get("/healthz", handlerReadiness);

app.use("/app", express.static("public"));

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
