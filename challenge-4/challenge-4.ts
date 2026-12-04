import { data } from "./challenge-4.data.ts";
const codes = data.split("\n").filter(Boolean);
const colors = "roygbv";

// we need to find the least amount of instructrions a code has. An instruction is a repeatable sequence of letters.
// we can cut off an incomplete part of the sequence at the end of the code.
// a ? can be of any letter, whichever letter would create the least amount of instructions
let instructions = 0;

function isAllQuestionmarks(code: string) {
  const len = code.length;
  return (
    Array.from(code).filter((c) => c === "?").length === len ||
    Array.from(code).filter((c) => c === "?").length === len - 1
  );
}

function isTheSame(code: string) {
  const letters = Array.from(code).filter((c) => c !== "?");
  return letters.every((letter) => letter === letters[0]);
}

const singleInstructionCodes = codes.filter(
  (code) => isAllQuestionmarks(code) || isTheSame(code),
);

const multipleInstructionCodes = codes.filter(
  (code) => !isAllQuestionmarks(code) && !isTheSame(code),
);

instructions += singleInstructionCodes.length;

// go through the remaining codes
for (const code of multipleInstructionCodes) {
  // i want to chunk my codes into parts of x length and make groups.
  // we start with groups of 1 and check if each group is of the same sequence.
  // keep trying until we find a grouplength that works

  for (let groupSize = 1; groupSize <= code.length; groupSize++) {
    const sequences: string[][] = [];

    for (let i = 0; i < code.length; i++) {
      const col = i % groupSize;
      sequences[col] ??= [];
      sequences[col].push(code[i]);
    }

    // every column must agree on a single letter (? can be anything)
    if (sequences.every((column) => isTheSame(column.join("")))) {
      instructions += groupSize;
      break;
    }
  }
}

console.log(instructions);
