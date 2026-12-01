// Book data shared by ALL pages (home search, catalog, book details, borrowing history, dashboard).
// To add a book: copy one line, change the values, and put its cover in images/<id>.jpg
// year / pages / chapters are optional (some books don't have them yet).
// Note: pages/chapters can differ between editions - check them against your copy.
// "quantity" (used by the Librarian Dashboard) is sample data: every title starts with 3 copies.
// Values starting with "≈" are approximate.
const BOOKS = [
  { id: "1", title: "Clean Code", author: "Robert C. Martin", category: "Software Engineering", availability: "Available", quantity: 3, year: 2025, pages: 672, chapters: 37 },
  { id: "2", title: "The Clean Coder", author: "Robert C. Martin", category: "Software Engineering", availability: "Borrowed", quantity: 3, year: 2011, pages: 256, chapters: 14 },
  { id: "3", title: "Clean Architecture", author: "Robert C. Martin", category: "Software Engineering", availability: "Available", quantity: 3, year: 2017, pages: 432, chapters: 34 },
  { id: "4", title: "Refactoring", author: "Martin Fowler", category: "Software Engineering", availability: "Available", quantity: 3, year: 1999, pages: 431, chapters: "≈ 15" },
  { id: "5", title: "Design Patterns", author: "Erich Gamma et al.", category: "Software Engineering", availability: "Borrowed", quantity: 3, year: 1994, pages: 395, chapters: 5 },
  { id: "6", title: "Head First Design Patterns", author: "Eric Freeman et al.", category: "Software Engineering", availability: "Available", quantity: 3, year: 2020, pages: 672, chapters: 15 },
  { id: "7", title: "The Pragmatic Programmer", author: "David Thomas, Andrew Hunt", category: "Software Engineering", availability: "Available", quantity: 3, year: 2019, pages: 352, chapters: 9 },
  { id: "8", title: "Code Complete", author: "Steve McConnell", category: "Software Engineering", availability: "Available", quantity: 3, year: 1993, pages: 857, chapters: "≈ 35" },
  { id: "9", title: "The Mythical Man-Month", author: "Frederick P. Brooks Jr.", category: "Software Engineering", availability: "Available", quantity: 3, year: 1995, pages: 322, chapters: 19 },
  { id: "10", title: "Structure and Interpretation of Computer Programs", author: "Harold Abelson, Gerald Jay Sussman", category: "Computer Science", availability: "Available", quantity: 3, year: 1996, pages: 657, chapters: 5 },
  { id: "11", title: "Introduction to Algorithms", author: "Thomas H. Cormen et al.", category: "Algorithms & Data Structures", availability: "Borrowed", quantity: 3, year: 2009, pages: 1312, chapters: 35 },
  { id: "12", title: "Algorithms", author: "Robert Sedgewick, Kevin Wayne", category: "Algorithms & Data Structures", availability: "Available", quantity: 3, year: 2011, pages: 976, chapters: 6 },
  { id: "13", title: "Grokking Algorithms", author: "Aditya Bhargava", category: "Algorithms & Data Structures", availability: "Available", quantity: 3, year: 2016, pages: 256, chapters: 10 },
  { id: "14", title: "Data Structures and Algorithms in Java", author: "Robert Lafore", category: "Algorithms & Data Structures", availability: "Borrowed", quantity: 3, year: 2002, pages: 800, chapters: 15 },
  { id: "15", title: "The C Programming Language", author: "Brian W. Kernighan, Dennis M. Ritchie", category: "C & C++", availability: "Available", quantity: 3, year: 1988, pages: 272, chapters: 8 },
  { id: "16", title: "C Primer Plus", author: "Stephen Prata", category: "C & C++", availability: "Available", quantity: 3, year: 2001, pages: "≈ 900", chapters: "≈ 17" },
  { id: "17", title: "Effective C++", author: "Scott Meyers", category: "C & C++", availability: "Borrowed", quantity: 3, year: 2005, pages: 320, chapters: 9 },
  { id: "18", title: "C++ Primer", author: "Stanley B. Lippman et al.", category: "C & C++", availability: "Available", quantity: 3, year: 2012, pages: 976, chapters: 19 },
  { id: "19", title: "Programming: Principles and Practice Using C++", author: "Bjarne Stroustrup", category: "C & C++", availability: "Available", quantity: 3 },
  { id: "20", title: "Effective Modern C++", author: "Scott Meyers", category: "C & C++", availability: "Borrowed", quantity: 3, year: 2014, pages: 334, chapters: 8 },
  { id: "21", title: "Java: The Complete Reference", author: "Herbert Schildt", category: "Java", availability: "Available", quantity: 3 },
  { id: "22", title: "Effective Java", author: "Joshua Bloch", category: "Java", availability: "Available", quantity: 3, year: 2008, pages: 346, chapters: 11 },
  { id: "23", title: "Head First Java", author: "Kathy Sierra, Bert Bates", category: "Java", availability: "Available", quantity: 3, year: 2022, pages: "≈ 750", chapters: "≈ 17" },
  { id: "24", title: "Core Java Volume I", author: "Cay S. Horstmann", category: "Java", availability: "Available", quantity: 3 },
  { id: "25", title: "Python Crash Course", author: "Eric Matthes", category: "Python", availability: "Available", quantity: 3, year: 2023, pages: 552, chapters: 20 },
  { id: "26", title: "Automate the Boring Stuff with Python", author: "Al Sweigart", category: "Python", availability: "Borrowed", quantity: 3, year: 2019, pages: 592, chapters: 18 },
  { id: "27", title: "Fluent Python", author: "Luciano Ramalho", category: "Python", availability: "Available", quantity: 3, year: 2022, pages: 1012, chapters: 24 },
  { id: "28", title: "Learning Python", author: "Mark Lutz", category: "Python", availability: "Available", quantity: 3, year: 2025, pages: 1169, chapters: "≈ 41" },
  { id: "29", title: "Eloquent JavaScript", author: "Marijn Haverbeke", category: "JavaScript", availability: "Borrowed", quantity: 3, year: 2024, pages: "≈ 450", chapters: 21 },
  { id: "30", title: "You Don't Know JS Yet", author: "Kyle Simpson", category: "JavaScript", availability: "Available", quantity: 3, year: 2020, pages: 143, chapters: 2 },
  { id: "31", title: "JavaScript: The Good Parts", author: "Douglas Crockford", category: "JavaScript", availability: "Available", quantity: 3, year: 2008, pages: 176, chapters: 10 },
  { id: "32", title: "You Don't Know JS", author: "Kyle Simpson", category: "JavaScript", availability: "Borrowed", quantity: 3 },
  { id: "33", title: "HTML and CSS: Design and Build Websites", author: "Jon Duckett", category: "Web Development", availability: "Available", quantity: 3, year: 2011, pages: 490, chapters: 18 },
  { id: "34", title: "Learning Web Design", author: "Jennifer Niederst Robbins", category: "Web Development", availability: "Available", quantity: 3, year: 2018, pages: 778, chapters: 28 },
  { id: "35", title: "CSS Secrets", author: "Lea Verou", category: "Web Development", availability: "Borrowed", quantity: 3, year: 2015, pages: 312, chapters: 7 },
  { id: "36", title: "JavaScript and JQuery", author: "Jon Duckett", category: "Web Development", availability: "Available", quantity: 3, year: 2014, pages: 640, chapters: 13 },
  { id: "37", title: "PHP and MySQL Web Development", author: "Luke Welling, Laura Thomson", category: "Web Development", availability: "Available", quantity: 3 },
  { id: "38", title: "Learning PHP, MySQL & JavaScript", author: "Robin Nixon", category: "Web Development", availability: "Borrowed", quantity: 3 },
  { id: "39", title: "SQL in 10 Minutes, Sams Teach Yourself", author: "Ben Forta", category: "Databases", availability: "Available", quantity: 3 },
  { id: "40", title: "Learning SQL", author: "Alan Beaulieu", category: "Databases", availability: "Available", quantity: 3, year: 2020, pages: 372, chapters: 15 },
  { id: "41", title: "Database System Concepts", author: "Abraham Silberschatz et al.", category: "Databases", availability: "Borrowed", quantity: 3, year: 2010, pages: 1376, chapters: 28 },
  { id: "42", title: "Fundamentals of Database Systems", author: "Ramez Elmasri, Shamkant B. Navathe", category: "Databases", availability: "Available", quantity: 3, year: 2010, pages: 1172, chapters: 27 },
  { id: "43", title: "Computer Networking: A Top-Down Approach", author: "James Kurose, Keith Ross", category: "Networking", availability: "Available", quantity: 3, year: 2016, pages: 864, chapters: 8 },
  { id: "44", title: "Operating System Concepts", author: "Abraham Silberschatz et al.", category: "Operating Systems", availability: "Borrowed", quantity: 3, year: 2018, pages: 1278, chapters: 21 },
  { id: "45", title: "Modern Operating Systems", author: "Andrew S. Tanenbaum, Herbert Bos", category: "Operating Systems", availability: "Available", quantity: 3, year: 2022, pages: 1136, chapters: 13 },
  { id: "46", title: "The Linux Command Line", author: "William Shotts", category: "Operating Systems", availability: "Available", quantity: 3 },
  { id: "47", title: "Grokking Simplicity", author: "Eric Normand", category: "Software Engineering", availability: "Borrowed", quantity: 3 },
  { id: "48", title: "Think Python", author: "Allen B. Downey", category: "Python", availability: "Available", quantity: 3 },
  { id: "49", title: "Programming in Lua", author: "Roberto Ierusalimschy", category: "Programming Languages", availability: "Available", quantity: 3 },
  { id: "50", title: "The Art of Computer Programming, Volume 1", author: "Donald E. Knuth", category: "Computer Science", availability: "Borrowed", quantity: 3 }
];

// Cover image of a book: images/<id>.jpg
function coverOf(book) { return "images/" + book.id + ".jpg"; }
