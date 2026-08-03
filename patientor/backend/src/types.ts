type Diagnosis = {
  code: string;
  name: string;
  latin?: string;
};

type Patients = {
  id: string;
  name: string;
  dateOfBirth: string;
  ssn: string;
  gender: string;
  occupation: string;
};

type NonSensitivePatients = Omit<Patients, "ssn">;

export type { Diagnosis, Patients, NonSensitivePatients };
