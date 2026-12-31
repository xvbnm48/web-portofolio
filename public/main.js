(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-toggle-label');

  function syncThemeControl(theme) {
    if (!themeToggle || !themeLabel) return;
    var isDark = theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    themeLabel.textContent = isDark ? 'Light' : 'Dark';
  }

  var currentTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  syncThemeControl(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      syncThemeControl(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        // Storage can fail in private browsing; keep the in-memory theme active.
      }
    });
  }

  // Mobile navigation drawer with focus trapping and Escape dismissal.
  var menuToggle = document.getElementById('mobile-menu-toggle');
  var menuClose = document.getElementById('mobile-menu-close');
  var drawer = document.getElementById('mobile-nav-drawer');
  var backdrop = document.getElementById('mobile-nav-backdrop');

  function getDrawerFocusables() {
    if (!drawer) return [];
    return Array.prototype.slice.call(
      drawer.querySelectorAll('a[href], button:not(:disabled)')
    );
  }

  function closeDrawer(restoreFocus) {
    if (!drawer || !backdrop || !menuToggle) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (restoreFocus) {
      menuToggle.focus();
    }
  }

  function openDrawer() {
    if (!drawer || !backdrop || !menuToggle) return;
    drawer.hidden = false;
    backdrop.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    var focusables = getDrawerFocusables();
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  }

  if (menuToggle && drawer && backdrop) {
    menuToggle.addEventListener('click', function () {
      if (drawer.hidden) {
        openDrawer();
      } else {
        closeDrawer(true);
      }
    });

    if (menuClose) {
      menuClose.addEventListener('click', function () {
        closeDrawer(true);
      });
    }

    backdrop.addEventListener('click', function () {
      closeDrawer(true);
    });

    drawer.addEventListener('click', function (event) {
      if (event.target && event.target.tagName === 'A') {
        closeDrawer(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (drawer.hidden) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer(true);
        return;
      }
      if (event.key === 'Tab') {
        var focusables = getDrawerFocusables();
        if (focusables.length === 0) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  // Systems domain filter.
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var systemItems = Array.prototype.slice.call(document.querySelectorAll('[data-system-item]'));
  var systemsLedger = document.getElementById('systems-ledger');
  var systemsStatus = document.getElementById('systems-status');
  var systemsEmpty = document.getElementById('systems-empty');
  var systemsReset = document.getElementById('systems-reset');

  function applySystemFilter(domain) {
    var visibleCount = 0;
    var visibleLedgerCount = 0;
    systemItems.forEach(function (item) {
      var matches = domain === 'all' || item.getAttribute('data-domain') === domain;
      item.hidden = !matches;
      if (matches) {
        visibleCount += 1;
        if (item.classList.contains('ledger-item')) {
          visibleLedgerCount += 1;
        }
      }
    });

    if (systemsLedger) {
      systemsLedger.hidden = visibleLedgerCount === 0;
    }

    filterButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-filter') === domain));
    });

    if (systemsEmpty) {
      systemsEmpty.hidden = visibleCount > 0;
    }

    if (systemsStatus) {
      systemsStatus.textContent = 'Showing ' + visibleCount + ' of ' + systemItems.length + ' systems.';
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applySystemFilter(btn.getAttribute('data-filter') || 'all');
    });
  });

  if (systemsReset) {
    systemsReset.addEventListener('click', function () {
      applySystemFilter('all');
    });
  }

  // Copy email with Clipboard API and execCommand fallback.
  var copyEmailBtn = document.getElementById('copy-email-btn');
  var copyEmailStatus = document.getElementById('copy-email-status');
  var emailAddress = 'muhamadfarizwisnuprananda@gmail.com';
  var copyTimer = null;

  function showCopyMessage(message) {
    if (!copyEmailStatus) return;
    copyEmailStatus.textContent = message;
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(function () {
      copyEmailStatus.textContent = '';
    }, 4000);
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailAddress).then(
          function () {
            showCopyMessage('Copied muhamadfarizwisnuprananda@gmail.com to clipboard.');
          },
          function () {
            var ok = fallbackCopy(emailAddress);
            showCopyMessage(
              ok
                ? 'Copied muhamadfarizwisnuprananda@gmail.com to clipboard.'
                : 'Could not copy automatically. Select the email link directly.'
            );
          }
        );
      } else {
        var ok = fallbackCopy(emailAddress);
        showCopyMessage(
          ok
            ? 'Copied muhamadfarizwisnuprananda@gmail.com to clipboard.'
            : 'Could not copy automatically. Select the email link directly.'
        );
      }
    });
  }
})();
