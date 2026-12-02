import { data } from "./challenge-1.data.ts";
import { findMinAndMaxThree, toTotal } from "./challenge-1.util.ts";

const arr = data.split("\n").filter(Boolean);
const res = findMinAndMaxThree(arr);

const mostFrequentThree = res.maxThree;
const leastFrequentThree = res.minThree;

console.log(toTotal(mostFrequentThree));
console.log(toTotal(leastFrequentThree));
