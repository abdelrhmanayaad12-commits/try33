// Book Details page: shows the book whose id is in the address (book_details.html?id=5).
document.addEventListener("DOMContentLoaded", function () {
  const box = document.getElementById("bookDetails");
  if (!box || typeof BOOKS === "undefined") return;

  const bookTitle = document.getElementById("book-title");
  const bookAuthor = document.getElementById("book-author");
  const bookCategory = document.getElementById("book-category");
  const bookYear = document.getElementById("book-year");
  const bookPages = document.getElementById("book-pages");
  const bookChapters = document.getElementById("book-chapters");
  const bookStatus = document.getElementById("book-status");
  const bookCover = document.getElementById("book-cover");
  const borrowBtn = document.getElementById("borrow-btn");
  const borrowMsg = document.getElementById("borrow-msg");

  const urlParams = new URLSearchParams(window.location.search);
  const bookId = urlParams.get("id") || "1";
  const selectedBook = BOOKS.find(function (book) { return book.id === bookId; });

  function notAvailable(value) { return value === undefined || value === "" ? "Not available" : value; }

  function updateBookStatus() {
    bookStatus.textContent = selectedBook.availability;
    bookStatus.className = "badge " + selectedBook.availability.toLowerCase();

    if (selectedBook.availability === "Available") {
      borrowBtn.disabled = false;
      borrowBtn.textContent = "Borrow this book";
    } else {
      borrowBtn.disabled = true;
      borrowBtn.textContent = "Currently Borrowed";
    }
  }

  function displayBook(book) {
    if (!book) {
      document.querySelector(".detail-info").innerHTML =
        '<h2>Book Not Found</h2><p>We could not find this book.</p>' +
        '<a class="btn primary" href="catalog.html">Back to the catalog</a>';
      document.querySelector(".book-image").hidden = true;
      return;
    }

    document.title = "Library System | " + book.title;
    bookTitle.textContent = book.title;
    bookAuthor.textContent = book.author;
    bookCategory.textContent = book.category;
    bookYear.textContent = notAvailable(book.year);
    bookPages.textContent = notAvailable(book.pages);
    bookChapters.textContent = notAvailable(book.chapters);

    // ISBN and description only appear when a book has them in books-data.js
    if (book.isbn) {
      document.getElementById("book-isbn").textContent = book.isbn;
      document.getElementById("book-isbn").hidden = false;
      document.getElementById("isbn-label").hidden = false;
    }
    if (book.description) {
      document.getElementById("book-description").textContent = book.description;
      document.getElementById("description-box").hidden = false;
    }

    bookCover.src = coverOf(book);
    bookCover.alt = "Cover of " + book.title;
    updateBookStatus();
  }

  borrowBtn.addEventListener("click", function () {
    if (selectedBook && selectedBook.availability === "Available") {
      selectedBook.availability = "Borrowed";
      updateBookStatus();
      borrowMsg.textContent = "Book borrowed successfully!";
      borrowMsg.className = "form-msg ok";
    }
  });

  displayBook(selectedBook);
});
