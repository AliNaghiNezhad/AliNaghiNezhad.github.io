/* Theme management: system / light / dark with zero-flash init */
(function () {
  var STORAGE_KEY = "theme";

  function getSystemTheme() {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function getThemeSetting() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark" || saved === "system") {
        return saved;
      }
    } catch (e) {}
    return "system";
  }

  function applyTheme(setting) {
    var resolved = setting === "system" ? getSystemTheme() : setting;
    document.documentElement.setAttribute("data-theme-setting", setting);
    document.documentElement.setAttribute("data-theme", resolved);

    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = resolved === "dark" ? "#1c1c1d" : "#ffffff";
  }

  window.setThemeSetting = function (setting) {
    try {
      localStorage.setItem(STORAGE_KEY, setting);
    } catch (e) {}
    applyTheme(setting);
  };

  window.cycleThemeSetting = function () {
    var current = getThemeSetting();
    var next = current === "system" ? "light" : current === "light" ? "dark" : "system";
    window.setThemeSetting(next);
  };

  window.initTheme = function () {
    applyTheme(getThemeSetting());
  };

  window.initTheme();

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      if (getThemeSetting() === "system") {
        applyTheme("system");
      }
    });
  }
})();
