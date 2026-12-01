// Shared by ALL pages: dark / light button, sidebar, header search, profile + log in / log out.
// Every piece checks that its elements exist first, so the same file also works on the Login page.

// ---------- 1) Dark / light mode button ----------
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  function showIcon() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    toggle.textContent = dark ? "☀️" : "🌙";
    toggle.setAttribute("aria-pressed", dark ? "true" : "false");
  }
  showIcon();

  toggle.addEventListener("click", function () {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", "dark");
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch (e) { /* ignore */ }
    showIcon();
  });
});

// ---------- 2) Menu button: show / hide the sidebar ----------
document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuBtn");
  const sidebar = document.getElementById("sidebar");
  if (!menuBtn || !sidebar) return;

  // On small screens the sidebar starts hidden so it doesn't cover the page.
  if (window.innerWidth <= 760) {
    sidebar.style.display = "none";
  }

  menuBtn.onclick = function () {
    if (sidebar.style.display == "none") {
      sidebar.style.display = "block";
    } else {
      sidebar.style.display = "none";
    }
  };

  // On small screens the open sidebar covers the ☰ button, so it can also be closed
  // with the × button, by tapping outside it, or by pressing Escape.
  function closeOnSmallScreen() {
    if (window.innerWidth <= 760) sidebar.style.display = "none";
  }
  const closeBtn = document.getElementById("sidebarClose");
  if (closeBtn) closeBtn.addEventListener("click", closeOnSmallScreen);
  document.addEventListener("click", function (event) {
    if (!sidebar.contains(event.target) && !menuBtn.contains(event.target)) closeOnSmallScreen();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeOnSmallScreen();
  });
  sidebar.querySelectorAll(".side-menu a").forEach(function (a) { a.addEventListener("click", closeOnSmallScreen); });
});

// ---------- 3) Header search: type a title or author, click a result to open its details page ----------
document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("book-search");
  const box = document.getElementById("search-results");
  if (!input || !box || typeof BOOKS === "undefined") return;

  function showMessage(text) {
    box.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = text;
    box.appendChild(p);
  }

  input.addEventListener("input", function () {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    box.innerHTML = "";
    if (words.length === 0) return;

    const found = BOOKS.filter(function (book) {
      const text = (book.title + " " + book.author).toLowerCase();
      return words.every(function (w) { return text.includes(w); });
    });

    if (found.length === 0) { showMessage("No books found"); return; }

    found.slice(0, 8).forEach(function (book) {
      const item = document.createElement("div");
      item.className = "search-result";
      item.tabIndex = 0;
      item.textContent = book.title;
      const small = document.createElement("small");
      small.textContent = book.author;
      item.appendChild(small);

      function open() { window.location.href = "book_details.html?id=" + book.id; }
      item.addEventListener("click", open);
      item.addEventListener("keydown", function (event) { if (event.key === "Enter") open(); });
      box.appendChild(item);
    });
  });

  // close the list when clicking elsewhere or pressing Escape
  document.addEventListener("click", function (event) {
    if (!input.contains(event.target) && !box.contains(event.target)) box.innerHTML = "";
  });
  input.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { box.innerHTML = ""; input.blur(); }
  });
});

// ---------- 4) Profile name / photo + Log in / Log out (the user saved by auth.js on login) ----------
document.addEventListener("DOMContentLoaded", function () {
  const nameBox = document.getElementById("profileName");
  const iconBox = document.getElementById("profileIcon");
  const loginLink = document.getElementById("loginLink");
  if (!nameBox) return;

  let user = null;
  try { user = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null"); } catch (e) { user = null; }
  if (!user || !user.name) return;            // nobody logged in: keep "Guest" and the Log in button

  nameBox.textContent = user.name;
  if (user.photo && iconBox) {
    iconBox.textContent = "";
    iconBox.className = "avatar";
    iconBox.style.backgroundImage = "url(" + user.photo + ")";
  }
  if (loginLink) {
    loginLink.textContent = "Log out";
    loginLink.href = "index.html";
    loginLink.addEventListener("click", function () {
      try { localStorage.removeItem("libraryCurrentUser"); } catch (e) { /* ignore */ }
    });
  }
});
