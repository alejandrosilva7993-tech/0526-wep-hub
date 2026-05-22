(function () {
  "use strict";

  var wrap = document.querySelector(".solutions-wrap");
  var btn = document.getElementById("solutions-toggle");
  var panel = document.getElementById("solutions-panel");

  if (!wrap || !btn || !panel) return;

  function isPanelOpen() {
    return panel.classList.contains("solutions-panel--open");
  }

  function openPanel() {
    panel.classList.add("solutions-panel--open");
    btn.setAttribute("aria-expanded", "true");
  }

  function closePanel() {
    panel.classList.remove("solutions-panel--open");
    btn.setAttribute("aria-expanded", "false");
  }

  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (isPanelOpen()) closePanel();
    else openPanel();
  });

  document.addEventListener("click", function (e) {
    if (isPanelOpen() && !wrap.contains(e.target)) closePanel();
  });

  panel.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isPanelOpen()) {
      closePanel();
      btn.focus();
    }
  });
})();
