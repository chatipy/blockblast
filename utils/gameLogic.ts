
import { GridCell, Shape } from '../types';
import { GRID_SIZE, SHAPES, PIECE_COLORS } from '../constants';

export const createEmptyGrid = (): GridCell[][] => {
  return Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(null));
};

export const getRandomShape = (): Shape => {
  const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  const color = PIECE_COLORS[Math.floor(Math.random() * PIECE_COLORS.length)];
  return { ...shape, color };
};

export const canPlaceShape = (
  grid: GridCell[][],
  shape: Shape,
  row: number,
  col: number
): boolean => {
  const { matrix } = shape;
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      if (matrix[r][c]) {
        const targetR = row + r;
        const targetC = col + c;
        if (
          targetR < 0 ||
          targetR >= GRID_SIZE ||
          targetC < 0 ||
          targetC >= GRID_SIZE ||
          grid[targetR][targetC] !== null
        ) {
          return false;
        }
      }
    }
  }
  return true;
};

export const placeShape = (
  grid: GridCell[][],
  shape: Shape,
  row: number,
  col: number
): GridCell[][] => {
  const newGrid = grid.map(r => [...r]);
  const { matrix, color } = shape;
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      if (matrix[r][c]) {
        newGrid[row + r][col + c] = color;
      }
    }
  }
  return newGrid;
};

export const checkLines = (grid: GridCell[][]): { newGrid: GridCell[][], linesCleared: number } => {
  const rowsToClear: number[] = [];
  const colsToClear: number[] = [];

  // Check rows
  for (let r = 0; r < GRID_SIZE; r++) {
    if (grid[r].every(cell => cell !== null)) {
      rowsToClear.push(r);
    }
  }

  // Check cols
  for (let c = 0; c < GRID_SIZE; c++) {
    let full = true;
    for (let r = 0; r < GRID_SIZE; r++) {
      if (grid[r][c] === null) {
        full = false;
        break;
      }
    }
    if (full) colsToClear.push(c);
  }

  const newGrid = grid.map((r, ri) => 
    r.map((c, ci) => 
      (rowsToClear.includes(ri) || colsToClear.includes(ci)) ? null : c
    )
  );

  return { newGrid, linesCleared: rowsToClear.length + colsToClear.length };
};

export const isGameOver = (grid: GridCell[][], stagedShapes: (Shape | null)[]): boolean => {
  const remainingShapes = stagedShapes.filter(s => s !== null) as Shape[];
  if (remainingShapes.length === 0) return false;

  for (const shape of remainingShapes) {
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (canPlaceShape(grid, shape, r, c)) {
          return false;
        }
      }
    }
  }
  return true;
};
