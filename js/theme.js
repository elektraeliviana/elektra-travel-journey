/**
 * Elektra's Wanderings — Theme Controller (Paper / Twilight)
 * Persists user preference in localStorage under "wanderings-theme".
 */

(function () {
  var STORAGE_KEY = "wanderings-theme";

  var SUN_ICON =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<path d="M12 2v2"></path><path d="M12 20v2"></path>' +
    '<path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path>' +
    '<path d="M2 12h2"></path><path d="M20 12h2"></path>' +
    '<path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>' +
    "</svg>";

  var MOON_ICON =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>' +
    "</svg>";

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return saved === "twilight" ? "twilight" : "paper";
    } catch (err) {
      return "paper";
    }
  }

  function getCurrentTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    return attr === "twilight" ? "twilight" : "paper";
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (err) {
      // Storage may be unavailable in restricted contexts; fail gracefully.
    }
  }

  function syncToggleButtons(theme) {
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    var isTwilight = theme === "twilight";
    var nextLabel = isTwilight ? "Switch to Paper mode" : "Switch to Twilight mode";

    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      btn.setAttribute("aria-pressed", String(isTwilight));
      btn.setAttribute("aria-label", nextLabel);
      btn.setAttribute("title", nextLabel);

      var iconSlot = btn.querySelector("[data-theme-icon]");
      var textSlot = btn.querySelector("[data-theme-label]");

      if (iconSlot) {
        iconSlot.innerHTML = isTwilight ? MOON_ICON : SUN_ICON;
      }
      if (textSlot) {
        textSlot.textContent = isTwilight ? "Twilight" : "Paper";
      }
    }
  }

  function applyTheme(theme, persist) {
    var normalized = theme === "twilight" ? "twilight" : "paper";
    document.documentElement.setAttribute("data-theme", normalized);
    if (persist) {
      saveTheme(normalized);
    }
    syncToggleButtons(normalized);
  }

  function toggleTheme() {
    var next = getCurrentTheme() === "twilight" ? "paper" : "twilight";
    applyTheme(next, true);
  }

  function initThemeControls() {
    var active = getCurrentTheme() || getSavedTheme();
    applyTheme(active, false);

    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", toggleTheme);
    }
  }

  window.WANDERINGS_THEME = {
    get: getCurrentTheme,
    set: function (theme) {
      applyTheme(theme, true);
    },
    toggle: toggleTheme
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeControls);
  } else {
    initThemeControls();
  }
})();
