# Portfolio – Persona 3 Reload style pause menu

Frontend in `public/`, tiny Express server in `server.js`.

## Run locally
```
npm install
npm start
```
Then open http://localhost:3000

## Layout
- `server.js` – serves `public/`, injects `music.js`, sets security headers
- `music.js` – plays `public/song.mp3`, follows the SOUND button
- `public/` – `index.html`, `css/`, `js/`, `img/`, `song.mp3`
