import type { Tile, Direction, GameState, MoveResult } from './types.ts';

let nextId = 1;

export function createEmptyGrid(): (Tile | null)[][] {
  return Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => null));
}

export function createInitialState(): GameState {
  nextId = 1;
  const grid = createEmptyGrid();
  addRandomTile(grid);
  addRandomTile(grid);
  return { grid, score: 0, bestScore: 0, won: false, over: false, keepPlaying: false };
}

function getEmptyCells(grid: (Tile | null)[][]): [number, number][] {
  const cells: [number, number][] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (!grid[r][c]) cells.push([r, c]);
    }
  }
  return cells;
}

export function addRandomTile(grid: (Tile | null)[][]): Tile | null {
  const empty = getEmptyCells(grid);
  if (empty.length === 0) return null;
  const [row, col] = empty[Math.floor(Math.random() * empty.length)];
  const value = Math.random() < 0.9 ? 2 : 4;
  const tile: Tile = { id: nextId++, value, row, col };
  grid[row][col] = tile;
  return tile;
}

function getTraversals(dir: Direction): { rows: number[]; cols: number[] } {
  const rows = [0, 1, 2, 3];
  const cols = [0, 1, 2, 3];
  if (dir === 'down') rows.reverse();
  if (dir === 'right') cols.reverse();
  return { rows, cols };
}

function getVector(dir: Direction): [number, number] {
  switch (dir) {
    case 'up': return [-1, 0];
    case 'down': return [1, 0];
    case 'left': return [0, -1];
    case 'right': return [0, 1];
  }
}

export function move(grid: (Tile | null)[][], dir: Direction): MoveResult {
  const [dr, dc] = getVector(dir);
  const { rows, cols } = getTraversals(dir);
  let moved = false;
  let score = 0;
  const mergedIds: number[] = [];
  const merged = new Set<string>();

  for (const r of rows) {
    for (const c of cols) {
      const tile = grid[r][c];
      if (!tile) continue;

      let nr = r, nc = c;
      while (true) {
        const tr = nr + dr, tc = nc + dc;
        if (tr < 0 || tr > 3 || tc < 0 || tc > 3) break;
        const target = grid[tr][tc];
        if (!target) {
          nr = tr; nc = tc;
        } else if (target.value === tile.value && !merged.has(`${tr},${tc}`)) {
          nr = tr; nc = tc;
          break;
        } else {
          break;
        }
      }

      if (nr !== r || nc !== c) {
        moved = true;
        const target = grid[nr][nc];
        grid[r][c] = null;
        if (target) {
          tile.value *= 2;
          score += tile.value;
          merged.add(`${nr},${nc}`);
          mergedIds.push(tile.id);
        }
        tile.row = nr;
        tile.col = nc;
        grid[nr][nc] = tile;
      }
    }
  }
  return { moved, score, mergedIds };
}

export function isGameOver(grid: (Tile | null)[][]): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (!grid[r][c]) return false;
      const v = grid[r][c]!.value;
      if (r < 3 && grid[r + 1][c]?.value === v) return false;
      if (c < 3 && grid[r][c + 1]?.value === v) return false;
    }
  }
  return true;
}

export function hasWon(grid: (Tile | null)[][]): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (grid[r][c]?.value === 2048) return true;
    }
  }
  return false;
}
