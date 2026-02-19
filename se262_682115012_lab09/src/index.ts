import express from "express";
import path from "path";
import * as bookController from "./controllers/bookController";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src", "views"));

app.get("/", bookController.home);
app.get("/books", bookController.listBooks);
app.get("/books/search", bookController.search);
app.post("/books", bookController.createBook);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
