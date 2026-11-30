// Three small features. The page is fully readable without any of them:
// each control starts with the `hidden` attribute in the HTML and is only
// shown here, once the script that makes it work has actually run.

(function () {
  'use strict';

  // ---------- 1. Theme toggle (light / dark) ----------
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  // The theme in effect right now: a saved choice wins, otherwise the OS setting.
  function currentTheme() {
    return root.dataset.theme || (prefersDark.matches ? 'dark' : 'light');
  }

  // The button names the theme you'll switch TO. The accessible name contains
  // the visible word, so voice-control users can say "click Dark".
  function syncToggle() {
    var next = currentTheme() === 'dark' ? 'Light' : 'Dark';
    toggle.textContent = next;
    toggle.setAttribute('aria-label', next + ' theme');
  }

  if (toggle) {
    toggle.hidden = false;
    syncToggle();
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) { /* private mode: just don't save */ }
      syncToggle();
    });
    // If the OS theme changes and the visitor never picked one, keep the label right.
    prefersDark.addEventListener('change', syncToggle);
  }

  // ---------- 2. Filter work by language ----------
  var filterGroup = document.querySelector('.filters');
  var entries = document.querySelectorAll('.entry');
  var status = document.querySelector('.filter-status');

  if (filterGroup && entries.length) {
    filterGroup.hidden = false;

    filterGroup.addEventListener('click', function (event) {
      // Event delegation: one listener on the group instead of one per button.
      var button = event.target.closest('.filter');
      if (!button) return;

      var filter = button.dataset.filter;
      var shown = 0;

      filterGroup.querySelectorAll('.filter').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === button));
      });

      entries.forEach(function (entry) {
        var match = filter === 'all' || entry.dataset.lang === filter;
        entry.hidden = !match;
        entry.classList.remove('is-entering');
        if (match) {
          shown++;
          // Force a reflow so the fade-in animation restarts every time.
          void entry.offsetWidth;
          entry.classList.add('is-entering');
        }
      });

      // Screen readers hear how many entries are now listed.
      status.textContent = shown + (shown === 1 ? ' entry' : ' entries') + ' shown';
    });
  }

  // ---------- 3. Copy link to this page ----------
  var copyButton = document.querySelector('.copy-link');
  var copyStatus = document.querySelector('.copy-status');

  if (copyButton && navigator.clipboard) {
    copyButton.hidden = false;
    var timer;

    copyButton.addEventListener('click', function () {
      var url = copyButton.dataset.url;
      clearTimeout(timer);
      navigator.clipboard.writeText(url).then(function () {
        copyStatus.textContent = 'Copied';
        timer = setTimeout(function () { copyStatus.textContent = ''; }, 3000);
      }, function () {
        // Clipboard can be blocked (permissions, file://). Show the link so it can be copied by hand.
        copyStatus.textContent = 'Could not copy. The link is ' + url;
      });
    });
  }
})();
