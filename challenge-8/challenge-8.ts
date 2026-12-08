import { data } from "./challenge-8.data.ts";
// On each step N (starting with N=1), find the N letters that start from the Nth letter in the string,
// and copy those letters in the reverse order to the end of the string.
// So, step 1 would use just the first letter of the string,
// step 2 would use the 2 letters starting with the 2nd letter in the string,
// step 3 would use the 3 letters starting with the 3rd letter in the string, and so on.

let pw = data.Seed;
const maxLength = data.passwordStart - 1 + data.passwordLength;
for (let step = 0; step < maxLength; step++) {
  pw += pw
    .slice(step - 1, step - 1 + step)
    .split("")
    .reverse()
    .join("");

  if (pw.length > maxLength) {
    break;
  }
}

const start = data.passwordStart - 1;
const requiredLength = start + data.passwordLength;

console.log(pw.slice(start, requiredLength));
