import { data } from "./challenge-3.data.ts";

//2d grid of trees # and ground .
const grid = data.split("\n");

interface Position {
  row: number;
  column: number;
}

interface Square {
  topLeft: Position;
  topRight: Position;
  bottomLeft: Position;
  bottomRight: Position;
}

const treePositions: Position[] = [];
const squares: Square[] = [];

// a position is a tree if the grid has a # there (rows past the bottom count as no tree)
const isTree = (row: number, column: number) => grid[row]?.[column] === "#";

//first get the row and column of each tree
for (let r = 0; r < grid.length; r++) {
  const row = grid[r];

  for (let c = 0; c < row.length; c++) {
    const column = row[c];

    if (column == "#") {
      treePositions.push({
        row: r,
        column: c,
      });
    }
  }
}

// we now know where the trees are so we can find all possible squares by row
const byRow: Position[][] = grid.map(() => []);
for (const position of treePositions) {
  byRow[position.row].push(position);
}

for (const rowTrees of byRow) {
  for (let left = 0; left < rowTrees.length; left++) {
    for (let right = left + 1; right < rowTrees.length; right++) {
      const topLeft = rowTrees[left];
      const topRight = rowTrees[right];
      const size = topRight.column - topLeft.column;
      const bottomRow = topLeft.row + size;

      if (
        isTree(bottomRow, topLeft.column) &&
        isTree(bottomRow, topRight.column)
      ) {
        squares.push({
          topLeft,
          topRight,
          bottomLeft: { row: bottomRow, column: topLeft.column },
          bottomRight: { row: bottomRow, column: topRight.column },
        });
      }
    }
  }
}

console.log(squares.length);
