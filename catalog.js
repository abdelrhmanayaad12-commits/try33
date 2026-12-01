// Catalog page: builds the cards from books-data.js, then search + category buttons + details window.
document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("bookGrid");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const resultsCount = document.getElementById("resultsCount");
  const emptyMessage = document.getElementById("emptyMessage");
  const chipsBox = document.getElementById("categoryChips");
  if (!grid || !searchForm || !searchInput || typeof BOOKS === "undefined") return;

  // "Available" / "Borrowed" label with the matching color
  function setStatus(element, book) {
    element.textContent = book.availability;
    element.className = "badge " + book.availability.toLowerCase();
  }

  // ----- 1) Create one card per book -----
  BOOKS.forEach(function (book, index) {
    const card = document.createElement("article");
    card.className = "book-card";
    // Everything the search can match: title + author + category.
    card.dataset.search = (book.title + " " + book.author + " " + book.category).toLowerCase();
    card.dataset.category = book.category;
    card.style.animationDelay = Math.min(index, 12) * 0.04 + "s";

    card.innerHTML =
      '<div class="cover"><img loading="lazy" alt=""></div>' +
      '<div class="book-info">' +
        "<h2></h2><p></p>" +
        '<span class="category"></span>' +
        '<span class="badge"></span>' +
        '<button type="button" class="show-btn" data-index="' + index + '">Show</button>' +
      "</div>";

    // textContent / properties keep special characters in titles safe.
    const img = card.querySelector("img");
    img.src = coverOf(book);
    img.alt = "Cover of " + book.title;
    card.querySelector("h2").textContent = book.title;
    card.querySelector("p").textContent = book.author;
    card.querySelector(".category").textContent = book.category;
    setStatus(card.querySelector(".badge"), book);
    grid.appendChild(card);
  });

  const bookCards = grid.querySelectorAll(".book-card");
  const totalCount = document.getElementById("totalCount");
  if (totalCount) totalCount.textContent = BOOKS.length + " books in the collection";

  // ----- 2) Category buttons (built from the books, with a count each) -----
  let activeCategory = "All";

  const counts = {};
  BOOKS.forEach(function (b) { counts[b.category] = (counts[b.category] || 0) + 1; });
  const categoryNames = Object.keys(counts).sort();

  function addChip(name, count) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (name === "All" ? " active" : "");
    chip.dataset.category = name;
    chip.setAttribute("aria-pressed", name === "All" ? "true" : "false");
    chip.innerHTML = '<span class="name"></span><span class="count"></span>';
    chip.querySelector(".name").textContent = name;
    chip.querySelector(".count").textContent = count;
    chipsBox.appendChild(chip);
  }

  if (chipsBox) {
    addChip("All", BOOKS.length);
    categoryNames.forEach(function (name) { addChip(name, counts[name]); });

    chipsBox.addEventListener("click", function (event) {
      const chip = event.target.closest(".chip");
      if (!chip) return;
      activeCategory = chip.dataset.category;
      chipsBox.querySelectorAll(".chip").forEach(function (c) {
        const on = c === chip;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", on ? "true" : "false");
      });
      searchBooks();
    });
  }

  // ----- 3) Search by title, author, or category (works together with the category buttons) -----
  function searchBooks() {
    // Every word typed must appear somewhere in the book's title / author / category.
    const words = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visibleBooks = 0;

    bookCards.forEach(function (card) {
      const bookDetails = card.dataset.search;
      const matchesText = words.every(function (w) { return bookDetails.includes(w); });
      const matchesCategory = activeCategory === "All" || card.dataset.category === activeCategory;
      const matches = matchesText && matchesCategory;

      card.style.display = matches ? "flex" : "none";
      if (matches) visibleBooks++;
    });

    resultsCount.textContent = "Showing " + visibleBooks + " book(s)";
    emptyMessage.style.display = visibleBooks === 0 ? "block" : "none";
  }

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    searchBooks();
  });

  // Update the catalog while the user types.
  searchInput.addEventListener("input", searchBooks);

  // ----- 4) "Show" button -> details window -----
  const modal = document.getElementById("bookModal");

  function notAvailable(value) { return value === undefined || value === "" ? "Not available" : value; }

  function openDetails(book) {
    document.getElementById("modalCover").src = coverOf(book);
    document.getElementById("modalCover").alt = "Cover of " + book.title;
    document.getElementById("modalTitle").textContent = book.title;
    document.getElementById("mdAuthor").textContent = book.author;
    document.getElementById("mdPages").textContent = notAvailable(book.pages);
    document.getElementById("mdChapters").textContent = notAvailable(book.chapters);
    document.getElementById("mdYear").textContent = notAvailable(book.year);
    document.getElementById("mdCategory").textContent = book.category;
    setStatus(document.getElementById("mdStatus"), book);
    document.getElementById("mdLink").href = "book_details.html?id=" + book.id;
    modal.hidden = false;
  }

  function closeDetails() { modal.hidden = true; }

  grid.addEventListener("click", function (event) {
    const btn = event.target.closest(".show-btn");
    if (btn) openDetails(BOOKS[btn.dataset.index]);
  });

  document.getElementById("modalClose").addEventListener("click", closeDetails);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeDetails();   // click on the dark area
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeDetails();
  });
});
