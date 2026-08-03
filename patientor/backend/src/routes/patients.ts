import express, { type Response } from "express";
import patientService from "../services/patientService.ts";
import type { NonSensitivePatients } from "../types.ts";

const router = express.Router();

router.get("/", (_req, res: Response<NonSensitivePatients[]>) => {
  res.send(patientService.getPatients());
});

export default router;
