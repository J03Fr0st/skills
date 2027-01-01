/*
 * feel-probe: records signals following an input, for a feel review.
 *
 * Use: run this whole file in the page (console, or a browser tool's script
 * injection), use the feature, then call feelProbe.report(). Call
 * feelProbe.reset() between passes and feelProbe.stop() when finished. A full
 * page load removes it; inject it again.
 *
 * Optional: feelProbe.watch(document.querySelector('#list')) before input.
 * Choose a stable ancestor of the feedback. Only reaction signals are scoped.
 * Inputs, shifts and focus stay page-wide. watch(document) restores defaults.
 *
 * Per input (pointer press, or key press except a lone modifier):
 *   reactMs     input to a pre-paint callback after a DOM change or a CSS
 *               transition/animation start; null if none came within 2 s or
 *               before the next input
 *   shift       layout-shift score (Chromium only, null elsewhere), including
 *               shifts soon after input that the CLS metric excludes
 *   focusLost   focus was on a control, then fell back to the page for 100 ms
 *
 * Limits: text appearing in a native field, and an instant :active/:hover
 * style with no transition, are not seen, so a null is a prompt to look, not
 * proof of silence. A change unrelated to the input (a clock, a poll) can be
 * credited to it. Even hidden changes count. This cannot prove a paint,
 * causality, or readiness. Rapid inputs can misattribute delayed responses.
 * Shadow roots, iframes, canvas, and sound are not observed.
 * It stores no typed text and sends nothing.
 */
(() => {
  if (window.feelProbe) window.feelProbe.stop();
  const WINDOW_MS = 2000;
  const canShift = (window.PerformanceObserver?.supportedEntryTypes || []).includes('layout-shift');
  let root = document;
  let rows = [];
  let current = null;

  const CONTROL = 'button,a[href],input,select,textarea,summary,[role="button"],[tabindex],[contenteditable]';
  const name = (el) => {
    // Control labels, IDs and editable content can contain user data.
    const control = el instanceof Element ? el.closest(CONTROL) : null;
    return control ? control.tagName.toLowerCase() : 'page';
  };
  const isPage = (el) => !el || el === document.body || el === document.documentElement;

  const reacted = () => {
    const row = current;
    if (!row || row.reactMs !== null || row.waiting) return;
    if (performance.now() - row.at > WINDOW_MS) return;
    row.waiting = true;
    requestAnimationFrame(() => {
      const elapsed = performance.now() - row.at;
      if (row === current && elapsed <= WINDOW_MS) row.reactMs = Math.round(elapsed);
    });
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
    const key = event.type === 'keydown' ? (/^(Enter|Tab|Escape|Arrow(Up|Down|Left|Right)|Backspace|Delete|Home|End|PageUp|PageDown)$/.test(event.key) ? event.key : 'character') : 'press';
    current = {
      at: event.timeStamp, input: key, on: name(event.target), reactMs: null,
      shift: canShift ? 0 : null, focusLost: false,
      hadFocus: !isPage(document.activeElement),
    };
    rows.push(current);
  };

  const onMotion = (event) => { if (root.contains(event.target)) reacted(); };
  const mutations = new MutationObserver((records) => {
    if (records.some(({ target }) => root.contains(target))) reacted();
    checkFocus();
  });
  mutations.observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
  const shifts = canShift ? new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      const row = rows.findLast((r) => r.at <= entry.startTime);
      if (row && entry.startTime - row.at <= WINDOW_MS) row.shift += entry.value;
    }
  }) : null;
  shifts?.observe({ type: 'layout-shift' });

  const listeners = [
    ['pointerdown', onInput], ['keydown', onInput], ['transitionrun', onMotion],
    ['animationstart', onMotion], ['focusin', checkFocus], ['focusout', () => setTimeout(checkFocus, 0)],
  ];
  for (const [type, fn] of listeners) addEventListener(type, fn, { capture: true, passive: true });

  window.feelProbe = {
    watch: (target) => {
      if (target !== document && !(target instanceof Element && document.contains(target))) {
        throw new TypeError('Choose a connected element or document');
      }
      root = target;
      current = null;
    },
    report: () => rows.map(({ input, on, reactMs, shift, focusLost }) => ({
      input, on, reactMs, shift: shift === null ? null : Number(shift.toFixed(4)), focusLost,
    })),
    reset: () => { rows = []; current = null; },
    stop: () => {
      current = null;
      mutations.disconnect();
      shifts?.disconnect();
      for (const [type, fn] of listeners) removeEventListener(type, fn, { capture: true });
      delete window.feelProbe;
    },
  };
})();
