import patients from "../data/patients.ts";
import type { NonSensitivePatients } from "../types.ts";

function getPatients(): NonSensitivePatients[] {
  return patients.map((item) => {
    return {
      id: item.id,
      name: item.name,
      dateOfBirth: item.dateOfBirth,
      gender: item.gender,
      occupation: item.occupation,
    };
  });
}

export default {
  getPatients,
};
