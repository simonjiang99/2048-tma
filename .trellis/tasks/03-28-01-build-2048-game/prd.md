# Build 2048 Telegram Mini App Game

## Goal
Build a fully functional 2048 puzzle game that runs as a Telegram Mini App. The game should be lightweight, fast-loading, and support English and Khmer (Cambodian) languages.

## Tech Stack
- **Language**: TypeScript
- **Build Tool**: Vite
- **Rendering**: DOM + CSS Grid + CSS Transitions (no Canvas, no game engine)
- **TMA SDK**: Official `telegram-web-app.js` via script tag + custom type declarations
- **i18n**: English (en) + Khmer (km), auto-detected from Telegram user language
- **No framework**: Vanilla TypeScript with modular architecture

## Requirements

### Core Game Mechanics
- 4x4 grid board
- Tiles spawn with value 2 (90%) or 4 (10%) at random empty positions
- Swipe/arrow key to slide all tiles in one direction
- Same-value tiles merge into doubled value on collision
- Score increments by merged tile value
- Game over detection (no valid moves remaining)
- Win condition at 2048 (with option to continue)

### Input
- Touch swipe (mobile - primary)
- Arrow keys (desktop fallback)
- Swipe detection with minimum threshold to avoid accidental triggers

### UI/UX
- Game board (4x4 grid with rounded tiles)
- Score display + best score
- New Game button
- Game Over overlay
- Win overlay (with "Keep Playing" option)
- Tile colors scale with value (2=light, 2048=gold, etc.)
- Smooth slide animation (~150ms CSS transition)
- Merge pop animation (scale up briefly)
- New tile fade-in animation

### Telegram Integration
- `Telegram.WebApp.ready()` on load
- `Telegram.WebApp.expand()` for full screen
- Theme-aware colors (adapt to Telegram dark/light theme)
- `HapticFeedback.impactOccurred('light')` on merge
- `HapticFeedback.notificationOccurred('success')` on reaching 2048
- Best score persistence via `CloudStorage` (fallback to localStorage)
- Language detection from `initDataUnsafe.user.language_code`

### i18n
- Two languages: English (en), Khmer (km)
- Strings: Score, Best Score, New Game, Game Over, You Win, Keep Playing
- JSON-based translation files
- Auto-detect from Telegram user language, default to English
- Khmer font support (Noto Sans Khmer or system default)

### Performance
- First load < 1 second
- Total bundle < 50KB (gzipped)
- 60fps animations
- No layout thrashing during tile movements

## Project Structure
```
index.html
style.css
src/
  main.ts          # Entry: init Telegram SDK, detect language, mount game
  game.ts          # Core logic: grid state, move, merge, score, game-over
  renderer.ts      # DOM operations: create/move/merge tile elements
  input.ts         # Touch swipe + keyboard arrow detection
  storage.ts       # Best score: CloudStorage with localStorage fallback
  i18n.ts          # Language detection + translation loader
  types.ts         # Type definitions (Tile, Direction, GameState, etc.)
  telegram.d.ts    # Telegram WebApp type declarations
locales/
  en.json          # English strings
  km.json          # Khmer strings
public/
  (static assets if any)
```

## Acceptance Criteria
- [ ] Game plays correctly: slide, merge, score, game over, win
- [ ] Smooth tile animations (slide, merge pop, new tile fade-in)
- [ ] Works in Telegram WebView (iOS + Android)
- [ ] Telegram theme colors applied
- [ ] Haptic feedback on merge and win
- [ ] Best score persisted across sessions
- [ ] English and Khmer language switching works
- [ ] Bundle size < 50KB gzipped
- [ ] No runtime errors in console

## Out of Scope (for now)
- Leaderboard / multiplayer
- Undo functionality
- Custom themes
- Bot backend server
- TON/Stars payment integration
