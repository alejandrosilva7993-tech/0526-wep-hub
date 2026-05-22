(function () {
  "use strict";

  var toggleBtn = document.getElementById("sidebar-toggle");
  var sidebar = document.getElementById("wep-sidebar");

  if (!toggleBtn || !sidebar) return;

  function isExpanded() {
    return sidebar.classList.contains("wep-sidebar--expanded");
  }

  function setExpanded(expanded) {
    sidebar.classList.toggle("wep-sidebar--expanded", expanded);
    toggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
    toggleBtn.setAttribute(
      "aria-label",
      expanded ? "Contraer menú" : "Expandir menú"
    );
  }

  toggleBtn.addEventListener("click", function () {
    setExpanded(!isExpanded());
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isExpanded()) {
      setExpanded(false);
      toggleBtn.focus();
    }
  });
})();
