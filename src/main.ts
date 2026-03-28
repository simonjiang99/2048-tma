import './telegram.d.ts';
import type { Direction } from './types.ts';
import { createInitialState, move, addRandomTile, isGameOver, hasWon } from './game.ts';
import { renderInitial, renderMove, showGameOver, showWin, initGridBackground } from './renderer.ts';
import { setupInput } from './input.ts';
import { loadBestScore, saveBestScore } from './storage.ts';
import { detectLanguage, getTranslations, applyTranslations, applyKhmerFont } from './i18n.ts';

let state = createInitialState();
let moving = false;

function hapticMerge(): void {
  try { window.Telegram?.WebApp.HapticFeedback.impactOccurred('light'); } catch (_) { /* noop */ }
}

function hapticWin(): void {
  try { window.Telegram?.WebApp.HapticFeedback.notificationOccurred('success'); } catch (_) { /* noop */ }
}

function handleMove(dir: Direction): void {
  if (moving || state.over || (state.won && !state.keepPlaying)) return;
  moving = true;

  try {
    const result = move(state.grid, dir);
    if (!result.moved) {
      moving = false;
      return;
    }

    state.score += result.score;
    if (result.mergedIds.length > 0) hapticMerge();

    if (state.score > state.bestScore) {
      state.bestScore = state.score;
      saveBestScore(state.bestScore);
    }

    const newTile = addRandomTile(state.grid);
    renderMove(state, result.mergedIds, newTile);

    setTimeout(() => {
      if (!state.won && !state.keepPlaying && hasWon(state.grid)) {
        state.won = true;
        showWin();
        hapticWin();
      } else if (isGameOver(state.grid)) {
        state.over = true;
        showGameOver();
      }
      moving = false;
    }, 200);
  } catch (e) {
    console.error('Move error:', e);
    moving = false;
  }
}

function newGame(): void {
  state = createInitialState();
  loadBestScore().then((best) => {
    state.bestScore = best;
    renderInitial(state);
  });
}

async function init(): Promise<void> {
  try { window.Telegram?.WebApp.ready(); } catch (_) { /* noop */ }
  try { window.Telegram?.WebApp.expand(); } catch (_) { /* noop */ }

  const lang = detectLanguage();
  const t = getTranslations(lang);
  applyTranslations(t);
  applyKhmerFont(lang);

  initGridBackground();
  setupInput(handleMove);

  const best = await loadBestScore();
  state.bestScore = best;
  renderInitial(state);

  document.getElementById('new-game')!.addEventListener('click', newGame);
  document.getElementById('retry-btn')!.addEventListener('click', newGame);
  document.getElementById('win-new-game-btn')!.addEventListener('click', newGame);
  document.getElementById('keep-playing-btn')!.addEventListener('click', () => {
    state.keepPlaying = true;
    document.getElementById('win-overlay')!.classList.add('hidden');
  });
}

init();
