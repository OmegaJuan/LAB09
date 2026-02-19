import { Request, Response } from "express";
import { readBooks, searchBooks, addBook } from "../services/FileDb";

export function home(req: Request, res: Response) {
  res.render("home");
}

export function listBooks(req: Request, res: Response) {
  const books = readBooks();
  res.render("books", { books });
}

export function search(req: Request, res: Response) {
  const name = (req.query.name as string || "").trim();

  const books = name
    ? searchBooks(name)
    : readBooks();

  res.render("books", { books });
}

export function createBook(req: Request, res: Response) {
  const bookName = req.body.bookName?.trim();

  if (!bookName) {
    return res.status(400).send("Book name required");
  }

  addBook(bookName);

  res.redirect("/books");
}
