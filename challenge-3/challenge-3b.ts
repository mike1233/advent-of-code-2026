import { data } from "./challenge-3.data.ts";

//2d grid of trees # and ground .
const grid = data.split("\n");

interface Position {
  row: number;
  column: number;
}

// a position is a tree if the grid has a # there (positions outside the map count as no tree)
const isTree = (row: number, column: number) => grid[row]?.[column] === "#";

//first get the row and column of each tree
const treePositions: Position[] = [];
for (let row = 0; row < grid.length; row++) {
  for (let column = 0; column < grid[row].length; column++) {
    if (isTree(row, column)) {
      treePositions.push({ row, column });
    }
  }
}

// every pair of trees could be one side of a square (also a rotated one)
let sideMatches = 0;

//first and second are the pair of trees here
for (let first = 0; first < treePositions.length; first++) {
  for (let second = first + 1; second < treePositions.length; second++) {
    const sideStart = treePositions[first];
    const sideEnd = treePositions[second];

    // the step to walk from the start of the side to the end
    const rowStep = sideEnd.row - sideStart.row;
    const columnStep = sideEnd.column - sideStart.column;

    // turning that step 90 degrees gives the direction of the other two corners,
    // the square can lie on either side so we try both turns
    const perpendicularSteps = [
      { rowStep: columnStep, columnStep: -rowStep },
      { rowStep: -columnStep, columnStep: rowStep },
    ];

    for (const perpendicular of perpendicularSteps) {
      const oppositeStartIsTree = isTree(
        sideStart.row + perpendicular.rowStep,
        sideStart.column + perpendicular.columnStep,
      );
      const oppositeEndIsTree = isTree(
        sideEnd.row + perpendicular.rowStep,
        sideEnd.column + perpendicular.columnStep,
      );

      if (oppositeStartIsTree && oppositeEndIsTree) {
        sideMatches++;
      }
    }
  }
}

// every square is found once from each of its 4 sides
const SIDES_PER_SQUARE = 4;
console.log(sideMatches / SIDES_PER_SQUARE);
