// Librarian Dashboard: add / update / delete books, track overdue books, show fines.
// The book list is the same BOOKS list the other pages use (books-data.js).
// Changes are kept only while the page is open (there is no server yet).

// =========================
// 1. DATA
// =========================

// fine for each late day
var finePerDay = 5;

// books list (shared with the rest of the site)
var books = BOOKS;

// borrowed books list (sample data) - bookId is the book's id in books-data.js
var borrowed = [
    { member: "Ahmed Ali",   bookId: "1",  dueDate: "2026-11-20", returned: false },
    { member: "Sara Hassan", bookId: "17", dueDate: "2026-11-25", returned: false },
    { member: "Omar Khaled", bookId: "12", dueDate: "2026-12-30", returned: false }
];

// -1 means we are adding a new book
// any other number is the index of the book we are updating
var editIndex = -1;


// =========================
// 2. SMALL HELPERS
// =========================

// find a book by its id
function findBook(id) {
    for (var i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            return books[i];
        }
    }
    return null;
}

// how many days is a due date in the past? (0 when it is not late yet)
function daysLate(dueDate) {
    var due = new Date(dueDate + "T00:00:00");
    var today = new Date();
    today.setHours(0, 0, 0, 0);

    var days = Math.round((today - due) / (1000 * 60 * 60 * 24));
    if (days > 0) {
        return days;
    }
    return 0;
}

// make one <td> (textContent keeps special characters safe)
function makeCell(row, text) {
    var td = document.createElement("td");
    td.textContent = text;
    row.appendChild(td);
    return td;
}

// make a small colored button
function makeButton(text, colorClass, onClick) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "small-btn " + colorClass;
    button.textContent = text;
    button.onclick = onClick;
    return button;
}

// show a message under the form (kind is "ok" or "bad")
function showMessage(text, kind) {
    var message = document.getElementById("message");
    message.textContent = text;
    message.className = "form-msg " + kind;
}


// =========================
// 3. SHOW BOOKS
// =========================

function showBooks() {
    var table = document.getElementById("booksTable");
    table.innerHTML = "";

    for (var i = 0; i < books.length; i++) {
        var row = document.createElement("tr");

        makeCell(row, i + 1);
        makeCell(row, books[i].title);
        makeCell(row, books[i].author);
        makeCell(row, books[i].category);
        makeCell(row, books[i].quantity);

        var actions = makeCell(row, "");
        // the wrapper function keeps the right index inside each button
        (function (index) {
            actions.appendChild(makeButton("Edit", "edit", function () { editBook(index); }));
            actions.appendChild(document.createTextNode(" "));
            actions.appendChild(makeButton("Delete", "delete", function () { deleteBook(index); }));
        })(i);

        table.appendChild(row);
    }
}


// =========================
// 4. ADD / UPDATE BOOK
// =========================

function saveBook(event) {
    event.preventDefault();

    var title = document.getElementById("title").value.trim();
    var author = document.getElementById("author").value.trim();
    var category = document.getElementById("category").value.trim();
    var quantity = Number(document.getElementById("quantity").value);

    // check that all fields are filled
    if (title == "" || author == "" || category == "" || !(quantity >= 1)) {
        showMessage("Please fill all fields (quantity must be 1 or more).", "bad");
        return;
    }

    if (editIndex == -1) {
        // add new book (new id = biggest id + 1)
        var newId = 1;
        for (var i = 0; i < books.length; i++) {
            if (Number(books[i].id) >= newId) {
                newId = Number(books[i].id) + 1;
            }
        }
        books.push({
            id: String(newId),
            title: title,
            author: author,
            category: category,
            availability: "Available",
            quantity: quantity
        });
        showMessage("Book added.", "ok");
    } else {
        // update old book (keep its other details such as id, year, pages)
        books[editIndex].title = title;
        books[editIndex].author = author;
        books[editIndex].category = category;
        books[editIndex].quantity = quantity;
        showMessage("Book updated.", "ok");
    }

    clearForm();
    showBooks();
    updateCards();
    showOverdue();
}


