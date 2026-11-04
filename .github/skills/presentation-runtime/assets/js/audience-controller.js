// slidecraft/src/js/audience-controller.js
(function() {
  const channelName = window.SLIDECRAFT_CHANNEL || 'slidecraft_presentation_channel';
  const isStandalone = Boolean(window.SLIDECRAFT_STANDALONE);
  const urlParams = new URLSearchParams(window.location.search);
  const isPreview = urlParams.get('preview') === '1';
  const sync = (!isStandalone && !isPreview) ? new window.SlideSyncEngine(channelName) : null;
  const slides = document.querySelectorAll('.slide');
  const blackout = document.getElementById('blackoutOverlay');
  let currentIndex = 0;

  function showSlide(index, broadcast = false) {
    if (index < 0 || index >= slides.length) return;
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    currentIndex = index;
    if (broadcast && sync) {
      sync.navigate(currentIndex);
    }
  }

  function setBlank(active, broadcast = false) {
    if (!blackout) return;
    blackout.classList.toggle('active', Boolean(active));
    if (broadcast && sync) {
      sync.toggleBlank(Boolean(active));
    }
  }

  if (isPreview) {
    window.addEventListener('message', (event) => {
      if (event.source !== window.parent || !event.data) return;
      if (event.data.type === 'GOTO_SLIDE' && typeof event.data.index === 'number') {
        showSlide(event.data.index, false);
      }
    });
  }

  if (sync) {
    sync.onMessage((msg) => {
      if (!msg) return;
      if ((msg.type === 'SLIDE_CHANGE' || msg.type === 'STATE_REPLY') && typeof msg.index === 'number') {
        showSlide(msg.index, false);
        if (typeof msg.isBlank === 'boolean') {
          setBlank(msg.isBlank, false);
        }
      } else if (msg.type === 'BLANK_TOGGLE') {
        setBlank(Boolean(msg.active), false);
      } else if (msg.type === 'SLIDE_EDIT' && typeof msg.index === 'number' && typeof msg.html === 'string') {
        if (slides[msg.index]) {
          slides[msg.index].innerHTML = msg.html;
        }
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      showSlide(Math.min(slides.length - 1, currentIndex + 1), true);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      showSlide(Math.max(0, currentIndex - 1), true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      showSlide(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      showSlide(slides.length - 1, true);
    } else if (e.key.toLowerCase() === 'b' || e.key === '.') {
      const nextBlank = blackout ? !blackout.classList.contains('active') : false;
      setBlank(nextBlank, true);
    }
  });

  // Zoom-aware 16:9 viewport scaling + print reset
  const baseDpr = window.devicePixelRatio || 1;
  function fitViewport() {
    const container = document.querySelector('.deck-container');
    if (!container) return;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const baseScale = Math.min(vw / 1280, vh / 720);
    const zoom = (window.devicePixelRatio || 1) / baseDpr;
    container.style.transform = `scale(${baseScale * zoom})`;
    container.style.transformOrigin = 'center center';
  }

  window.addEventListener('resize', fitViewport);
  window.addEventListener('beforeprint', () => {
    const container = document.querySelector('.deck-container');
    if (container) container.style.transform = 'none';
  });
  window.addEventListener('afterprint', fitViewport);

  // Screen Wake Lock with silent WebM video fallback
  let wakeLock = null;
  let fallbackVideo = null;
  async function requestWakeLock() {
    if (isPreview) return;
    if ('wakeLock' in navigator) {
      try {
        wakeLock = await navigator.wakeLock.request('screen');
        return;
      } catch (_) {}
    }
    if (!fallbackVideo) {
      fallbackVideo = document.createElement('video');
      fallbackVideo.setAttribute('playsinline', '');
      fallbackVideo.setAttribute('loop', '');
      fallbackVideo.muted = true;
      fallbackVideo.src = 'data:video/webm;base64,GkXfo0AgQoaBAUL3gQFC8oEEQvOBCEKCQAR3ZWJtQoeBAkKFgQIYUkoakn+BA0KFgQIYUkoakn+BAwgCc4EBQv6BAUL+gQMIPYEBQv4BAUL+AQMIdYEBQv6BAUL+gQMA';
      fallbackVideo.style.position = 'fixed';
      fallbackVideo.style.width = '1px';
      fallbackVideo.style.height = '1px';
      fallbackVideo.style.opacity = '0.01';
      fallbackVideo.style.pointerEvents = 'none';
      document.body.appendChild(fallbackVideo);
      fallbackVideo.play().catch(() => {});
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') requestWakeLock();
  });

  window.addEventListener('DOMContentLoaded', () => {
    fitViewport();
    showSlide(0, false);
    if (sync) {
      sync.requestState();
    }
    requestWakeLock();
  });
})();
