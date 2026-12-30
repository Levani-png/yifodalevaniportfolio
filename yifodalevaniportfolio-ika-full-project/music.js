// Plays public/song.mp3. It follows the SOUND button: ON = playing, OFF = paused.
(() => {
  const button = document.getElementById('sound');
  const intro = document.getElementById('boot');
  const song = new Audio('/song.mp3');
  song.loop = true;
  song.volume = 0.35;

  function sync() {
    // Wait until the visitor has passed the intro screen.
    if (intro && !intro.classList.contains('gone')) return;
    if (/\bON\b/i.test(button.textContent)) song.play().catch(e => console.warn('Song did not play:', e.message));
    else song.pause();
  }

  // These run after the site's own handlers, so the label is already updated.
  button.addEventListener('click', sync);
  intro?.addEventListener('click', sync);
  addEventListener('keydown', () => { if (song.paused) sync(); });
})();
