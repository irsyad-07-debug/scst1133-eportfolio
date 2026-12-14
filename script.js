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
// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.edu-item').forEach(el => revealObserver.observe(el));
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeAllGroups();
});
// Collapsible work boxes
document.querySelectorAll('.collapsible').forEach(box => {
  const header = box.firstElementChild;
  header.classList.add('collapse-header');
  header.setAttribute('role', 'button');
  header.setAttribute('tabindex', '0');
  header.setAttribute('aria-expanded', 'false');

  // bungkus semua elemen selain tajuk
  const body = document.createElement('div');
  body.className = 'collapse-body';
  const inner = document.createElement('div');
  inner.className = 'collapse-inner';
  while (header.nextSibling) inner.appendChild(header.nextSibling);
  body.appendChild(inner);
  box.appendChild(body);

  const toggle = () => {
    const open = box.classList.toggle('open');
    header.setAttribute('aria-expanded', open);
  };
  header.addEventListener('click', toggle);
  header.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
});
