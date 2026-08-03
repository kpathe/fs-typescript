import diagnoses from "../data/diagnoses.ts";
import type { Diagnosis } from "../types.ts";

function getDiagnoses(): Diagnosis[] {
  return diagnoses;
}

export default {
  getDiagnoses,
};
