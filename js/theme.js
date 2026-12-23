// Light/dark theme switch, shared by every page.
// Loaded in the <head> so a saved theme applies before the page is drawn.
(function () {
  var STORAGE_KEY = "theme";
  var root = document.documentElement;

  function savedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null; // The browser is blocking storage.
    }
  }

  function applyTheme(theme) {
    // Anything other than "dark" means light, the default.
    root.dataset.theme = theme === "dark" ? "dark" : "light";
    var button = document.querySelector("[data-theme-toggle]");
    if (button) {
      button.textContent =
        root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    }
  }

  applyTheme(savedTheme());

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(root.dataset.theme);
    document.querySelector("[data-theme-toggle]").addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        // The theme still works on this page; it just isn't remembered.
      }
    });
  });

  // The browser's Back button can restore an old copy of a page, so check again.
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      applyTheme(savedTheme() || root.dataset.theme);
    }
  });
})();