// =========================
// 5. EDIT BOOK
// =========================

function editBook(index) {
    // put the book data in the form
    document.getElementById("title").value = books[index].title;
    document.getElementById("author").value = books[index].author;
    document.getElementById("category").value = books[index].category;
    document.getElementById("quantity").value = books[index].quantity;

    editIndex = index;

    document.getElementById("formTitle").textContent = "Update Book";
    document.getElementById("saveBtn").textContent = "Update Book";
    document.getElementById("cancelBtn").hidden = false;
    showMessage("", "");

    document.getElementById("manage-books").scrollIntoView({ behavior: "smooth" });
    document.getElementById("title").focus();
}


// =========================
// 6. DELETE BOOK
// =========================

function deleteBook(index) {
    var sure = confirm("Delete \"" + books[index].title + "\"?");

    if (sure == true) {
        books.splice(index, 1);

        // if we were editing, the list moved: start the form again
        if (editIndex != -1) {
            clearForm();
        }
        showMessage("Book deleted.", "ok");
        showBooks();
        updateCards();
        showOverdue();
    }
}


// =========================
// 7. OVERDUE BOOKS
// =========================

function showOverdue() {
    var table = document.getElementById("overdueTable");
    table.innerHTML = "";
    var count = 0;

    for (var i = 0; i < borrowed.length; i++) {
        var late = daysLate(borrowed[i].dueDate);

        // show only books that are late and not returned
        if (late > 0 && borrowed[i].returned == false) {
            var book = findBook(borrowed[i].bookId);
            var row = document.createElement("tr");

            makeCell(row, borrowed[i].member);
            makeCell(row, book ? book.title : "(deleted book)");
            makeCell(row, borrowed[i].dueDate);
            makeCell(row, late);
            makeCell(row, late * finePerDay + " EGP");

            var action = makeCell(row, "");
            (function (index) {
                action.appendChild(makeButton("Mark Returned", "done", function () { returnBook(index); }));
            })(i);

            table.appendChild(row);
            count++;
        }
    }

    if (count == 0) {
        var emptyRow = document.createElement("tr");
        var cell = makeCell(emptyRow, "No overdue books. 🎉");
        cell.colSpan = 6;
        cell.className = "empty";
        table.appendChild(emptyRow);
    }
}

function returnBook(index) {
    borrowed[index].returned = true;
    showOverdue();
    updateCards();
}


// =========================
// 8. DASHBOARD CARDS
// =========================

function updateCards() {
    var totalBooks = 0;
    var issued = 0;
    var overdue = 0;
    var fines = 0;

    // add all book quantities
    for (var i = 0; i < books.length; i++) {
        totalBooks = totalBooks + books[i].quantity;
    }

    // count issued books, overdue books and fines
    for (var j = 0; j < borrowed.length; j++) {
        if (borrowed[j].returned == false) {
            issued = issued + 1;

            var late = daysLate(borrowed[j].dueDate);
            if (late > 0) {
                overdue = overdue + 1;
                fines = fines + late * finePerDay;
            }
        }
    }

    document.getElementById("totalBooks").textContent = totalBooks;
    document.getElementById("totalIssued").textContent = issued;
    document.getElementById("totalOverdue").textContent = overdue;
    document.getElementById("totalFines").textContent = fines + " EGP";
}


// =========================
// 9. CLEAR FORM
// =========================

function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("category").value = "";
    document.getElementById("quantity").value = "";

    editIndex = -1;

    document.getElementById("formTitle").textContent = "Add New Book";
    document.getElementById("saveBtn").textContent = "Add Book";
    document.getElementById("cancelBtn").hidden = true;
}


// =========================
// 10. START (the page is ready when this runs)
// =========================

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("bookForm").addEventListener("submit", saveBook);
    document.getElementById("cancelBtn").onclick = function () {
        clearForm();
        showMessage("", "");
    };

    showBooks();
    showOverdue();
    updateCards();
});
