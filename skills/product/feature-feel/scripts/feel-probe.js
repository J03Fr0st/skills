/*
 * feel-probe: records what an input did to the page, for a feel review.
 *
 * Use: run this whole file in the page (console, or a browser tool's script
 * injection), use the feature, then call feelProbe.report(). Call
 * feelProbe.reset() between passes and feelProbe.stop() when finished. A full
 * page load removes it; inject it again.
 *
 * Per input (pointer press, or key press except a lone modifier):
 *   reactMs     input to the first frame after a DOM change or a CSS
 *               transition/animation start; null if none came within 2 s or
 *               before the next input
 *   shift       layout-shift score (Chromium only, null elsewhere), including
 *               shifts soon after input that the CLS metric excludes
 *   focusLost   focus was on a control, then fell back to the page for 100 ms
 *
 * Limits: text appearing in a native field, and an instant :active/:hover
 * style with no transition, are not seen, so a null is a prompt to look, not
 * proof of silence. A change unrelated to the input (a clock, a poll) can be
 * credited to it. Shadow roots, iframes, canvas, and sound are not observed.
 * It stores no typed text and sends nothing.
 */
(() => {
  if (window.feelProbe) window.feelProbe.stop();
  const WINDOW_MS = 2000;
  const canShift = (PerformanceObserver.supportedEntryTypes || []).includes('layout-shift');
  let rows = [];
  let current = null;

  const CONTROL = 'button,a[href],input,select,textarea,summary,[role="button"],[tabindex],[contenteditable]';
  const name = (el) => {
    const control = el instanceof Element ? el.closest(CONTROL) : null;
    if (!control) return 'page';
    const typed = control.matches('input,select,textarea,[contenteditable]');
    const label = control.getAttribute('aria-label') || (typed ? control.id : control.textContent.trim().slice(0, 30));
    return `${control.tagName.toLowerCase()}${label ? ` "${label}"` : ''}`;
  };
  const isPage = (el) => !el || el === document.body || el === document.documentElement;

  const reacted = () => {
    const row = current;
    if (!row || row.reactMs !== null || row.waiting) return;
    if (performance.now() - row.at > WINDOW_MS) return;
    row.waiting = true;
    requestAnimationFrame(() => { row.reactMs = Math.round(performance.now() - row.at); });
  };
  const checkFocus = () => {
    const row = current;
    if (!row || performance.now() - row.at > WINDOW_MS) return;
    if (!isPage(document.activeElement)) { row.hadFocus = true; return; }
    // Allow the page a moment to restore focus itself before calling it lost.
    if (row.hadFocus) setTimeout(() => { if (isPage(document.activeElement)) row.focusLost = true; }, 100);
  };
  const onInput = (event) => {
    if (event.type === 'keydown' && (event.repeat || ['Shift', 'Control', 'Alt', 'Meta'].includes(event.key))) return;
    const key = event.type === 'keydown' ? (event.key.length === 1 ? 'character' : event.key) : 'press';
    current = {
      at: event.timeStamp, input: key, on: name(event.target), reactMs: null,
      shift: canShift ? 0 : null, focusLost: false,
      hadFocus: event.type === 'keydown' ? !isPage(document.activeElement) : name(event.target) !== 'page',
    };
    rows.push(current);
  };

  const mutations = new MutationObserver(() => { reacted(); checkFocus(); });
  mutations.observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
  const shifts = canShift ? new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      const row = rows.findLast((r) => r.at <= entry.startTime);
      if (row && entry.startTime - row.at <= WINDOW_MS) row.shift += entry.value;
    }
  }) : null;
  shifts?.observe({ type: 'layout-shift' });

  const listeners = [
    ['pointerdown', onInput], ['keydown', onInput], ['transitionrun', reacted],
    ['animationstart', reacted], ['focusin', checkFocus], ['focusout', () => setTimeout(checkFocus, 0)],
  ];
  for (const [type, fn] of listeners) addEventListener(type, fn, { capture: true, passive: true });

  window.feelProbe = {
    report: () => rows.map(({ input, on, reactMs, shift, focusLost }) => ({
      input, on, reactMs, shift: shift === null ? null : Number(shift.toFixed(4)), focusLost,
    })),
    reset: () => { rows = []; current = null; },
    stop: () => {
      mutations.disconnect();
      shifts?.disconnect();
      for (const [type, fn] of listeners) removeEventListener(type, fn, { capture: true });
      delete window.feelProbe;
    },
  };
})();
