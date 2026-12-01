/* Pricelert trust and privacy page
   Theme, accent, navigation and reading aids. No analytics, no cookies. */

(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "pricelert-theme";
  var ACCENT_KEY = "pricelert-accent";
  var systemQuery = window.matchMedia("(prefers-color-scheme: dark)");

  var ACCENTS = {
    evergreen: "Evergreen",
    clay: "Clay",
    iris: "Iris",
    lime: "Lime",
    ocean: "Ocean",
    rose: "Rose",
    amber: "Amber",
    plum: "Plum"
  };

  function stored(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function store(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      /* Private browsing may refuse storage. The current page still works. */
    }
  }

  function themeMode() {
    var mode = root.getAttribute("data-theme-mode");
    return mode === "light" || mode === "dark" || mode === "auto" ? mode : "auto";
  }

  function resolvedTheme(mode) {
    if (mode === "auto") {
      return systemQuery.matches ? "dark" : "light";
    }
    return mode;
  }

  function applyTheme(mode, persist) {
    var theme = resolvedTheme(mode);
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-theme-mode", mode);

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#0B110E" : "#F3EFE5");
    }

    document.querySelectorAll(".segmented [data-theme-mode]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-theme-mode") === mode ? "true" : "false");
    });

    if (persist) {
      store(THEME_KEY, mode);
    }
  }

  function applyAccent(name, persist) {
    var accent = Object.prototype.hasOwnProperty.call(ACCENTS, name) ? name : "evergreen";
    root.setAttribute("data-accent", accent);

    var label = document.getElementById("accentName");
    if (label) {
      label.textContent = ACCENTS[accent];
    }

    document.querySelectorAll(".swatch").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-accent") === accent ? "true" : "false");
    });

    if (persist) {
      store(ACCENT_KEY, accent);
    }
  }

  /* Restore the visitor's display choices. The inline head script paints early;
     this keeps the controls and the resolved attribute in sync. */
  applyTheme(themeMode(), false);
  applyAccent(stored(ACCENT_KEY, "evergreen"), false);

  /* Display popover */
  var displayBtn = document.getElementById("displayBtn");
  var displayPanel = document.getElementById("displayPanel");

  function closeDisplay() {
    if (!displayPanel || !displayBtn) return;
    displayPanel.hidden = true;
    displayBtn.setAttribute("aria-expanded", "false");
  }

  if (displayBtn && displayPanel) {
    displayBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      closeMenu();
      var open = displayPanel.hidden;
      displayPanel.hidden = !open;
      displayBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.addEventListener("click", function (event) {
      if (displayPanel.hidden) return;
      if (displayPanel.contains(event.target) || displayBtn.contains(event.target)) return;
      closeDisplay();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDisplay();
    });
  }

  /* Theme segmented control */
  document.querySelectorAll(".segmented [data-theme-mode]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(button.getAttribute("data-theme-mode"), true);
    });
  });

  /* Accent swatches */
  document.querySelectorAll(".swatch").forEach(function (button) {
    button.addEventListener("click", function () {
      applyAccent(button.getAttribute("data-accent"), true);
    });
  });

  /* Follow the system theme while Auto is selected. */
  function onSystemThemeChange() {
    if (themeMode() === "auto") {
      applyTheme("auto", false);
    }
  }

  if (typeof systemQuery.addEventListener === "function") {
    systemQuery.addEventListener("change", onSystemThemeChange);
  } else if (typeof systemQuery.addListener === "function") {
    systemQuery.addListener(onSystemThemeChange);
  }

  /* Mobile menu */
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (!menuBtn || !navLinks) return;
    navLinks.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      closeDisplay();
      var open = !navLinks.classList.contains("is-open");
      navLinks.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      if (!navLinks.classList.contains("is-open")) return;
      if (navLinks.contains(event.target) || menuBtn.contains(event.target)) return;
      closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  /* Print */
  var printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  /* Copy the privacy contact. */
  var copyBtn = document.getElementById("copyEmailBtn");
  var copyStatus = document.getElementById("copyStatus");

  function showCopyStatus(message) {
    if (!copyStatus) return;
    copyStatus.textContent = message;
    window.setTimeout(function () {
      copyStatus.textContent = "";
    }, 2600);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = "b9interactive@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          showCopyStatus("Copied");
        }).catch(function () {
          showCopyStatus(email);
        });
      } else {
        var field = document.createElement("textarea");
        field.value = email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        try {
          document.execCommand("copy");
          showCopyStatus("Copied");
        } catch (error) {
          showCopyStatus(email);
        }
        document.body.removeChild(field);
      }
    });
  }

  /* Scroll progress and back to top */
  var progress = document.getElementById("progress");
  var toTop = document.getElementById("toTop");

  function updateScrollState() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var offset = window.scrollY || doc.scrollTop || 0;
    var share = max > 0 ? Math.min(1, Math.max(0, offset / max)) : 0;

    if (progress) {
      progress.style.width = (share * 100).toFixed(2) + "%";
    }

    if (toTop) {
      toTop.classList.toggle("is-visible", offset > 800);
    }
  }

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var scrollQueued = false;
  function queueScrollState() {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(function () {
      updateScrollState();
      updateActiveSection();
      scrollQueued = false;
    });
  }

  window.addEventListener("scroll", queueScrollState, { passive: true });
  window.addEventListener("resize", queueScrollState);
  updateScrollState();

  /* Reveal on first view */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* Contents highlight */
  var tocDetails = document.querySelector(".toc-details");
  var tocQuery = window.matchMedia("(max-width: 1000px)");
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc nav a"));

  function syncToc() {
    if (!tocDetails) return;
    tocDetails.open = !tocQuery.matches;
  }

  syncToc();

  if (typeof tocQuery.addEventListener === "function") {
    tocQuery.addEventListener("change", syncToc);
  } else if (typeof tocQuery.addListener === "function") {
    tocQuery.addListener(syncToc);
  }

  if (tocDetails) {
    tocLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (tocQuery.matches) {
          tocDetails.open = false;
        }
      });
    });
  }

  var sections = tocLinks.map(function (link) {
    var id = link.getAttribute("href");
    return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
  }).filter(Boolean);

  var activeId = null;

  function updateActiveSection() {
    if (!sections.length) return;

    var line = window.scrollY + Math.min(window.innerHeight * 0.34, 360);
    var current = sections[0];

    sections.forEach(function (section) {
      if (section.offsetTop <= line) {
        current = section;
      }
    });

    if (current.id === activeId) return;
    activeId = current.id;

    tocLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  updateActiveSection();

  /* Keep the current page marked in the header navigation. */
  var here = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    if (href === here || (here === "index.html" && href === "#top")) {
      link.setAttribute("aria-current", "true");
    }
  });
})();
