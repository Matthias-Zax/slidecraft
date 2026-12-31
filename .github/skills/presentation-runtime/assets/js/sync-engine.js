// slidecraft/src/js/sync-engine.js
// Sub-50ms window synchronization using BroadcastChannel + localStorage fallback

class SlideSyncEngine {
  constructor(channelName = 'slidecraft_presentation_channel') {
    this.channelName = channelName;
    this.listeners = [];
    this.hasBroadcastChannel = typeof BroadcastChannel !== 'undefined';

    if (this.hasBroadcastChannel) {
      try {
        this.bc = new BroadcastChannel(this.channelName);
        this.bc.onmessage = (event) => this.dispatch(event.data);
      } catch (err) {
        console.warn('[SyncEngine] BroadcastChannel failed, using localStorage fallback', err);
        this.hasBroadcastChannel = false;
      }
    }

    // Always wire storage listener as reliable fallback
    window.addEventListener('storage', (event) => {
      if (event.key === this.channelName && event.newValue) {
        try {
          const data = JSON.parse(event.newValue);
          this.dispatch(data);
        } catch (e) {}
      }
    });
  }

  onMessage(callback) {
    this.listeners.push(callback);
  }

  dispatch(message) {
    this.listeners.forEach((fn) => fn(message));
  }

  send(type, payload = {}) {
    const message = {
      type,
      ...payload,
      timestamp: Date.now()
    };

    if (this.hasBroadcastChannel && this.bc) {
      try {
        this.bc.postMessage(message);
      } catch (e) {}
    }

    try {
      localStorage.setItem(this.channelName, JSON.stringify(message));
    } catch (e) {}
  }

  navigate(slideIndex) {
    this.send('SLIDE_CHANGE', { index: slideIndex });
  }

  toggleBlank(active) {
    this.send('BLANK_TOGGLE', { active });
  }

  editSlide(slideIndex, html) {
    this.send('SLIDE_EDIT', { index: slideIndex, html });
  }

  requestState() {
    this.send('STATE_REQUEST', {});
  }

  replyState(slideIndex, isBlank) {
    this.send('STATE_REPLY', { index: slideIndex, isBlank });
  }

  syncTimer(elapsedSeconds, isRunning) {
    this.send('TIMER_SYNC', { elapsedSeconds, isRunning });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SlideSyncEngine;
} else {
  window.SlideSyncEngine = SlideSyncEngine;
}
