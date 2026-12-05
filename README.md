# DEADZONE: LAST STAND

A responsive top-down arcade survival game built with Phaser 3 and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Controls
- Desktop: WASD / arrow keys to move, mouse to aim and fire, R to reload, Esc to pause.
- Touch: drag the lower-left side to move; tap/hold the right side to aim and fire; use RELOAD to refill.

## Systems
- Phaser scene-based architecture and procedural artwork.
- Player health, ammunition, reloading and combat.
- Walker, runner and brute enemy types.
- Escalating waves, score, kills and persistent personal best.
- Between-wave upgrades for damage, health and magazine capacity.
- Responsive mobile input and GitHub Actions Pages deployment.

## GitHub Pages
In Settings → Pages, select **GitHub Actions** as the source. The workflow builds Vite and publishes dist/ after pushes to main.
