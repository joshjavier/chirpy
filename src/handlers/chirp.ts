import type { RequestHandler } from "express";

export const handlerValidateChirp: RequestHandler = (req, res) => {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    try {
      const parsedBody = JSON.parse(body);
      if (!parsedBody.body) {
        throw new Error("Invalid payload shape");
      }

      const chirp: string = parsedBody.body;
      if (chirp.length > 140) {
        throw new Error("Chirp is too long");
      }

      res.send({ valid: true });
    } catch (err) {
      res.status(400).send({
        error: err instanceof Error ? err.message : "Something went wrong",
      });
    }
  });
};
