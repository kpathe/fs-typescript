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
    const message = calculateBmi(h, w);
    return res.json({ weight: weight, height: height, bmi: message });
  } else {
    return res.status(400).json({
      error: "malformed parameters",
    });
  }
});

app.post("/exercises", (req, res) => {
  const { daily_exercises, target } = req.body;
  console.log(typeof daily_exercises);

  if (daily_exercises === undefined || target === undefined) {
    return res.status(400).json({
      error: "parameters missing",
    });
  }

  if (typeof daily_exercises !== "object" || typeof target !== "number") {
    return res.status(400).json({
      error: "malformatted parameters",
    });
  }

  const result = calculateExercise(daily_exercises, target);

  return res.json(result);
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
