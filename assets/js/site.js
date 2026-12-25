/* Site interactions: mobile nav, reading progress, back-to-top, Ctrl+K search */
(function () {
  function getRootPrefix() {
    return document.body.getAttribute("data-root") || ".";
  }

  function buildSearchItems() {
    var r = getRootPrefix();
    return [
      { section: "Navigation", title: "about", desc: "Home & introduction", url: r + "/index.html" },
      { section: "Navigation", title: "projects", desc: "Featured AI/RAG, backend, full-stack, and university projects", url: r + "/projects/index.html" },
      { section: "Navigation", title: "repositories", desc: "GitHub profile & 18 featured repositories", url: r + "/repositories/index.html" },
      { section: "Navigation", title: "CV", desc: "Experience, teaching, education, projects, and skills", url: r + "/cv/index.html" },
      { section: "Navigation", title: "teaching", desc: "Teaching Assistantships at IUST", url: r + "/teaching/index.html" },

      { section: "Projects", title: "Pars RAG API", desc: "Persian–English FastAPI RAG backend with Oracle Vector/Text, reranking, NLI citations & Text-to-SQL", url: r + "/projects/pars-rag-api/index.html" },
      { section: "Projects", title: "Pars RAG Web", desc: "Next.js & TypeScript interface for Pars RAG with streaming chat, citations & chunk editor", url: r + "/projects/pars-rag-web/index.html" },
      { section: "Projects", title: "Doratou Frontend", desc: "Persian mobile-first group trip & shared-expense web app", url: r + "/projects/doratou-frontend/index.html" },
      { section: "Projects", title: "Apartment Manager (BMS)", desc: "Building Management System frontend with React, TypeScript, Zustand & shadcn/ui", url: r + "/projects/bms-frontend/index.html" },
      { section: "Projects", title: "Django Social Media", desc: "Original mini Instagram-like REST API with JWT auth, uploads, likes, comments & tests", url: r + "/projects/django-social-media/index.html" },
      { section: "Projects", title: "Rastin RTL", desc: "Persian RTL beautifier, Vazirmatn fonts, ad blocker & AI translator extension", url: r + "/projects/rastin-rtl/index.html" },
      { section: "Projects", title: "ToDoList", desc: "React 19 & TypeScript task manager with WebSocket sync & analytics", url: r + "/projects/todolist/index.html" },
      { section: "Projects", title: "10 Fingers Type", desc: "Modern touch-typing trainer built with React 19, TypeScript & Redux Toolkit", url: r + "/projects/10-fingers-type/index.html" },
      { section: "Projects", title: "Django Store Project", desc: "RESTful e-commerce API built with Django & Django REST Framework", url: r + "/projects/django-store/index.html" },
      { section: "Projects", title: "GraphQL Django Store", desc: "Simple e-commerce store backend using Strawberry GraphQL & Django", url: r + "/projects/graphql-django-store/index.html" },
      { section: "Projects", title: "Django Chat Project", desc: "Real-time chat application built with Django", url: r + "/projects/django-chat/index.html" },
      { section: "Projects", title: "Telegram Bot", desc: "Custom automation bot built in Python", url: r + "/projects/telegram-bot/index.html" },
      { section: "Projects", title: "Hacking Tools", desc: "Python scripts exploring networking and cybersecurity concepts", url: r + "/projects/hacking-tools/index.html" },
      { section: "Projects", title: "Xv6 RISC-V Memtrack", desc: "Kernel memory tracking extension for xv6-riscv", url: r + "/projects/xv6-memtrack/index.html" },
      { section: "Projects", title: "TLA Project (LL(1) & DPDA)", desc: "Mini compiler, FIRST/FOLLOW sets & interactive parse tree visualizer", url: r + "/projects/tla-project/index.html" },
      { section: "Projects", title: "Personal Finance Manager", desc: "PyQt6 desktop app with SQLite, Matplotlib, SMTP & Pytest", url: r + "/projects/personal-finance-manager/index.html" },
      { section: "Projects", title: "Artificial Intelligence", desc: "AI coursework and algorithms implemented in Python", url: r + "/projects/artificial-intelligence/index.html" },
      { section: "Projects", title: "Discrete Math Project", desc: "Discrete Mathematics university project in C#", url: r + "/projects/discrete-math/index.html" },

      { section: "Teaching", title: "Compiler Design", desc: "TA at IUST · Sep 2026 – Present · Mohsen Darchini-Tabrizi", url: r + "/teaching/index.html#compiler-design" },
      { section: "Teaching", title: "Database Systems Design", desc: "TA at IUST · Sep 2025 – Feb 2026 · Dr. Hadis Bashiri", url: r + "/teaching/index.html#database-systems" },
      { section: "Teaching", title: "Algorithm Design", desc: "TA at IUST · Sep 2025 – Feb 2026 · Dr. Ghayour Baghbani", url: r + "/teaching/index.html#algorithm-design" },

      { section: "Socials", title: "Email", desc: "naghinjadali@gmail.com", external: "mailto:naghinjadali@gmail.com" },
      { section: "Socials", title: "GitHub", desc: "github.com/AliNaghiNezhad", external: "https://github.com/AliNaghiNezhad" },
      { section: "Socials", title: "LinkedIn", desc: "linkedin.com/in/ali-naghinezhad-97348931b", external: "https://www.linkedin.com/in/ali-naghinezhad-97348931b" },
      { section: "Socials", title: "Telegram", desc: "t.me/AliNaghiNjad", external: "https://t.me/AliNaghiNjad" },

      { section: "Theme", title: "Change theme to light", desc: "Switch site palette to light mode", action: function () { window.setThemeSetting("light"); } },
      { section: "Theme", title: "Change theme to dark", desc: "Switch site palette to dark mode", action: function () { window.setThemeSetting("dark"); } },
      { section: "Theme", title: "Use system default theme", desc: "Follow your device color preference", action: function () { window.setThemeSetting("system"); } }
    ];
  }

  document.addEventListener("DOMContentLoaded", function () {
    var themeBtn = document.getElementById("light-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        window.cycleThemeSetting();
      });
    }

    var navToggle = document.querySelector(".navbar-toggler");
    var navCollapse = document.getElementById("navbarNav");
    if (navToggle && navCollapse) {
      navToggle.addEventListener("click", function () {
        var expanded = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!expanded));
        navCollapse.classList.toggle("open", !expanded);
      });
      document.addEventListener("click", function (e) {
        if (!navCollapse.contains(e.target) && !navToggle.contains(e.target)) {
          navToggle.setAttribute("aria-expanded", "false");
          navCollapse.classList.remove("open");
        }
      });
    }

    var progressFill = document.querySelector(".progress-bar-fill");
    var backToTop = document.getElementById("back-to-top");
    function onScroll() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (progressFill) {
        var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressFill.style.width = pct.toFixed(1) + "%";
      }
      if (backToTop) {
        backToTop.classList.toggle("visible", scrollTop > 220);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    var overlay = document.getElementById("search-overlay");
    var searchBtn = document.getElementById("search-toggle");
    var searchInput = document.getElementById("site-search-input");
    var searchResults = document.getElementById("site-search-results");
    var escBtn = document.getElementById("search-close");
    var allItems = buildSearchItems();
    var filtered = allItems;
    var activeIndex = 0;

    function runItem(item) {
      closeSearch();
      if (item.action) {
        item.action();
      } else if (item.external) {
        window.open(item.external, "_blank", "noopener,noreferrer");
      } else if (item.url) {
        window.location.href = item.url;
      }
    }

    function renderResults(query) {
      if (!searchResults) return;
      var q = (query || "").trim().toLowerCase();
      filtered = allItems.filter(function (it) {
        if (!q) return true;
        return (
          it.title.toLowerCase().indexOf(q) !== -1 ||
          (it.desc && it.desc.toLowerCase().indexOf(q) !== -1) ||
          it.section.toLowerCase().indexOf(q) !== -1
        );
      });
      activeIndex = 0;
      searchResults.innerHTML = "";
      if (filtered.length === 0) {
        var empty = document.createElement("div");
        empty.className = "search-empty";
        empty.textContent = "No matching pages, projects, or actions found.";
        searchResults.appendChild(empty);
        return;
      }

      var lastSection = "";
      filtered.forEach(function (item, idx) {
        if (item.section !== lastSection) {
          lastSection = item.section;
          var label = document.createElement("div");
          label.className = "search-group-label";
          label.textContent = lastSection;
          searchResults.appendChild(label);
        }
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-item" + (idx === activeIndex ? " selected" : "");
        btn.dataset.idx = String(idx);

        var t = document.createElement("span");
        t.className = "search-item-title";
        t.textContent = item.title;
        btn.appendChild(t);

        if (item.desc) {
          var d = document.createElement("span");
          d.className = "search-item-desc";
          d.textContent = item.desc;
          btn.appendChild(d);
        }
        btn.addEventListener("click", function () {
          runItem(item);
        });
        btn.addEventListener("mouseenter", function () {
          setSelected(idx);
        });
        searchResults.appendChild(btn);
      });
    }

    function setSelected(idx) {
      activeIndex = idx;
      var btns = searchResults.querySelectorAll(".search-item");
      btns.forEach(function (b, i) {
        b.classList.toggle("selected", i === idx);
      });
    }

    function openSearch() {
      if (!overlay) return;
      overlay.classList.add("open");
      if (searchInput) {
        searchInput.value = "";
        renderResults("");
        setTimeout(function () { searchInput.focus(); }, 10);
      }
    }

    function closeSearch() {
      if (!overlay) return;
      overlay.classList.remove("open");
    }

    if (searchBtn) searchBtn.addEventListener("click", openSearch);
    if (escBtn) escBtn.addEventListener("click", closeSearch);
    if (overlay) {
      overlay.addEventListener("click", function (e) {
        if (e.target === overlay) closeSearch();
      });
    }
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        renderResults(searchInput.value);
      });
      searchInput.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" && filtered.length) {
          e.preventDefault();
          setSelected((activeIndex + 1) % filtered.length);
          var el = searchResults.querySelector(".search-item.selected");
          if (el) el.scrollIntoView({ block: "nearest" });
        } else if (e.key === "ArrowUp" && filtered.length) {
          e.preventDefault();
          setSelected((activeIndex - 1 + filtered.length) % filtered.length);
          var el2 = searchResults.querySelector(".search-item.selected");
          if (el2) el2.scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter" && filtered[activeIndex]) {
          e.preventDefault();
          runItem(filtered[activeIndex]);
        } else if (e.key === "Escape") {
          closeSearch();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (overlay && overlay.classList.contains("open")) {
          closeSearch();
        } else {
          openSearch();
        }
      } else if (e.key === "Escape" && overlay && overlay.classList.contains("open")) {
        closeSearch();
      }
    });

    var projChips = document.querySelectorAll("[data-project-filter]");
    if (projChips.length) {
      var projSections = document.querySelectorAll("[data-project-group]");
      projChips.forEach(function (chip) {
        chip.addEventListener("click", function () {
          var target = chip.getAttribute("data-project-filter");
          projChips.forEach(function (c) { c.classList.remove("active"); });
          chip.classList.add("active");
          projSections.forEach(function (sec) {
            var show = target === "all" || sec.getAttribute("data-project-group") === target;
            sec.style.display = show ? "" : "none";
          });
        });
      });
    }

    var repoSearch = document.getElementById("repo-filter-input");
    var repoChips = document.querySelectorAll("[data-repo-lang]");
    var repoCards = document.querySelectorAll(".repo-card");
    var repoEmpty = document.getElementById("repo-empty-msg");
    if (repoCards.length && (repoSearch || repoChips.length)) {
      var activeLang = "all";
      function filterRepos() {
        var q = repoSearch ? repoSearch.value.trim().toLowerCase() : "";
        var visible = 0;
        repoCards.forEach(function (card) {
          var lang = (card.getAttribute("data-lang") || "").toLowerCase();
          var text = (card.getAttribute("data-search") || "").toLowerCase();
          var matchLang = activeLang === "all" || lang === activeLang;
          var matchText = !q || text.indexOf(q) !== -1;
          var show = matchLang && matchText;
          card.style.display = show ? "" : "none";
          if (show) visible++;
        });
        if (repoEmpty) repoEmpty.style.display = visible === 0 ? "block" : "none";
      }
      if (repoSearch) repoSearch.addEventListener("input", filterRepos);
      repoChips.forEach(function (chip) {
        chip.addEventListener("click", function () {
          activeLang = chip.getAttribute("data-repo-lang");
          repoChips.forEach(function (c) { c.classList.remove("active"); });
          chip.classList.add("active");
          filterRepos();
        });
      });

      // Support ?lang=<language> deep-linking from About page tech pills
      try {
        var params = new URLSearchParams(window.location.search);
        var urlLang = (params.get("lang") || "").toLowerCase();
        if (urlLang) {
          var matchChip = document.querySelector('[data-repo-lang="' + urlLang + '"]');
          if (matchChip) {
            matchChip.click();
          }
        }
      } catch (e) {}
    }

    // Live Tehran local clock in terminal stats card
    var tehranEl = document.getElementById("tehran-clock");
    if (tehranEl) {
      function updateTehranClock() {
        try {
          var now = new Date();
          var fmt = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Tehran",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
          });
          tehranEl.textContent = fmt.format(now) + " IRST";
        } catch (e) {
          tehranEl.textContent = "Tehran (UTC+3:30)";
        }
      }
      updateTehranClock();
      setInterval(updateTehranClock, 1000);
    }

    // One-click copy email with toast feedback
    var copyBtns = document.querySelectorAll("[data-copy-text]");
    if (copyBtns.length) {
      var toast = document.getElementById("site-toast");
      var toastTimer = null;
      function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add("show");
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
          toast.classList.remove("show");
        }, 2200);
      }
      copyBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var text = btn.getAttribute("data-copy-text") || "";
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
              showToast("Copied: " + text);
            }).catch(function () {
              showToast(text);
            });
          } else {
            showToast(text);
          }
        });
      });
    }
  });
})();
