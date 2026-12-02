import { data } from "./challenge-2.data.ts";
const WAYPOINTS = "roygbv";

let current = WAYPOINTS.indexOf("r");
let distance = 0;

function stepsBetween(from: number, to: number): number {
  const n = WAYPOINTS.length;
  const steps = (to - from + n) % n;
  return steps === 0 ? n : steps; // landing on the same waypoint is a full loop
}

for (const waypoint of data.trim()) {
  const next = WAYPOINTS.indexOf(waypoint);
  if (next === -1) throw new Error(`Unknown waypoint: "${waypoint}"`);

  distance += stepsBetween(current, next);
  current = next;
}

console.log(distance);
