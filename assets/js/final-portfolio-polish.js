(() => {
  // Load a muted, non-interactive preview only after intentional desktop hover.
  // The original screenshot always remains underneath and is used on touch,
  // reduced-motion settings, loading errors and browsers that block autoplay.
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let active = null;
  const stop = () => {
    if (!active) return;
    const state = active; active = null;
    clearTimeout(state.timer);
    state.tile.classList.remove('pv-preview-playing');
    if (state.video) {
      state.video.pause();
      if (state.video.readyState > 0) state.video.currentTime = 0;
    }
  };
  document.querySelectorAll('[data-preview-src]').forEach(tile => {
    let video;
    tile.addEventListener('pointerenter', event => {
      if (!enabled.matches || event.pointerType === 'touch' || document.hidden) return;
      stop();
      const state = {tile, video, timer: 0};
      active = state;
      state.timer = setTimeout(() => {
        if (active !== state || !enabled.matches || document.hidden) return;
        if (!video) {
          video = document.createElement('video');
          video.className = 'pv-hover-video';
          video.muted = true; video.defaultMuted = true;
          video.playsInline = true; video.loop = true; video.preload = 'none';
          video.tabIndex = -1; video.setAttribute('aria-hidden','true');
          video.addEventListener('playing', () => {
            if (active?.tile === tile && enabled.matches && !document.hidden) tile.classList.add('pv-preview-playing');
            else video.pause();
          });
          video.addEventListener('error', () => tile.classList.remove('pv-preview-playing'));
          tile.append(video);
          video.src = tile.dataset.previewSrc;
        }
        state.video = video;
        video.play().catch(() => tile.classList.remove('pv-preview-playing'));
      }, 200);
    });
    tile.addEventListener('pointerleave', () => { if (active?.tile === tile) stop(); });
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  enabled.addEventListener('change', () => { if (!enabled.matches) stop(); });
  window.addEventListener('pagehide', stop);
})();
