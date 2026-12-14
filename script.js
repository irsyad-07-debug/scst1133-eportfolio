// ===== 1. LIGHT / DARK MODE =====
var themeButton = document.getElementById("themeToggle");

function showTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  var isDark = theme === "dark";
  themeButton.querySelector(".theme-icon").textContent = isDark ? "☀️" : "🌙";
  themeButton.querySelector(".theme-text").textContent = isDark ? "Light" : "Dark";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

// Show the right icon when the page opens
showTheme(document.documentElement.getAttribute("data-theme") || "light");

themeButton.addEventListener("click", function () {
  var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  showTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* saving is optional */ }
});


// ===== 2. DROPDOWN MENUS =====
var menu = document.getElementById("menu");
var menuButton = document.getElementById("menuToggle");
var groups = document.querySelectorAll(".has-sub");

function closeAllGroups() {
  groups.forEach(function (g) {
    g.classList.remove("open");
    g.querySelector(".sub-toggle").setAttribute("aria-expanded", "false");
  });
}

// Click a menu title: open its list, close the others
groups.forEach(function (group) {
  var button = group.querySelector(".sub-toggle");
  button.addEventListener("click", function () {
    var wasOpen = group.classList.contains("open");
    closeAllGroups();
    if (!wasOpen) {
      group.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

// Phone: the "Menu" button shows or hides the whole menu
menuButton.addEventListener("click", function () {
  var open = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", open ? "true" : "false");
});

// Clicking a link closes the menu
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    closeAllGroups();
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Click anywhere else, or press Escape, to close
document.addEventListener("click", function (e) {
  if (!e.target.closest(".site-header")) closeAllGroups();
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeAllGroups();
});


// ===== 3. COLLAPSIBLE WORK BOXES =====
document.querySelectorAll(".collapsible").forEach(function (box) {
  var header = box.firstElementChild;
  header.classList.add("collapse-header");
  header.setAttribute("role", "button");
  header.setAttribute("tabindex", "0");
  header.setAttribute("aria-expanded", "false");

  // wrap everything except the title
  var body = document.createElement("div");
  body.className = "collapse-body";
  var inner = document.createElement("div");
  inner.className = "collapse-inner";
  while (header.nextSibling) inner.appendChild(header.nextSibling);
  body.appendChild(inner);
  box.appendChild(body);

  function toggle() {
    var open = box.classList.toggle("open");
    header.setAttribute("aria-expanded", open ? "true" : "false");
  }
  header.addEventListener("click", toggle);
  header.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });
});


// ===== 4. SCROLL REVEAL (timbul2 bila scroll) =====
// Elements to animate. Add more selectors here if you want.
var revealTargets = document.querySelectorAll(".edu-section h2, .edu-item, .artifact");

// Stagger: each item in the same parent appears a little after the previous one
var counters = new Map();
revealTargets.forEach(function (el) {
  var n = counters.get(el.parentElement) || 0;
  el.style.setProperty("--delay", (n * 0.12) + "s");
  counters.set(el.parentElement, n + 1);
  el.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  revealTargets.forEach(function (el) { revealObserver.observe(el); });
} else {
  // very old browsers: just show everything
  revealTargets.forEach(function (el) { el.classList.add("show"); });
}
