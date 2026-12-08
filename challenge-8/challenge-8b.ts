import { data } from "./challenge-8.data.ts";
const seed = data.Seed;
const seedLength = seed.length;
const passwordStart = data.passwordStart + 100000000000000;

function traceCharacter(
  position: number,
  currentStep: number,
  currentTotal: number,
) {
  let currentPosition = position;

  while (currentPosition > seedLength) {
    const blockStart = seedLength + currentTotal - currentStep + 1;

    const item = currentPosition - blockStart + 1;
    currentPosition = 2 * currentStep - item;

    if (currentPosition > seedLength) {
      currentStep = 0;
      currentTotal = 0;

      while (seedLength + currentTotal < currentPosition) {
        currentStep++;
        currentTotal += currentStep;
      }
    }
  }

  return seed[currentPosition - 1];
}

let password = "";
let step = 0;
let totalAppended = 0;

for (let offset = 0; offset < data.passwordLength; offset++) {
  const position = passwordStart + offset;

  while (seedLength + totalAppended < position) {
    step++;
    totalAppended += step;
  }

  password += traceCharacter(position, step, totalAppended);
}

console.log(password);
