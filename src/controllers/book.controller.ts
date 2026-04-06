import { Request, Response } from "express";
import bookService from "../services/book.service";
import { BookDocument, BookInput } from "../models/book";
import { error } from "console";

class BookController {
  public async createBook(req: Request, res: Response): Promise<void> {
    try {
      const newBook = await bookService.addBook(req.body as BookInput);
      res.status(201).json(newBook);
    } catch (err) {
      res.status(500).json({message: "Error creating book"});
    }
  }

  public async getBooks(req: Request, res: Response): Promise<void> {
    try {
      const books = await bookService.getBooks();
      res.status(200).json(books);
    } catch (error) {
      res.status(500).json({ message: "Error fetching books" });
    }
  }

  public async getOneBook(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id ?? "";
      const book = await bookService.findBookById(id);
      if (book) {
        res.status(200).json(book);
      } else {
        res.status(404).json({ message: "Book not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Error fetching book" });
    }
  }

  public async deleteBook(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id ?? "";
      const success = await bookService.removeBook(id);
      if (success) {
        res.status(204).send();
      } else {
        res.status(404).json({ message: "Book not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Error deleting book" });
    }
  }

  public async updateBook(req: Request, res: Response): Promise<void> {
    try {
      const bookId = req.params.id ?? "";

      const existingBook: BookDocument | null = await bookService.findBookById(bookId);
      
      if (!existingBook) {
        res.status(404).json({message: "Book not found"});
        return;
      } 

      const updateBook: BookDocument | null = await bookService.updateBook(
        bookId,
        req.body as BookDocument,
      );

      res.status(200).json(updateBook);

    } catch (err) {
      res.status(500).json(err);
    }
  }

  public async getBooksByAuthor(req: Request, res: Response): Promise<void> {
    try {
      const author = req.params.id ?? "";

      if (!author) {
        res.status(400).json({ message: "Author is required" });
        return;
      }

      const books: BookDocument[] = await bookService.findBooksByAuthor(author);
      res.status(200).json(books);
    } catch (err) {
      res.status(500).json({ message: "Error fetching books by author" });
    }
  }

  public async buyBook(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.params.userId ?? "";
      const bookId = req.params.bookId ?? "";
      const message = await bookService.buyBook(userId, bookId);
      if (message) {
        res.status(200).json({ message });
      } else {
        res.status(404).json({ message: "Book not found or already sold" });
      }
    } catch (error) {
      res.status(500).json({ message: "Error buying book" });
    }
  }
}

export default new BookController();
