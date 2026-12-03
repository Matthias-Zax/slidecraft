// slidecraft/src/js/presenter-controller.js
(function() {
  const channelName = window.SLIDECRAFT_CHANNEL || 'slidecraft_presentation_channel';
  const talkMeta = window.SLIDECRAFT_TALK_META || {};
  const slidesData = window.SLIDECRAFT_DATA || [];
  const sync = new window.SlideSyncEngine(channelName);

  const TOTAL_SLIDES = slidesData.length;
  const targetMinutes = Number(talkMeta.targetMinutes) > 0 ? Number(talkMeta.targetMinutes) : 30;
  const warnSeconds = Math.round(targetMinutes * 60 * 0.8);
  const overtimeSeconds = Math.round(targetMinutes * 60);

  let current = 0;
  let isBlank = false;
  let audienceWindow = null;
  let currentViewChapterIdx = 0;
  let timerSeconds = 0;
  let timerRunning = true;
  let timerInterval = null;

  // Build chapters list from slidesData
  const chapters = [];
  const chapterMap = new Map();
  slidesData.forEach((s, idx) => {
    const chName = (s.meta && s.meta.chapter) ? s.meta.chapter : 'General';
    if (!chapterMap.has(chName)) {
      const chObj = {
        id: chapters.length,
        name: chName,
        startIndex: idx,
        endIndex: idx,
        slides: []
      };
      chapterMap.set(chName, chObj);
      chapters.push(chObj);
    }
    const ch = chapterMap.get(chName);
    ch.endIndex = idx;
    ch.slides.push({
      index: idx,
      slideNum: idx + 1,
      chapterSlide: ch.slides.length + 1,
      title: (s.meta && s.meta.title) || ('Slide ' + (idx + 1)),
      subtitle: (s.meta && s.meta.subtitle) || '',
      filePath: (s.filePath || '').replace(/\\\\/g, '/')
    });
  });
  chapters.forEach(ch => { ch.slideCount = ch.slides.length; });

  function getChapterForSlide(slideIdx) {
    return chapters.find(ch => slideIdx >= ch.startIndex && slideIdx <= ch.endIndex) || chapters[0] || {
      id: 0, name: 'General', startIndex: 0, endIndex: Math.max(0, TOTAL_SLIDES - 1), slideCount: TOTAL_SLIDES, slides: []
    };
  }

  // Clock & Elapsed Timer
  function updateClock() {
    const el = document.getElementById('clock-display');
    if (el) el.textContent = new Date().toTimeString().split(' ')[0];
  }
  setInterval(updateClock, 1000);
  updateClock();

  function formatTime(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function updateTimerUi() {
    const timerEl = document.getElementById('timerDisplay');
    if (!timerEl) return;
    timerEl.textContent = formatTime(timerSeconds);
    timerEl.style.opacity = timerRunning ? '1' : '0.55';
    if (timerSeconds >= overtimeSeconds) {
      timerEl.className = 'metric-pill-value timer overtime';
    } else if (timerSeconds >= warnSeconds) {
      timerEl.className = 'metric-pill-value timer warning';
    } else {
      timerEl.className = 'metric-pill-value timer';
    }
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (timerRunning) {
        timerSeconds++;
        updateTimerUi();
      }
    }, 1000);
  }

  function toggleTimer() {
    timerRunning = !timerRunning;
    updateTimerUi();
  }

  function resetTimer() {
    timerSeconds = 0;
    timerRunning = true;
    updateTimerUi();
  }

  const timerDisplayEl = document.getElementById('timerDisplay');
  if (timerDisplayEl) {
    timerDisplayEl.addEventListener('click', toggleTimer);
    timerDisplayEl.addEventListener('dblclick', resetTimer);
  }

  // Fit 1280x720 preview decks into their viewport containers
  function fitViewport(viewportId, deckId) {
    const vp = document.getElementById(viewportId);
    const deck = document.getElementById(deckId);
    if (!vp || !deck) return;
    const vw = vp.clientWidth;
    const vh = vp.clientHeight;
    if (vw <= 0 || vh <= 0) return;
    const scale = Math.min(vw / 1280, vh / 720);
    const scaledW = 1280 * scale;
    const scaledH = 720 * scale;
    deck.style.transform = 'scale(' + scale + ')';
    deck.style.left = ((vw - scaledW) / 2) + 'px';
    deck.style.top = ((vh - scaledH) / 2) + 'px';
  }

  function fitAllPreviews() {
    fitViewport('current-viewport', 'deck-current');
    fitViewport('next-viewport', 'deck-next');
  }
  window.addEventListener('resize', fitAllPreviews);

  function toggleMaximize() {
    const on = document.body.classList.toggle('stage-maximized');
    const btn = document.getElementById('btn-maximize');
    const lbl = document.getElementById('maximize-label');
    if (btn) btn.classList.toggle('active', on);
    if (lbl) lbl.textContent = on ? '🗗 Restore (M)' : '⛶ Maximize (M)';
    requestAnimationFrame(fitAllPreviews);
  }

  // Safe DOM construction for speaker notes with [STAGE: ...] cues
  function renderSpokenNotesSafely(container, rawNotes) {
    if (!container) return;
    container.textContent = '';
    if (!rawNotes || !rawNotes.trim()) {
      const empty = document.createElement('span');
      empty.style.color = '#64748b';
      empty.style.fontStyle = 'italic';
      empty.textContent = 'No speaker notes provided for this slide.';
      container.appendChild(empty);
      return;
    }
    const regex = /\[STAGE:\s*(.*?)\]/gi;
    let lastIdx = 0;
    let match;
    while ((match = regex.exec(rawNotes)) !== null) {
      if (match.index > lastIdx) {
        const textBefore = rawNotes.slice(lastIdx, match.index);
        container.appendChild(document.createTextNode(textBefore));
      }
      const cueDiv = document.createElement('div');
      cueDiv.className = 'stage-cue';
      const strong = document.createElement('strong');
      strong.textContent = '🎬 STAGE: ';
      cueDiv.appendChild(strong);
      cueDiv.appendChild(document.createTextNode(match[1]));
      container.appendChild(cueDiv);
      lastIdx = regex.lastIndex;
    }
    if (lastIdx < rawNotes.length) {
      container.appendChild(document.createTextNode(rawNotes.slice(lastIdx)));
    }
  }

  const masterSlides = document.querySelectorAll('#slide-master .slide');
  const originalSlideHtml = Array.from(masterSlides).map(s => s.innerHTML);

  function extractKeyBulletsFromSlide(slideEl) {
    if (!slideEl) return [];
    const bullets = [];
    slideEl.querySelectorAll('li, h3, .metric-label, .callout, .mz-statement, .biz-card-title, .retro-sticky, .retro-champion-topic').forEach(el => {
      const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (txt && txt.length > 4 && bullets.length < 4) {
        bullets.push(txt.slice(0, 120));
      }
    });
    return bullets;
  }

  // ============================================================
  // Change Mode: Inline Slide Edit + Section/Slide Comments + Export .md
  // ============================================================
  const talkSlug = (talkMeta.slug || channelName).replace(/[^a-zA-Z0-9_-]/g, '_');
  const EDITS_STORAGE_KEY = 'slidecraft_presenter_edits_' + talkSlug;
  const EDITABLE_BLOCK_SELECTOR = [
    '.slide-tag',
    '.slide-title',
    '.slide-subtitle',
    '.footer-quote',
    '.metric-value',
    '.metric-label',
    '.metric-desc',
    '.callout',
    '.mz-statement',
    '.mz-layout-header',
    '.mz-col-title',
    '.mz-mega-number',
    '.mz-prompt-card',
    '.biz-eyebrow',
    '.biz-title',
    '.biz-subtitle',
    '.biz-card-title',
    '.biz-kpi-value',
    '.biz-kpi-label',
    '.biz-kpi-delta',
    '.biz-takeaway',
    '.retro-kicker',
    '.retro-title',
    '.retro-subtitle',
    '.retro-zone-title',
    '.retro-sticky',
    '.retro-photo-caption',
    '.retro-champion-topic',
    '.retro-champion-scope',
    '.retro-owner',
    '.retro-votes',
    '.retro-prompt-banner',
    'h1',
    'h2',
    'h3',
    'h4',
    'li',
    'p',
    'td',
    'th'
  ].join(', ');

  const COMMENTABLE_SECTION_SELECTOR = [
    '.card-cyber',
    '.metric-box',
    '.callout',
    '.math-block',
    '.mz-col-card',
    '.mz-left-stage',
    '.mz-img-placeholder',
    '.biz-card',
    '.biz-kpi-card',
    '.biz-takeaway',
    '.retro-zone',
    '.retro-sticky',
    '.retro-photo-frame',
    '.retro-priority-row',
    '.retro-champion-card',
    '.retro-prompt-banner',
    '.slide-header',
    '.slide-footer',
    'table',
    'ul',
    'ol',
    'pre',
    '.grid-2col > div',
    '.grid-3col > div'
  ].join(', ');

  let isEditMode = false;
  let isCommentMode = false;
  let activeCommentSectionTarget = null;
  let slideEditsStore = {};
  let savedPresenterFileHandle = null;
  let savedProjectDirHandle = null;

  const HANDLE_DB_NAME = 'slidecraft_presenter_fs_db';
  const HANDLE_STORE_NAME = 'handles';

  function openHandleDb() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('No IndexedDB'));
      const req = indexedDB.open(HANDLE_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(HANDLE_STORE_NAME)) {
          db.createObjectStore(HANDLE_STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveFsHandle(key, handle) {
    try {
      const db = await openHandleDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(HANDLE_STORE_NAME, 'readwrite');
        tx.objectStore(HANDLE_STORE_NAME).put(handle, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {}
  }

  async function loadFsHandle(key) {
    try {
      const db = await openHandleDb();
      return await new Promise((resolve) => {
        const tx = db.transaction(HANDLE_STORE_NAME, 'readonly');
        const req = tx.objectStore(HANDLE_STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (_) {
      return null;
    }
  }

  async function verifyHandlePermission(handle, readWrite = true) {
    if (!handle) return false;
    try {
      const opts = readWrite ? { mode: 'readwrite' } : {};
      if ((await handle.queryPermission(opts)) === 'granted') return true;
      if ((await handle.requestPermission(opts)) === 'granted') return true;
    } catch (_) {}
    return false;
  }

  function showToast(msg) {
    const t = document.getElementById('save-toast');
    const st = document.getElementById('bottom-status-text');
    if (st) st.textContent = msg;
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  function cleanTextContent(str) {
    return (str || '').replace(/\s+/g, ' ').trim();
  }

  function getElementDescriptor(el, idx) {
    const tag = el.tagName ? el.tagName.toLowerCase() : 'div';
    const clsList = Array.from(el.classList || []).filter(c => c !== 'active');
    const selector = clsList.length > 0 ? (tag + '.' + clsList.join('.')) : tag;
    return { index: idx, selector };
  }

  function getEditableElementsForSlide(slideRoot) {
    if (!slideRoot) return [];
    const results = [];
    const addedSet = new Set();

    function addCandidate(el) {
      if (!el || addedSet.has(el)) return;
      for (const existing of addedSet) {
        if (existing.contains(el)) return;
        if (el.contains(existing)) {
          addedSet.delete(existing);
          const pos = results.indexOf(existing);
          if (pos !== -1) results.splice(pos, 1);
        }
      }
      addedSet.add(el);
      results.push(el);
    }

    Array.from(slideRoot.querySelectorAll(EDITABLE_BLOCK_SELECTOR)).forEach(el => {
      if (el.classList && el.classList.contains('callout') && el.querySelector('p, li, div')) return;
      if (cleanTextContent(el.textContent).length > 0) addCandidate(el);
    });

    Array.from(slideRoot.querySelectorAll('div, span, a, code, pre')).forEach(el => {
      if (el === slideRoot) return;
      for (const existing of addedSet) {
        if (existing === el || existing.contains(el)) return;
      }
      const text = cleanTextContent(el.textContent);
      if (!text) return;
      const hasBlockChild = Boolean(el.querySelector('div, p, ul, ol, li, table, tr, td, th, h1, h2, h3, h4, pre'));
      if (!hasBlockChild) {
        const parent = el.parentElement;
        if (parent && parent !== slideRoot && ['DIV', 'SPAN', 'P', 'LI', 'TD', 'TH', 'A'].includes(parent.tagName)) {
          const parentHasBlock = Boolean(parent.querySelector('div, p, ul, ol, li, table, tr, td, th, h1, h2, h3, h4, pre'));
          if (!parentHasBlock) {
            addCandidate(parent);
            return;
          }
        }
        addCandidate(el);
      }
    });

    results.sort((a, b) => {
      if (a === b) return 0;
      const pos = a.compareDocumentPosition(b);
      return (pos & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
    });
    return results;
  }

  function snapshotEditableElements(slideRoot) {
    return getEditableElementsForSlide(slideRoot).map((el, idx) => {
      const desc = getElementDescriptor(el, idx);
      return {
        index: idx,
        selector: desc.selector,
        text: cleanTextContent(el.textContent),
        html: (el.innerHTML || '').trim()
      };
    });
  }

  const baselineSnapshots = Array.from(masterSlides).map(s => snapshotEditableElements(s));

  function hasSlideAnyEdits(entry) {
    if (!entry) return false;
    const hasChanges = Array.isArray(entry.changes) && entry.changes.length > 0;
    const hasComments = Array.isArray(entry.sectionComments) && entry.sectionComments.length > 0;
    const hasNote = Boolean(entry.trainerNote && entry.trainerNote.trim().length > 0);
    return hasChanges || hasComments || hasNote;
  }

  function updateEditBadges() {
    const editedKeys = Object.keys(slideEditsStore).filter(k => hasSlideAnyEdits(slideEditsStore[k]));
    const count = editedKeys.length;
    const badge = document.getElementById('edit-count-badge');
    if (badge) {
      badge.textContent = String(count);
      badge.classList.toggle('zero', count === 0);
    }
    const revertBtn = document.getElementById('btn-revert-slide');
    if (revertBtn) {
      const curEdited = hasSlideAnyEdits(slideEditsStore[String(current)]);
      revertBtn.style.display = curEdited ? 'inline-flex' : 'none';
    }
  }

  function persistEditsStore() {
    try {
      localStorage.setItem(EDITS_STORAGE_KEY, JSON.stringify(slideEditsStore));
    } catch (_) {}
    updateEditBadges();
  }

  function refreshMetaFromDom(slideIdx) {
    const slideEl = masterSlides[slideIdx];
    const item = slidesData[slideIdx];
    if (!slideEl || !item) return;
    item.meta = item.meta || {};
    const titleEl = slideEl.querySelector('.slide-title');
    const subEl = slideEl.querySelector('.slide-subtitle');
    const footEl = slideEl.querySelector('.footer-quote');
    if (titleEl) item.meta.title = cleanTextContent(titleEl.textContent) || item.meta.title;
    if (subEl) item.meta.subtitle = cleanTextContent(subEl.textContent);
    if (footEl) item.meta.footer = cleanTextContent(footEl.textContent);
    const ch = getChapterForSlide(slideIdx);
    if (ch && ch.slides) {
      const sEntry = ch.slides.find(s => s.index === slideIdx);
      if (sEntry && titleEl) sEntry.title = item.meta.title;
    }
  }

  function loadStoredEdits() {
    try {
      const raw = localStorage.getItem(EDITS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        slideEditsStore = parsed;
        Object.keys(slideEditsStore).forEach(k => {
          const idx = parseInt(k, 10);
          const entry = slideEditsStore[k];
          if (!isNaN(idx) && masterSlides[idx] && entry && entry.currentSlideHtml) {
            masterSlides[idx].innerHTML = entry.currentSlideHtml;
            refreshMetaFromDom(idx);
          }
        });
      }
    } catch (_) {}
  }

  function computeSlideDiffChanges(slideIdx, liveSlideEl) {
    const baseList = baselineSnapshots[slideIdx] || [];
    const currentList = snapshotEditableElements(liveSlideEl);
    const changes = [];
    const maxLen = Math.max(baseList.length, currentList.length);
    for (let i = 0; i < maxLen; i++) {
      const b = baseList[i];
      const c = currentList[i];
      if (!b || !c) continue;
      if (b.text !== c.text || b.html !== c.html) {
        changes.push({
          elementIndex: i + 1,
          selector: c.selector || b.selector,
          beforeText: b.text,
          afterText: c.text,
          beforeHtml: b.html,
          afterHtml: c.html
        });
      }
    }
    return changes;
  }

  function getCommentableSectionsForSlide(slideRoot) {
    if (!slideRoot) return [];
    const results = [];
    const seen = new Set();
    Array.from(slideRoot.querySelectorAll(COMMENTABLE_SECTION_SELECTOR)).forEach(el => {
      if (el === slideRoot || !cleanTextContent(el.textContent)) return;
      if (!seen.has(el)) {
        seen.add(el);
        results.push(el);
      }
    });
    getEditableElementsForSlide(slideRoot).forEach(el => {
      if (!seen.has(el)) {
        seen.add(el);
        results.push(el);
      }
    });
    return results;
  }

  function getCleanMasterHtmlFromLive(liveSlideEl) {
    const clone = liveSlideEl.cloneNode(true);
    clone.querySelectorAll('[contenteditable], [data-commentable], [data-has-comment], [data-section-key]').forEach(el => {
      el.removeAttribute('contenteditable');
      el.removeAttribute('spellcheck');
      el.removeAttribute('data-commentable');
      el.removeAttribute('data-has-comment');
      el.removeAttribute('data-section-key');
    });
    return clone.innerHTML;
  }

  function getSlideMetadataRecord(slideIdx) {
    const item = slidesData[slideIdx] || {};
    const meta = item.meta || {};
    const ch = getChapterForSlide(slideIdx);
    const chSlideObj = (ch && ch.slides) ? ch.slides.find(s => s.index === slideIdx) : null;
    const rawPath = item.filePath || (masterSlides[slideIdx] && masterSlides[slideIdx].getAttribute('data-source-file')) || '';
    return {
      sourceFile: rawPath.replace(/\\\\/g, '/'),
      chapterName: ch ? ch.name : (meta.chapter || 'General'),
      chapterSlide: chSlideObj ? chSlideObj.chapterSlide : (slideIdx + 1),
      chapterTotal: ch ? ch.slideCount : TOTAL_SLIDES,
      slideTitle: meta.title || ('Slide ' + (slideIdx + 1))
    };
  }

  function onCurrentSlideDomMutated(slideIdx, liveSlideEl) {
    const cleanHtml = getCleanMasterHtmlFromLive(liveSlideEl);
    if (masterSlides[slideIdx]) {
      masterSlides[slideIdx].innerHTML = cleanHtml;
    }
    const changes = computeSlideDiffChanges(slideIdx, masterSlides[slideIdx]);
    const existing = slideEditsStore[String(slideIdx)] || {};
    const trainerNote = existing.trainerNote || '';
    const sectionComments = Array.isArray(existing.sectionComments) ? existing.sectionComments : [];
    const rec = getSlideMetadataRecord(slideIdx);

    if (changes.length === 0 && sectionComments.length === 0 && !trainerNote.trim()) {
      delete slideEditsStore[String(slideIdx)];
    } else {
      slideEditsStore[String(slideIdx)] = {
        slideNumber: slideIdx + 1,
        sourceFile: rec.sourceFile,
        chapterName: rec.chapterName,
        chapterSlide: rec.chapterSlide,
        chapterTotal: rec.chapterTotal,
        slideTitle: rec.slideTitle,
        trainerNote: trainerNote,
        sectionComments: sectionComments,
        changes: changes,
        currentSlideHtml: cleanHtml,
        updatedAt: new Date().toISOString()
      };
    }

    refreshMetaFromDom(slideIdx);
    renderNotes(slideIdx);
    persistEditsStore();
    sync.editSlide(slideIdx, cleanHtml);

    const rowEl = document.getElementById('chapter-slide-row-' + slideIdx);
    if (rowEl) {
      rowEl.classList.toggle('edited', Boolean(slideEditsStore[String(slideIdx)]));
      const labelSpan = rowEl.querySelector('.slide-label');
      if (labelSpan && slidesData[slideIdx] && slidesData[slideIdx].meta) {
        labelSpan.textContent = slidesData[slideIdx].meta.title;
      }
    }
  }

  function attachEditableHandlers(liveSlideEl, slideIdx) {
    if (!liveSlideEl) return;
    const nodes = getEditableElementsForSlide(liveSlideEl);
    nodes.forEach((el) => {
      el.setAttribute('contenteditable', isEditMode ? 'true' : 'false');
      el.setAttribute('spellcheck', 'true');
      if (isEditMode) {
        el.addEventListener('input', () => {
          onCurrentSlideDomMutated(slideIdx, liveSlideEl);
        });
      }
    });

    const commentNodes = getCommentableSectionsForSlide(liveSlideEl);
    const slideEntry = slideEditsStore[String(slideIdx)];
    const sectionComments = (slideEntry && Array.isArray(slideEntry.sectionComments)) ? slideEntry.sectionComments : [];

    commentNodes.forEach((el, cIdx) => {
      const desc = getElementDescriptor(el, cIdx);
      const targetText = cleanTextContent(el.textContent).slice(0, 140);
      const sectionKey = desc.selector + '::' + targetText.slice(0, 80);
      el.setAttribute('data-section-key', sectionKey);

      const hasExisting = sectionComments.some(sc => sc.sectionKey === sectionKey);
      if (hasExisting) {
        el.setAttribute('data-has-comment', 'true');
      } else {
        el.removeAttribute('data-has-comment');
      }

      if (isCommentMode) {
        el.setAttribute('data-commentable', 'true');
        el.addEventListener('click', (evt) => {
          if (!isCommentMode) return;
          evt.preventDefault();
          evt.stopPropagation();
          openSectionCommentModal(slideIdx, el, desc.selector, targetText, sectionKey);
        });
      } else {
        el.removeAttribute('data-commentable');
      }
    });
  }

  function onTrainerNoteInput(noteVal) {
    const slideIdx = current;
    const existing = slideEditsStore[String(slideIdx)] || {};
    const rec = getSlideMetadataRecord(slideIdx);
    const changes = existing.changes || computeSlideDiffChanges(slideIdx, masterSlides[slideIdx]);
    const sectionComments = Array.isArray(existing.sectionComments) ? existing.sectionComments : [];
    const cleanHtml = masterSlides[slideIdx] ? masterSlides[slideIdx].innerHTML : '';

    if (changes.length === 0 && sectionComments.length === 0 && !noteVal.trim()) {
      delete slideEditsStore[String(slideIdx)];
    } else {
      slideEditsStore[String(slideIdx)] = {
        slideNumber: slideIdx + 1,
        sourceFile: rec.sourceFile,
        chapterName: rec.chapterName,
        chapterSlide: rec.chapterSlide,
        chapterTotal: rec.chapterTotal,
        slideTitle: rec.slideTitle,
        trainerNote: noteVal,
        sectionComments: sectionComments,
        changes: changes,
        currentSlideHtml: cleanHtml,
        updatedAt: new Date().toISOString()
      };
    }
    const noteInput = document.getElementById('trainer-note-input');
    if (noteInput && noteInput.value !== noteVal) noteInput.value = noteVal;
    const noteBox = document.getElementById('trainer-note-box');
    if (noteBox) noteBox.classList.toggle('has-value', Boolean(noteVal && noteVal.trim()));
    persistEditsStore();
    renderNotes(slideIdx);
    renderChapterList(getChapterForSlide(slideIdx).id);
  }

  function openWholeSlideCommentModal() {
    const slideIdx = current;
    const rec = getSlideMetadataRecord(slideIdx);
    activeCommentSectionTarget = {
      slideIdx,
      isWholeSlide: true,
      selector: 'WHOLE_SLIDE',
      targetText: rec.slideTitle,
      sectionKey: '__WHOLE_SLIDE__'
    };
    const pop = document.getElementById('section-comment-popover');
    const hdr = document.getElementById('section-comment-header-title');
    const preview = document.getElementById('section-comment-target-preview');
    const ta = document.getElementById('section-comment-textarea');
    const delBtn = document.getElementById('btn-delete-section-comment');
    const existingSlide = slideEditsStore[String(slideIdx)];
    const existingNote = (existingSlide && existingSlide.trainerNote) ? existingSlide.trainerNote : '';

    if (hdr) hdr.textContent = '📝 General Comment for Whole Slide';
    if (preview) preview.textContent = 'Whole Slide #' + (slideIdx + 1) + ' — ' + rec.sourceFile + ' ("' + rec.slideTitle + '")';
    if (ta) ta.value = existingNote;
    if (delBtn) delBtn.style.display = existingNote.trim() ? 'inline-flex' : 'none';
    if (pop) {
      pop.classList.add('open');
      setTimeout(() => { if (ta) ta.focus(); }, 20);
    }
  }

  function openSectionCommentModal(slideIdx, el, selector, targetText, sectionKey) {
    activeCommentSectionTarget = { slideIdx, isWholeSlide: false, selector, targetText, sectionKey };
    const pop = document.getElementById('section-comment-popover');
    const hdr = document.getElementById('section-comment-header-title');
    const preview = document.getElementById('section-comment-target-preview');
    const ta = document.getElementById('section-comment-textarea');
    const delBtn = document.getElementById('btn-delete-section-comment');

    const existingSlide = slideEditsStore[String(slideIdx)];
    const existingComments = (existingSlide && Array.isArray(existingSlide.sectionComments)) ? existingSlide.sectionComments : [];
    const found = existingComments.find(sc => sc.sectionKey === sectionKey);

    if (hdr) hdr.textContent = '💬 Comment on Selected Section';
    if (preview) preview.textContent = selector + ' — "' + (targetText || '').slice(0, 90) + '"';
    if (ta) ta.value = found ? found.comment : '';
    if (delBtn) delBtn.style.display = found ? 'inline-flex' : 'none';
    if (pop) {
      pop.classList.add('open');
      setTimeout(() => { if (ta) ta.focus(); }, 20);
    }
  }

  function closeSectionCommentModal() {
    const pop = document.getElementById('section-comment-popover');
    if (pop) pop.classList.remove('open');
    activeCommentSectionTarget = null;
  }

  function saveActiveSectionComment() {
    if (!activeCommentSectionTarget) return;
    const ta = document.getElementById('section-comment-textarea');
    const commentText = ta ? ta.value.trim() : '';

    if (activeCommentSectionTarget.isWholeSlide) {
      onTrainerNoteInput(commentText);
      closeSectionCommentModal();
      showToast(commentText ? 'Whole-slide comment saved' : 'Whole-slide comment removed');
      return;
    }

    if (!commentText) {
      deleteActiveSectionComment();
      return;
    }

    const { slideIdx, selector, targetText, sectionKey } = activeCommentSectionTarget;
    const existing = slideEditsStore[String(slideIdx)] || {};
    const rec = getSlideMetadataRecord(slideIdx);
    const changes = existing.changes || computeSlideDiffChanges(slideIdx, masterSlides[slideIdx]);
    const trainerNote = existing.trainerNote || '';
    const cleanHtml = masterSlides[slideIdx] ? masterSlides[slideIdx].innerHTML : '';
    const sectionComments = Array.isArray(existing.sectionComments) ? [...existing.sectionComments] : [];

    const existingIdx = sectionComments.findIndex(sc => sc.sectionKey === sectionKey);
    if (existingIdx >= 0) {
      sectionComments[existingIdx].comment = commentText;
      sectionComments[existingIdx].updatedAt = new Date().toISOString();
    } else {
      sectionComments.push({
        sectionKey,
        selector,
        targetText,
        comment: commentText,
        createdAt: new Date().toISOString()
      });
    }

    slideEditsStore[String(slideIdx)] = {
      slideNumber: slideIdx + 1,
      sourceFile: rec.sourceFile,
      chapterName: rec.chapterName,
      chapterSlide: rec.chapterSlide,
      chapterTotal: rec.chapterTotal,
      slideTitle: rec.slideTitle,
      trainerNote: trainerNote,
      sectionComments: sectionComments,
      changes: changes,
      currentSlideHtml: cleanHtml,
      updatedAt: new Date().toISOString()
    };

    closeSectionCommentModal();
    persistEditsStore();
    updateState(slideIdx, false);
    showToast('Section comment saved');
  }

  function deleteActiveSectionComment() {
    if (!activeCommentSectionTarget) return;
    if (activeCommentSectionTarget.isWholeSlide) {
      onTrainerNoteInput('');
      closeSectionCommentModal();
      showToast('Whole-slide comment removed');
      return;
    }
    const { slideIdx, sectionKey } = activeCommentSectionTarget;
    const existing = slideEditsStore[String(slideIdx)];
    if (existing && Array.isArray(existing.sectionComments)) {
      existing.sectionComments = existing.sectionComments.filter(sc => sc.sectionKey !== sectionKey);
      if (!hasSlideAnyEdits(existing)) {
        delete slideEditsStore[String(slideIdx)];
      }
    }
    closeSectionCommentModal();
    persistEditsStore();
    updateState(slideIdx, false);
  }

  function removeSectionCommentByIndex(slideIdx, cIdx) {
    const existing = slideEditsStore[String(slideIdx)];
    if (!existing || !Array.isArray(existing.sectionComments)) return;
    existing.sectionComments.splice(cIdx, 1);
    if (!hasSlideAnyEdits(existing)) {
      delete slideEditsStore[String(slideIdx)];
    }
    persistEditsStore();
    updateState(slideIdx, false);
  }

  function toggleEditMode(forceState) {
    isEditMode = typeof forceState === 'boolean' ? forceState : !isEditMode;
    if (isEditMode && isCommentMode) {
      isCommentMode = false;
      closeSectionCommentModal();
    }
    syncModeUi();
  }

  function toggleCommentMode(forceState) {
    isCommentMode = typeof forceState === 'boolean' ? forceState : !isCommentMode;
    if (isCommentMode && isEditMode) {
      isEditMode = false;
    }
    if (!isCommentMode) {
      closeSectionCommentModal();
    }
    syncModeUi();
  }

  function syncModeUi() {
    const editBtn = document.getElementById('btn-edit-mode');
    const editLbl = document.getElementById('edit-mode-label');
    const commentBtn = document.getElementById('btn-comment-mode');
    const commentLbl = document.getElementById('comment-mode-label');
    const deckCur = document.getElementById('deck-current');
    const card = document.getElementById('current-slide-card');
    const headerLbl = document.getElementById('current-card-header-label');
    const statusText = document.getElementById('bottom-status-text');

    if (editBtn) editBtn.classList.toggle('btn-edit-active', isEditMode);
    if (editLbl) editLbl.textContent = isEditMode ? '✏️ Editing Active (E)' : '✏️ Edit Text (E)';
    if (commentBtn) commentBtn.classList.toggle('btn-comment-active', isCommentMode);
    if (commentLbl) commentLbl.textContent = isCommentMode ? '💬 Commenting (C)' : '💬 Comment Section (C)';

    if (deckCur) {
      deckCur.classList.toggle('edit-active', isEditMode);
      deckCur.classList.toggle('comment-active', isCommentMode);
    }
    if (card) {
      card.classList.toggle('editing-mode', isEditMode);
      card.classList.toggle('commenting-mode', isCommentMode);
    }
    if (headerLbl) {
      if (isEditMode) {
        headerLbl.textContent = '✏️ EDIT MODE — Click any text on slide to edit live';
      } else if (isCommentMode) {
        headerLbl.textContent = '💬 COMMENT MODE — Click any card or section on slide to attach a change comment';
      } else {
        headerLbl.textContent = 'LIVE ON PROJECTOR (Current Slide)';
      }
    }
    if (statusText) {
      if (isEditMode) {
        statusText.textContent = 'EDIT MODE ACTIVE • Click slide text to edit • Changes sync live to Audience & localStorage';
      } else if (isCommentMode) {
        statusText.textContent = 'COMMENT MODE ACTIVE • Click any card/section on the slide to add a change comment';
      } else {
        statusText.textContent = 'SlideCraft Presenter Cockpit • Dual-Screen Sync Ready';
      }
    }

    fitAllPreviews();
    const liveSlide = deckCur ? deckCur.querySelector('.slide') : null;
    if (liveSlide) {
      attachEditableHandlers(liveSlide, current);
    }
  }

  function revertCurrentSlide() {
    const idx = current;
    if (!slideEditsStore[String(idx)]) return;
    if (masterSlides[idx] && originalSlideHtml[idx] !== undefined) {
      masterSlides[idx].innerHTML = originalSlideHtml[idx];
    }
    delete slideEditsStore[String(idx)];
    refreshMetaFromDom(idx);
    persistEditsStore();
    sync.editSlide(idx, originalSlideHtml[idx]);
    updateState(idx, false);
    showToast('Reverted slide #' + (idx + 1));
  }

  function clearAllEdits() {
    const keys = Object.keys(slideEditsStore);
    if (keys.length === 0) return;
    if (!confirm('Revert all ' + keys.length + ' edited slide(s) back to original state?')) return;
    keys.forEach(k => {
      const idx = parseInt(k, 10);
      if (!isNaN(idx) && masterSlides[idx] && originalSlideHtml[idx] !== undefined) {
        masterSlides[idx].innerHTML = originalSlideHtml[idx];
        refreshMetaFromDom(idx);
        sync.editSlide(idx, originalSlideHtml[idx]);
      }
    });
    slideEditsStore = {};
    persistEditsStore();
    updateState(current, false);
    showToast('Cleared all slide edits');
  }

  function buildUnifiedEditsMarkdown() {
    const keys = Object.keys(slideEditsStore)
      .map(k => parseInt(k, 10))
      .filter(k => !isNaN(k))
      .sort((a, b) => a - b);

    const BT = String.fromCharCode(96);
    const NL = String.fromCharCode(10);
    const nowIso = new Date().toISOString();
    const talkName = talkMeta.slug || 'talk';
    const lines = [
      '---',
      'schema: slidecraft-slide-edits/v1',
      'talk: ' + talkName,
      'exported_at: ' + nowIso,
      'total_slides_edited: ' + keys.length,
      '---',
      '',
      '# SlideCraft Presenter Slide Edits',
      '',
      '> **How to apply**: Run ' + BT + '/apply-slide-edits' + BT + ' with this Markdown file attached to apply all changes back to ' + BT + 'talks/' + talkName + '/slides/**/*.md' + BT + ' and regenerate ' + BT + 'dist/' + talkName + '/' + BT + '.',
      ''
    ];

    if (keys.length === 0) {
      lines.push('_No slide edits recorded yet._');
      return lines.join(NL);
    }

    keys.forEach((slideIdx, entryIdx) => {
      const item = slideEditsStore[String(slideIdx)];
      if (!item) return;
      const changes = item.changes || [];
      const sectionComments = Array.isArray(item.sectionComments) ? item.sectionComments : [];
      const note = (item.trainerNote || '').trim();
      if (changes.length === 0 && sectionComments.length === 0 && !note) return;

      lines.push('## ' + (entryIdx + 1) + '. ' + BT + item.sourceFile + BT + ' — Slide ' + item.chapterSlide + ' of ' + item.chapterTotal + ' (' + BT + '#slide-' + item.slideNumber + BT + ')');
      lines.push('- **Source File**: ' + BT + item.sourceFile + BT);
      lines.push('- **Chapter**: ' + item.chapterName);
      lines.push('- **Slide in Chapter**: ' + item.chapterSlide + ' of ' + item.chapterTotal + ' (Global ' + BT + '#slide-' + item.slideNumber + BT + ')');
      lines.push('- **Slide Title**: ' + item.slideTitle);
      lines.push('');

      if (note) {
        lines.push('### Whole-Slide Comment (General Change Request)');
        lines.push('- ' + note);
        lines.push('');
      }

      if (changes.length > 0) {
        lines.push('### Element Changes');
        changes.forEach((ch, cIdx) => {
          lines.push((cIdx + 1) + '. **' + BT + ch.selector + BT + '** (editable #' + ch.elementIndex + ')');
          lines.push('   - **Before (text)**: ' + BT + ch.beforeText.split(BT).join("'") + BT);
          lines.push('   - **After (text)**: ' + BT + ch.afterText.split(BT).join("'") + BT);
          if (ch.beforeHtml !== ch.beforeText || ch.afterHtml !== ch.afterText) {
            lines.push('   - **Before (HTML)**: ' + BT + ch.beforeHtml.split(BT).join("'") + BT);
            lines.push('   - **After (HTML)**: ' + BT + ch.afterHtml.split(BT).join("'") + BT);
          }
        });
        lines.push('');
      }

      if (sectionComments.length > 0) {
        lines.push('### Section Comments (Requested Changes)');
        sectionComments.forEach((sc, sIdx) => {
          lines.push((sIdx + 1) + '. **Target Section**: ' + BT + sc.selector + BT);
          lines.push('   - **Section Text Excerpt**: ' + BT + (sc.targetText || '').split(BT).join("'") + BT);
          lines.push('   - **Requested Change / Comment**: ' + sc.comment);
        });
        lines.push('');
      }
    });

    return lines.join(NL);
  }

  function getFormattedDateTimeStamp() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      '_' + pad(d.getHours()) + '-' + pad(d.getMinutes()) + '-' + pad(d.getSeconds());
  }

  async function ensureDirectoryHandle() {
    if (!savedProjectDirHandle) {
      savedProjectDirHandle = await loadFsHandle('presenter_dir_handle');
    }
    if (savedProjectDirHandle && (await verifyHandlePermission(savedProjectDirHandle, true))) {
      return savedProjectDirHandle;
    }
    if ('showDirectoryPicker' in window) {
      try {
        savedProjectDirHandle = await window.showDirectoryPicker({
          id: 'slidecraft_dist_dir',
          mode: 'readwrite'
        });
        await saveFsHandle('presenter_dir_handle', savedProjectDirHandle);
        return savedProjectDirHandle;
      } catch (err) {
        if (err && err.name === 'AbortError') return null;
      }
    }
    return null;
  }

  async function exportEditsMarkdown() {
    const mdContent = buildUnifiedEditsMarkdown();
    const stamp = getFormattedDateTimeStamp();
    const fileName = 'slide-edits-' + stamp + '.md';

    const dirHandle = await ensureDirectoryHandle();
    if (dirHandle) {
      try {
        const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(mdContent);
        await writable.close();
        showToast('Saved ' + fileName + ' directly in ' + dirHandle.name + '/');
        return;
      } catch (_) {}
    }

    const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Downloaded ' + fileName);
  }

  async function saveUpdatedHtmlFile() {
    const deckCur = document.getElementById('deck-current');
    const deckNext = document.getElementById('deck-next');
    const curBackup = deckCur ? deckCur.innerHTML : '';
    const nextBackup = deckNext ? deckNext.innerHTML : '';
    if (deckCur) deckCur.innerHTML = '';
    if (deckNext) deckNext.innerHTML = '';

    const fullHtml = '\ufeff<!DOCTYPE html>\n' + document.documentElement.outerHTML;

    if (deckCur) deckCur.innerHTML = curBackup;
    if (deckNext) deckNext.innerHTML = nextBackup;
    const liveSlide = deckCur ? deckCur.querySelector('.slide') : null;
    if (liveSlide) attachEditableHandlers(liveSlide, current);

    const currentFileName = decodeURIComponent((location.pathname.split('/').pop() || 'presenter.html'));

    const dirHandle = await ensureDirectoryHandle();
    if (dirHandle) {
      try {
        const fileHandle = await dirHandle.getFileHandle(currentFileName, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(fullHtml);
        await writable.close();
        showToast('Saved directly to ' + currentFileName);
        return;
      } catch (_) {}
    }

    if (!savedPresenterFileHandle) {
      savedPresenterFileHandle = await loadFsHandle('presenter_html_handle');
    }
    if (savedPresenterFileHandle && (await verifyHandlePermission(savedPresenterFileHandle, true))) {
      try {
        const writable = await savedPresenterFileHandle.createWritable();
        await writable.write(fullHtml);
        await writable.close();
        showToast('Saved directly to ' + (savedPresenterFileHandle.name || currentFileName));
        return;
      } catch (_) {
        savedPresenterFileHandle = null;
      }
    }

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Downloaded ' + currentFileName);
  }

  // Render Speaker Notes + Section Comments + Next Slide Talking Points
  function renderNotes(slideIdx) {
    const slide = slidesData[slideIdx] || {};
    const meta = slide.meta || {};
    const notesContentEl = document.getElementById('notesContent');
    const chBadge = document.getElementById('notes-chapter-badge');
    if (chBadge) chBadge.textContent = meta.chapter || 'Slide ' + (slideIdx + 1);
    renderSpokenNotesSafely(notesContentEl, slide.notes || '');

    // Render any recorded comments on this slide
    const commentsContainer = document.getElementById('slide-comments-container');
    const commentsListEl = document.getElementById('slide-comments-list');
    const slideEntry = slideEditsStore[String(slideIdx)] || null;
    const generalSlideComment = (slideEntry && slideEntry.trainerNote) ? slideEntry.trainerNote.trim() : '';
    const sectionComments = (slideEntry && Array.isArray(slideEntry.sectionComments)) ? slideEntry.sectionComments : [];

    if (commentsContainer && commentsListEl) {
      commentsListEl.textContent = '';
      if (generalSlideComment || sectionComments.length > 0) {
        commentsContainer.style.display = 'block';
        if (generalSlideComment) {
          const wholeChip = document.createElement('div');
          wholeChip.className = 'slide-comment-chip';
          wholeChip.style.borderLeftColor = '#00f0ff';
          wholeChip.style.background = 'rgba(0, 240, 255, 0.1)';
          const bodyDiv = document.createElement('div');
          bodyDiv.style.flex = '1';
          bodyDiv.style.cursor = 'pointer';
          bodyDiv.onclick = openWholeSlideCommentModal;
          const hdrDiv = document.createElement('div');
          hdrDiv.style.fontFamily = "'JetBrains Mono', monospace";
          hdrDiv.style.fontSize = '10.5px';
          hdrDiv.style.color = '#00f0ff';
          hdrDiv.style.fontWeight = '700';
          hdrDiv.textContent = 'WHOLE SLIDE COMMENT';
          const txtDiv = document.createElement('div');
          txtDiv.textContent = generalSlideComment;
          bodyDiv.appendChild(hdrDiv);
          bodyDiv.appendChild(txtDiv);
          const delBtn = document.createElement('button');
          delBtn.className = 'chip-del';
          delBtn.textContent = '✕';
          delBtn.onclick = () => onTrainerNoteInput('');
          wholeChip.appendChild(bodyDiv);
          wholeChip.appendChild(delBtn);
          commentsListEl.appendChild(wholeChip);
        }
        sectionComments.forEach((sc, cIdx) => {
          const chip = document.createElement('div');
          chip.className = 'slide-comment-chip';
          const bodyDiv = document.createElement('div');
          bodyDiv.style.flex = '1';
          const hdrDiv = document.createElement('div');
          hdrDiv.style.fontFamily = "'JetBrains Mono', monospace";
          hdrDiv.style.fontSize = '10.5px';
          hdrDiv.style.color = '#94a3b8';
          hdrDiv.textContent = sc.selector + ' — "' + (sc.targetText || '').slice(0, 60) + '"';
          const txtDiv = document.createElement('div');
          txtDiv.textContent = sc.comment;
          bodyDiv.appendChild(hdrDiv);
          bodyDiv.appendChild(txtDiv);
          const delBtn = document.createElement('button');
          delBtn.className = 'chip-del';
          delBtn.textContent = '✕';
          delBtn.onclick = () => removeSectionCommentByIndex(slideIdx, cIdx);
          chip.appendChild(bodyDiv);
          chip.appendChild(delBtn);
          commentsListEl.appendChild(chip);
        });
      } else {
        commentsContainer.style.display = 'none';
      }
    }

    // Next Slide Notes
    const isAtEnd = slideIdx >= TOTAL_SLIDES - 1;
    const nextIdx = Math.min(TOTAL_SLIDES - 1, slideIdx + 1);
    const nextSlide = slidesData[nextIdx] || {};
    const nextMeta = nextSlide.meta || {};
    const nextTitleEl = document.getElementById('next-note-title');
    const nextSubEl = document.getElementById('next-note-subtitle');
    const nextBulletsEl = document.getElementById('next-note-bullets');

    if (nextTitleEl) {
      nextTitleEl.textContent = isAtEnd ? 'End of Presentation' : (nextMeta.title || ('Slide ' + (nextIdx + 1)));
    }
    if (nextSubEl) {
      nextSubEl.textContent = isAtEnd ? 'Final slide is currently on screen.' : (nextMeta.subtitle || '');
    }
    if (nextBulletsEl) {
      nextBulletsEl.textContent = '';
      if (isAtEnd) {
        const li = document.createElement('li');
        li.textContent = 'Open the floor for Q&A or jump to a chapter on the left.';
        nextBulletsEl.appendChild(li);
      } else {
        const bullets = extractKeyBulletsFromSlide(masterSlides[nextIdx]);
        if (bullets.length > 0) {
          bullets.forEach(b => {
            const li = document.createElement('li');
            li.textContent = b;
            nextBulletsEl.appendChild(li);
          });
        } else {
          const li = document.createElement('li');
          li.textContent = nextMeta.footer || 'Transition to upcoming section.';
          nextBulletsEl.appendChild(li);
        }
      }
    }
  }

  function renderChapterList(chIdx) {
    const ch = chapters[chIdx] || chapters[0];
    if (!ch) return;
    currentViewChapterIdx = ch.id;

    const sel = document.getElementById('chapter-select');
    if (sel) sel.value = String(ch.id);
    const countBadge = document.getElementById('chapter-slide-count-badge');
    if (countBadge) countBadge.textContent = ch.slideCount + (ch.slideCount === 1 ? ' Slide' : ' Slides');

    const inChapter = current >= ch.startIndex && current <= ch.endIndex;
    let pos = 1;
    let pct = 0;
    if (inChapter) {
      pos = (current - ch.startIndex) + 1;
      pct = Math.round((pos / ch.slideCount) * 100);
    } else if (current > ch.endIndex) {
      pos = ch.slideCount;
      pct = 100;
    }
    const progTxt = document.getElementById('chapter-progress-text');
    const progPct = document.getElementById('chapter-progress-pct');
    const progFill = document.getElementById('chapter-progress-fill');
    if (progTxt) progTxt.textContent = 'Slide ' + pos + ' of ' + ch.slideCount;
    if (progPct) progPct.textContent = pct + '%';
    if (progFill) progFill.style.width = pct + '%';

    const list = document.getElementById('chapter-slide-list');
    if (!list) return;
    list.textContent = '';

    ch.slides.forEach(s => {
      const item = document.createElement('div');
      const isActive = s.index === current;
      const isDone = s.index < current;
      const isEdited = Boolean(slideEditsStore[String(s.index)]);
      item.className = 'chapter-slide-item' + (isActive ? ' active' : '') + (isDone ? ' done' : '') + (isEdited ? ' edited' : '');
      item.id = 'chapter-slide-row-' + s.index;

      const numSpan = document.createElement('span');
      numSpan.className = 'num-badge';
      numSpan.textContent = String(s.slideNum);

      const lblSpan = document.createElement('span');
      lblSpan.className = 'slide-label';
      lblSpan.title = s.title;
      lblSpan.textContent = s.title;

      item.appendChild(numSpan);
      item.appendChild(lblSpan);

      if (isEdited) {
        const dot = document.createElement('span');
        dot.className = 'edited-dot';
        dot.title = 'Edited in Presenter Mode';
        item.appendChild(dot);
      }

      item.addEventListener('click', () => updateState(s.index, true));
      list.appendChild(item);
    });

    const activeRow = document.getElementById('chapter-slide-row-' + current);
    if (activeRow) {
      activeRow.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  function initChapterDropdown() {
    const sel = document.getElementById('chapter-select');
    if (!sel) return;
    sel.textContent = '';
    chapters.forEach(ch => {
      const opt = document.createElement('option');
      opt.value = String(ch.id);
      opt.textContent = ch.name + ' (' + ch.slideCount + (ch.slideCount === 1 ? ' slide)' : ' slides)');
      sel.appendChild(opt);
    });
  }

  function onChapterSelect(chIdx) {
    const ch = chapters[parseInt(chIdx, 10)];
    if (ch) updateState(ch.startIndex, true);
  }

  function jumpChapter(dir) {
    const nextChIdx = Math.max(0, Math.min(chapters.length - 1, currentViewChapterIdx + dir));
    onChapterSelect(nextChIdx);
  }

  function updateState(idx, broadcast = true) {
    if (TOTAL_SLIDES === 0) return;
    current = Math.max(0, Math.min(TOTAL_SLIDES - 1, idx));
    const isAtEnd = current >= TOTAL_SLIDES - 1;
    const nextIdx = Math.min(TOTAL_SLIDES - 1, current + 1);
    const activeCh = getChapterForSlide(current);
    const rec = getSlideMetadataRecord(current);

    const counterEl = document.getElementById('slideCounter');
    if (counterEl) counterEl.textContent = (current + 1) + ' / ' + TOTAL_SLIDES;

    const topModLbl = document.getElementById('top-mod-label');
    if (topModLbl) topModLbl.textContent = activeCh.name;

    const curIdTag = document.getElementById('current-id-tag');
    if (curIdTag) curIdTag.textContent = '#slide-' + (current + 1);

    const srcTag = document.getElementById('current-source-tag');
    if (srcTag) {
      srcTag.textContent = (rec.sourceFile || 'slide-' + (current + 1)) + ' (' + rec.chapterSlide + '/' + rec.chapterTotal + ')';
    }

    const noteInput = document.getElementById('trainer-note-input');
    const noteBox = document.getElementById('trainer-note-box');
    const stored = slideEditsStore[String(current)];
    const storedNote = (stored && stored.trainerNote) ? stored.trainerNote : '';
    if (noteInput) noteInput.value = storedNote;
    if (noteBox) noteBox.classList.toggle('has-value', Boolean(storedNote.trim()));

    const nextIdTag = document.getElementById('next-id-tag');
    if (nextIdTag) nextIdTag.textContent = isAtEnd ? 'End of Talk' : ('#slide-' + (nextIdx + 1));

    const deckCur = document.getElementById('deck-current');
    const deckNext = document.getElementById('deck-next');

    if (deckCur && masterSlides[current]) {
      deckCur.textContent = '';
      const cloneCur = masterSlides[current].cloneNode(true);
      cloneCur.classList.add('active');
      deckCur.appendChild(cloneCur);
      attachEditableHandlers(cloneCur, current);
    }

    if (deckNext) {
      deckNext.textContent = '';
      if (isAtEnd) {
        const endSlide = document.createElement('section');
        endSlide.className = 'slide active';
        endSlide.style.justifyContent = 'center';
        endSlide.style.alignItems = 'center';
        endSlide.style.textAlign = 'center';
        const badge = document.createElement('div');
        badge.className = 'slide-tag';
        badge.textContent = 'End of Talk';
        const h2 = document.createElement('h2');
        h2.className = 'slide-title';
        h2.textContent = 'Final Slide Reached';
        endSlide.appendChild(badge);
        endSlide.appendChild(h2);
        deckNext.appendChild(endSlide);
      } else if (masterSlides[nextIdx]) {
        const cloneNext = masterSlides[nextIdx].cloneNode(true);
        cloneNext.classList.add('active');
        deckNext.appendChild(cloneNext);
      }
    }

    fitAllPreviews();
    updateEditBadges();
    renderNotes(current);
    renderChapterList(activeCh.id);

    if (broadcast) {
      sync.navigate(current);
    }
  }

  function navigate(delta) {
    updateState(Math.max(0, Math.min(TOTAL_SLIDES - 1, current + delta)), true);
  }

  function toggleBlank() {
    isBlank = !isBlank;
    const btn = document.getElementById('btn-blank');
    if (btn) {
      btn.classList.toggle('btn-danger', isBlank);
      btn.textContent = isBlank ? '👁️ Unblank (B)' : '👁️‍🗨️ Blank (B)';
    }
    sync.toggleBlank(isBlank);
  }

  function openAudienceWindow() {
    if (audienceWindow && !audienceWindow.closed) {
      audienceWindow.focus();
      return;
    }
    audienceWindow = window.open('audience.html', 'slidecraft_audience_win', 'width=1280,height=720,menubar=no,toolbar=no,location=no');
  }

  // Wake Lock API + silent WebM fallback
  let wakeLock = null;
  let fallbackVideo = null;
  let keepAwakeEnabled = true;

  function updateWakeUI(active) {
    const el = document.getElementById('wake-indicator');
    const txt = document.getElementById('wake-text');
    if (!el || !txt) return;
    el.classList.toggle('off', !active);
    txt.textContent = active ? 'Awake' : 'Sleep OK';
  }

  async function requestWakeLock() {
    if (!keepAwakeEnabled) return;
    if ('wakeLock' in navigator) {
      try {
        wakeLock = await navigator.wakeLock.request('screen');
        updateWakeUI(true);
        return;
      } catch (_) {}
    }
    try {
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
      }
      await fallbackVideo.play();
      updateWakeUI(true);
    } catch (_) {
      updateWakeUI(false);
    }
  }

  function toggleWakeLock() {
    keepAwakeEnabled = !keepAwakeEnabled;
    if (keepAwakeEnabled) {
      requestWakeLock();
    } else {
      if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
      if (fallbackVideo) fallbackVideo.pause();
      updateWakeUI(false);
    }
  }

  // Expose UI handlers for inline button attributes
  window.toggleMaximize = toggleMaximize;
  window.toggleEditMode = toggleEditMode;
  window.toggleCommentMode = toggleCommentMode;
  window.openWholeSlideCommentModal = openWholeSlideCommentModal;
  window.closeSectionCommentModal = closeSectionCommentModal;
  window.saveActiveSectionComment = saveActiveSectionComment;
  window.deleteActiveSectionComment = deleteActiveSectionComment;
  window.onTrainerNoteInput = onTrainerNoteInput;
  window.revertCurrentSlide = revertCurrentSlide;
  window.clearAllEdits = clearAllEdits;
  window.saveUpdatedHtmlFile = saveUpdatedHtmlFile;
  window.exportEditsMarkdown = exportEditsMarkdown;
  window.openAudienceWindow = openAudienceWindow;
  window.toggleBlank = toggleBlank;
  window.onChapterSelect = onChapterSelect;
  window.jumpChapter = jumpChapter;
  window.navigate = navigate;
  window.toggleWakeLock = toggleWakeLock;

  sync.onMessage((msg) => {
    if (!msg) return;
    if (msg.type === 'SLIDE_CHANGE' && typeof msg.index === 'number' && msg.index !== current) {
      updateState(msg.index, false);
    } else if (msg.type === 'BLANK_TOGGLE' && typeof msg.active === 'boolean') {
      isBlank = msg.active;
      const btn = document.getElementById('btn-blank');
      if (btn) {
        btn.classList.toggle('btn-danger', isBlank);
        btn.textContent = isBlank ? '👁️ Unblank (B)' : '👁️‍🗨️ Blank (B)';
      }
    } else if (msg.type === 'STATE_REQUEST') {
      sync.replyState(current, isBlank);
      const curEdited = slideEditsStore[String(current)];
      if (curEdited && curEdited.currentSlideHtml) {
        sync.editSlide(current, curEdited.currentSlideHtml);
      }
    }
  });

  window.addEventListener('keydown', (e) => {
    const activeEl = document.activeElement;
    const isTyping = activeEl && (
      activeEl.isContentEditable ||
      activeEl.tagName === 'INPUT' ||
      activeEl.tagName === 'TEXTAREA' ||
      activeEl.tagName === 'SELECT'
    );
    if (isTyping) {
      if (e.key === 'Escape') {
        if (activeEl.id === 'section-comment-textarea') {
          closeSectionCommentModal();
        } else {
          activeEl.blur();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && activeEl.id === 'section-comment-textarea') {
        e.preventDefault();
        saveActiveSectionComment();
      }
      return;
    }

    if (e.key === 'Escape' && activeCommentSectionTarget) {
      closeSectionCommentModal();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      saveUpdatedHtmlFile();
      return;
    }

    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      navigate(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      navigate(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      updateState(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      updateState(TOTAL_SLIDES - 1, true);
    } else if (e.key.toLowerCase() === 'e') {
      e.preventDefault();
      toggleEditMode();
    } else if (e.key.toLowerCase() === 'c') {
      e.preventDefault();
      toggleCommentMode();
    } else if (e.key.toLowerCase() === 'g') {
      e.preventDefault();
      openWholeSlideCommentModal();
    } else if (e.key.toLowerCase() === 'm') {
      e.preventDefault();
      toggleMaximize();
    } else if (e.key.toLowerCase() === 'b' || e.key === '.') {
      e.preventDefault();
      toggleBlank();
    } else if (e.key.toLowerCase() === 't') {
      e.preventDefault();
      toggleTimer();
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      resetTimer();
    }
  });

  window.addEventListener('DOMContentLoaded', () => {
    initChapterDropdown();
    loadStoredEdits();
    updateState(0, true);
    startTimer();
    requestWakeLock();
  });
})();
