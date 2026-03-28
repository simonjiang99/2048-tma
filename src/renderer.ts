import type { Tile, GameState } from './types.ts';

const container = () => document.getElementById('tile-container')!;
const scoreEl = () => document.getElementById('score')!;
const bestEl = () => document.getElementById('best-score')!;
const gameOverOverlay = () => document.getElementById('game-over-overlay')!;
const winOverlay = () => document.getElementById('win-overlay')!;

function tileClass(value: number): string {
  return value <= 2048 ? `tile-${value}` : 'tile-super';
}

function applyPosition(el: HTMLElement, row: number, col: number): void {
  el.style.left = `calc(${col} * (var(--cell-size) + var(--cell-gap)))`;
  el.style.top = `calc(${row} * (var(--cell-size) + var(--cell-gap)))`;
}

function createTileEl(tile: Tile, isNew: boolean): HTMLElement {
  const el = document.createElement('div');
  el.className = `tile ${tileClass(tile.value)}${isNew ? ' tile-new' : ''}`;
  el.dataset.id = String(tile.id);
  el.textContent = String(tile.value);
  applyPosition(el, tile.row, tile.col);
  return el;
}

export function renderInitial(state: GameState): void {
  const ct = container();
  ct.innerHTML = '';
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const tile = state.grid[r][c];
      if (tile) ct.appendChild(createTileEl(tile, true));
    }
  }
  scoreEl().textContent = String(state.score);
  bestEl().textContent = String(state.bestScore);
  gameOverOverlay().classList.add('hidden');
  winOverlay().classList.add('hidden');
}

export function renderMove(
  state: GameState,
  mergedIds: number[],
  newTile: Tile | null,
): void {
  const ct = container();
  const mergedSet = new Set(mergedIds);

  // Update existing tile positions
  const existingEls = ct.querySelectorAll<HTMLElement>('.tile');
  const toRemove: HTMLElement[] = [];

  const seenIds = new Set<number>();

  for (const el of existingEls) {
    const id = Number(el.dataset.id);
    // Find tile in grid
    let found: Tile | null = null;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (state.grid[r][c]?.id === id) found = state.grid[r][c];
      }
    }
    if (found && !seenIds.has(id)) {
      seenIds.add(id);
      applyPosition(el, found.row, found.col);
      el.className = `tile ${tileClass(found.value)}`;
      el.textContent = String(found.value);
      if (mergedSet.has(id)) {
        el.classList.add('tile-merged');
        el.addEventListener('animationend', () => el.classList.remove('tile-merged'), { once: true });
      }
    } else {
      toRemove.push(el);
    }
  }

  // Remove stale elements after transition
  setTimeout(() => {
    for (const el of toRemove) el.remove();
  }, 160);

  // Add new tile after slide
  if (newTile) {
    setTimeout(() => {
      ct.appendChild(createTileEl(newTile, true));
    }, 160);
  }

  scoreEl().textContent = String(state.score);
  bestEl().textContent = String(state.bestScore);
}

export function showGameOver(): void {
  gameOverOverlay().classList.remove('hidden');
}

export function showWin(): void {
  winOverlay().classList.remove('hidden');
}

export function initGridBackground(): void {
  const bg = document.getElementById('grid-bg')!;
  bg.innerHTML = '';
  for (let i = 0; i < 16; i++) {
    const cell = document.createElement('div');
    cell.className = 'grid-cell';
    bg.appendChild(cell);
  }
}
