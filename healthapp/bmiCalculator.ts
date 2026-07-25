export default function calculateBmi(height: number, weight: number): string {
  const bmi: number = weight / ((height * height) / 10000);
  let msg: string = "";

  if (bmi < 18.5) {
    msg = "Underweight";
  } else if (18.5 < bmi && bmi < 24.9) {
    msg = "Normal range";
  } else {
    msg = "Overweight";
  }

  return msg;
}

if (process.argv[1] === import.meta.filename) {
  const height: number = parseFloat(process.argv[2]);
  const weight: number = parseFloat(process.argv[3]);

  console.log(calculateBmi(height, weight));
}
