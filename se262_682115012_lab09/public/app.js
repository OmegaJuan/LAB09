console.log("app.js loaded");



async function loadBooks() {
  // TODO 13: fetch("/books") and convert to JSON
  const q = document.getElementById("search")?.value || "";
const res = await fetch(`/books/search?q=${encodeURIComponent(q)}`);

  const books = await res.json();

  

window.addEventListener("DOMContentLoaded", loadBooks);
  // TODO 14: render books into #book-list
  const list = document.getElementById("book-list");

list.innerHTML = books
  .map((b) => `<div>${b.bookNo}. ${b.bookName}</div>`)
  .join("");

  //delete books
  list.innerHTML = books
  .map(
    (b) => `
    <div>
      ${b.bookNo}. ${b.bookName}
      <form action="/books/delete/${b.bookNo}" method="POST" style="display:inline">
        <button type="submit">Delete</button>
      </form>
    </div>
  `
  )
  .join("");

}




document.getElementById("search").addEventListener("input", loadBooks);

window.addEventListener("DOMContentLoaded", loadBooks);
