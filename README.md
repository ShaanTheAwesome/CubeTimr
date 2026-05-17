# Cube Timer Extension

A speedcubing timer browser extension for conveniet cubing and tracking whilst browsing.

## Features
- WCA scramble generator
- Spacebar hold-to-ready timer
- Ao5 / Ao12 averages
- Persistent solve history

## Development

Install dependencies:
\```
npm install
\```

Build the extension:
\```
npm run build
\```

## Loading in Chrome
1. Run `npm run build`
2. Go to `chrome://extensions`
3. Enable Developer mode
4. Click Load unpacked and select the `dist/` folder

## Loading in Firefox
1. Run `npm run build`
2. Go to `about:debugging`
3. Click This Firefox
4. Click Load Temporary Add-on and select `dist/manifest.json`

## Future Implementations
- SpeedCubing racing challenge (similar to typeracer, CubeRacr????)
- Leaderboard system with verified times
- Linkage to CubeTrackr and statistics shown on website