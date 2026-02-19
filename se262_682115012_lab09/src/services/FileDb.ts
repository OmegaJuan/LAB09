import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {
 
  if (!fs.existsSync(dbPath)) {
    fs.mkdirSync(path.dirname(dbPath), {recursive: true});
    fs.writeFileSync(
      dbPath,
      JSON.stringify({books: [] }, null, 2),
      "utf-8"
    )};
    const text = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(text);
  }
  // TODO 1
  
  


// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
  // TODO 2
  
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books
  // TODO 3
  return readDb().books; 
}

export function addBook(bookName: string): Book {

  // TODO 4:
  // - read db
  // - find max bookNo
  // - create newBook { bookNo: max+1, bookName }
  // - push, write db
  // - return newBook
  const db = readDb();
  const maxBookNo = 
    db.books.length === 0
    ? 0
    : Math.max(...db.books.map((b) => b.bookNo));
    const newBook: Book = {
      bookNo: maxBookNo + 1,
      bookName,
    }
    db.books.push(newBook);
    writeDb(db);
    return newBook;

  // TODO 4
}

//challenge deleteBook
export function deleteBook(bookNo: number): void {
  const db = readDb();

  db.books = db.books.filter((b) => b.bookNo !== bookNo);

  writeDb(db);
}

//search
export function searchBooks(keyword: string): Book[] {
  const db = readDb();

  return db.books.filter((b) =>
    b.bookName.toLowerCase().includes(keyword.toLowerCase())
  );
}



