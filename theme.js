// Runs in <head> (not deferred) so the saved theme is applied before the page paints.
(function () {
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch (e) { /* storage blocked: stay on light */ }
})();
