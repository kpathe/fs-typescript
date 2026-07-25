import express from "express";
const app = express();

import calculateBmi from "./bmiCalculator.ts";

app.get("/ping", (_req, res) => {
  res.send("pong");
});

app.get("/hello", (_req, res) => {
  res.send("Hello Full Stack!");
});

app.get(`/bmi`, (req, res) => {
  const { height, weight } = req.query;

  if (typeof height === "string" && typeof weight === "string") {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    const message = calculateBmi(h, w);
    res.json({ weight: weight, height: height, bmi: message });
  } else {
    res.json({
      error: "malformed parameters",
    });
  }
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
