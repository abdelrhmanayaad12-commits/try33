// Borrowing History page: summary numbers + table with search and status filter.
// bookId points to the book's id in books-data.js. Dates are year-month-day.
const borrowingRecords = [
  { bookId: "2",  borrowDate: "2026-11-10", dueDate: "2026-11-24", returnDate: null },
  { bookId: "5",  borrowDate: "2026-11-18", dueDate: "2026-12-02", returnDate: null },
  { bookId: "17", borrowDate: "2026-11-15", dueDate: "2026-11-29", returnDate: null },
  { bookId: "23", borrowDate: "2026-11-01", dueDate: "2026-11-15", returnDate: "2026-11-14" },
  { bookId: "8",  borrowDate: "2026-10-20", dueDate: "2026-11-03", returnDate: "2026-11-02" },
  { bookId: "35", borrowDate: "2026-11-12", dueDate: "2026-11-26", returnDate: null }
];

document.addEventListener("DOMContentLoaded", function () {
  const historyTable = document.getElementById("historyBody");
  const historySearch = document.getElementById("history-search");
  const statusFilter = document.getElementById("status-filter");
  if (!historyTable || typeof BOOKS === "undefined") return;

  function findBook(id) {
    return BOOKS.find(function (item) { return item.id === id; });
  }

  function formatDate(date) {
    if (!date) return "--";
    return new Date(date + "T00:00:00").toLocaleDateString("en-GB");
  }

  // Today as year-month-day in the user's own time zone.
  function todayText() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function getBookStatus(record) {
    if (record.returnDate) return "Returned";
    if (record.dueDate < todayText()) return "Overdue";
    return "Borrowed";
  }

  function addCell(row, text) {
    const td = document.createElement("td");
    td.textContent = text;
    row.appendChild(td);
    return td;
  }

  function displayHistory(records) {
    historyTable.innerHTML = "";

    if (records.length === 0) {
      const row = document.createElement("tr");
      const td = addCell(row, "No borrowing records found.");
      td.colSpan = 7;
      td.className = "empty";
      historyTable.appendChild(row);
      return;
    }

    records.forEach(function (record) {
      const book = findBook(record.bookId);
      if (!book) return;

      const status = getBookStatus(record);
      const row = document.createElement("tr");

      addCell(row, book.title);
      addCell(row, book.author);
      addCell(row, formatDate(record.borrowDate));
      addCell(row, formatDate(record.dueDate));
      addCell(row, formatDate(record.returnDate));

      const statusCell = addCell(row, "");
      const badge = document.createElement("span");
      badge.className = "badge " + status.toLowerCase();
      badge.textContent = status;
      statusCell.appendChild(badge);

      const actionCell = addCell(row, "");
      const link = document.createElement("a");
      link.className = "view-details";
      link.href = "book_details.html?id=" + book.id;
      link.textContent = "View Details";
      actionCell.appendChild(link);

      historyTable.appendChild(row);
    });
  }

  function updateSummary() {
    let borrowed = 0;
    let returned = 0;
    let overdue = 0;

    borrowingRecords.forEach(function (record) {
      const status = getBookStatus(record);
      if (status === "Borrowed") borrowed++;
      else if (status === "Returned") returned++;
      else if (status === "Overdue") overdue++;
    });

    document.getElementById("statBorrowed").textContent = borrowed + overdue;   // still with the member
    document.getElementById("statReturned").textContent = returned;
    document.getElementById("statOverdue").textContent = overdue;
  }

  function filterHistory() {
    const searchValue = historySearch.value.toLowerCase().trim();
    const selectedStatus = statusFilter.value;

    const filteredRecords = borrowingRecords.filter(function (record) {
      const book = findBook(record.bookId);
      if (!book) return false;

      const matchesSearch =
        book.title.toLowerCase().includes(searchValue) ||
        book.author.toLowerCase().includes(searchValue);
      const matchesStatus = selectedStatus === "all" || getBookStatus(record) === selectedStatus;

      return matchesSearch && matchesStatus;
    });

    displayHistory(filteredRecords);
  }

  historySearch.addEventListener("input", filterHistory);
  statusFilter.addEventListener("change", filterHistory);

  displayHistory(borrowingRecords);
  updateSummary();
});
