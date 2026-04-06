import { Types } from "mongoose";
import BookModel, { BookInput, BookDocument } from "../models/book";
import UserModel, { UserDocument } from "../models/user";

/**
 *
 * Description: Service to handle operations related to books.
 * Provides methods to create, read, update, and delete books,
 * as well as to search for books by author, mark books as sold, and search only for available books.
 *
 * Methods:
 * - getBooks: Retrieves all books.
 * - addBook: Adds a new book.
 * - findBookById: Finds a book by its ID.
 * - findBooks: Finds all available books (not sold).
 * - findBookByAuthor: Finds books by author (case-insensitive).
 * - removeBook: Deletes a book by its ID.
 * - markBookAsSold: Marks a book as sold and assigns a buyer.
 * - getAvailableBooks: Retrieves all available books (not sold).
 * - getSoldBooks: Retrieves all sold books.
 * - updateBook: Updates a book by its ID.
 * - buyBook: Allows a user to buy a book if it is available (there should be a method to check availability).
 *
 * Error handling: Each method handles errors and throws exceptions with descriptive messages.
 */

class BookService {
  public getBooks(): Promise<BookDocument[]> {
    return BookModel.find();
  }

  public addBook(bookInput: BookInput): Promise<BookDocument> {
    return BookModel.create({ ...bookInput, isSold: false });
  }

  public findBookById(bookId: string): Promise<BookDocument | null> {
    return BookModel.findById(bookId);
  }

  public findBooks(): Promise<BookDocument[]> {
    return BookModel.find({ isSold: false });
  }

  public findBooksByAuthor(author: string): Promise<BookDocument[]> {
    return BookModel.find({ author: author.toLowerCase() });
  }

  // hard delete - ¿?
  public async removeBook(bookId: string): Promise<boolean> {
    const deleteBook: BookDocument | null =
      await BookModel.findByIdAndDelete(bookId);

    if (!deleteBook) return false;

    return true;
  }

  public async markBookAsSold(
    bookId: string,
    buyerId: string,
  ): Promise<BookDocument | null> {
    const buyer: UserDocument | null = await UserModel.findById(buyerId);

    if (!buyer) throw new Error("Buyer not found");

    const book: BookDocument | null = await BookModel.findOneAndUpdate(
      { _id: bookId, isSold: false },
      {
        isSold: true,
        buyerId: buyer._id,
      },
      { new: true },
    );

    if (!book) throw new Error("Book not found");

    return book;
  }

  public getAvailableBooks(): Promise<BookDocument[]> {
    return this.findBooks();
  }

  public getSoldBooks(): Promise<BookDocument[]> {
    return BookModel.find({ isSold: true });
  }

  public updateBook(
    bookId: string,
    bookUpdate: BookDocument,
  ): Promise<BookDocument | null> {
    return BookModel.findByIdAndUpdate(bookId, bookUpdate, { new: true });
  }

  public async buyBook(bookId: string, buyerId: string): Promise<string | null> {

    const existingBook: BookDocument | null = await this.findBookById(bookId);

    if(!existingBook) return null
    if(existingBook.isSold === true) return null

    const buyBook: BookDocument | null = await this.markBookAsSold(bookId, buyerId);

    if (!buyBook) return null;

    return `El libro ${buyBook.title} ha sido comprado por el usuario con ID ${buyerId}.`;

  }
}

export default new BookService();
