import express, { Request, Response } from "express";
import path from "path";
import { addBook, readBooks, deleteBook, searchBooks } from "./services/FileDb";

const app = express();
const PORT = process.env.PORT || 3000;

// TODO 5: Add middleware for HTML form + JSON + static files
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/", (req: Request, res: Response) => {
  // TODO 6: Send public/index.html
  res.sendFile(path.join(process.cwd(), "src", "index.html"));

});

app.get("/books", (req: Request, res: Response) => {
  // TODO 7: Return all books as JSON
  const books = readBooks(); return res.json(books);

});

app.post("/books/add", (req: Request, res: Response) => {
  try {
    // TODO 8: Read bookName from req.body.bookName and validate (trim it)
    // If empty -> 
    const bookName = req.body.bookName?.trim();
    if (!bookName) {
      return res.status(400).send("bookName is required");
    }
    // TODO 9: Call addBook(bookName)
    addBook(bookName)

    // TODO 10: Redirect to "/" after success
    // Hint: return res.redirect("/");
    return res.redirect("/");
 
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
//delete
app.post("/books/delete/:bookNo", (req: Request, res: Response) => {
  const bookNo = Number(req.params.bookNo);

  deleteBook(bookNo);

  return res.redirect("/");
});

//search
app.get("/books/search", (req: Request, res: Response) => {
  const q = (req.query.q as string || "").trim();

  if (!q) {
    return res.json(readBooks());
  }

  const result = searchBooks(q);
  return res.json(result);
});
