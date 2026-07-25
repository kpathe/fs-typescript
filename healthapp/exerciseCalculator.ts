import { isNotNumber } from "./utils.ts";
interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export default function calculateExercise(
  hours: number[],
  target: number,
): Result {
  let sum = 0;
  let trainingDays: number = 0;
  for (let i = 0; i < hours.length; i++) {
    if (hours[i] != 0) trainingDays += 1;
    sum += hours[i];
  }

  let average: number = sum / hours.length;
  if (isNotNumber(average)) {
    average = 0;
  }
  const periodLength: number = hours.length;
  const success: boolean = average >= target ? true : false;

  let rating: number;
  if (average <= target) {
    rating = 2;
  } else {
    rating = 3;
  }

  let ratingDescription: string = "";

  if (rating == 2) ratingDescription = "not too bad could be better";
  if (rating == 3) ratingDescription = "excellent";

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
}

if (process.argv[1] === import.meta.filename) {
  const target: number = parseFloat(process.argv[2]);
  const hoursArray: number[] = process.argv
    .slice(3)
    .map((item) => parseFloat(item));

  console.log(calculateExercise(hoursArray, target));
}
