const BEST_SCORE_KEY = 'best_score_2048';

function getTelegram() {
  return window.Telegram?.WebApp;
}

export function loadBestScore(): Promise<number> {
  return new Promise((resolve) => {
    const tg = getTelegram();
    if (tg?.CloudStorage) {
      tg.CloudStorage.getItem(BEST_SCORE_KEY, (_err, value) => {
        resolve(value ? parseInt(value, 10) || 0 : 0);
      });
    } else {
      const val = localStorage.getItem(BEST_SCORE_KEY);
      resolve(val ? parseInt(val, 10) || 0 : 0);
    }
  });
}

export function saveBestScore(score: number): void {
  const tg = getTelegram();
  const val = String(score);
  if (tg?.CloudStorage) {
    tg.CloudStorage.setItem(BEST_SCORE_KEY, val);
  } else {
    localStorage.setItem(BEST_SCORE_KEY, val);
  }
}
