import express, { type RequestHandler } from "express";

const app = express();
const PORT = 8080;

const handlerReadiness: RequestHandler = (req, res) => {
  res.set("Content-Type", "text/plain; charset=utf-8");
  res.send("OK");
};

app.get("/healthz", handlerReadiness);

app.use("/app", express.static("public"));

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
