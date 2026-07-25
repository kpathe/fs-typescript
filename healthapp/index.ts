import express from "express";
import type { Request, Response } from "express";
import calculateExercise from "./exerciseCalculator.ts";
import calculateBmi from "./bmiCalculator.ts";
const app = express();
app.use(express.json());

app.get("/ping", (_req, res) => {
  res.send("pong");
});

app.get("/hello", (_req, res) => {
  res.send("Hello Full Stack!");
});

app.get(`/bmi`, (req: Request, res: Response) => {
  const { height, weight } = req.query;

  if (typeof height === "string" && typeof weight === "string") {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (isNaN(h) || isNaN(w))
      return res.status(400).json({
        error: "malformatted parameters",
      });
    const message = calculateBmi(h, w);
    return res.json({ weight: w, height: h, bmi: message });
  } else {
    return res.status(400).json({
      error: "malformatted parameters",
    });
  }
});

app.post("/exercises", (req, res) => {
  const { daily_exercises, target } = req.body as {
    daily_exercises?: unknown;
    target?: unknown;
  };

  if (daily_exercises === undefined || target === undefined) {
    return res.status(400).json({
      error: "parameters missing",
    });
  }

  if (!Array.isArray(daily_exercises) || typeof target !== "number") {
    return res.status(400).json({
      error: "malformatted parameters",
    });
  }

  if (!daily_exercises.every((item: unknown) => typeof item === "number")) {
    return res.status(400).json({
      error: "malformatted parameters",
    });
  }

  const result = calculateExercise(daily_exercises, target);

  return res.json(result);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
