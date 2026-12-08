import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { loadLibrary, saveLibrary, today } from "../services/libraryStorage";
import type { Book, Visitor } from "../types";

type BookFields = Omit<Book, "id">;
type VisitorFields = Omit<Visitor, "id">;

function nextId(prefix: string, records: { id: string }[]) {
  const ids = new Set(records.map((record) => record.id));
  let number = records.length + 1;
  while (ids.has(prefix + String(number).padStart(2, "0"))) number++;
  return prefix + String(number).padStart(2, "0");
}

function useLibraryState() {
  const [library, setLibrary] = useState(loadLibrary);

  useEffect(() => saveLibrary(library), [library]);

  function saveBook(input: BookFields, id?: string) {
    setLibrary((current) => ({
      ...current,
      books: id
        ? current.books.map((book) => book.id === id ? { ...input, id } : book)
        : [...current.books, { ...input, id: nextId("К-", [...current.books, ...current.cards.filter((card) => card.bookTitle).map((card) => ({ id: card.bookId }))]) }],
    }));
  }

  function removeBook(book: Book) {
    setLibrary((current) => {
      if (current.cards.some((card) => card.bookId === book.id && !card.returnDate)) return current;

      return {
        ...current,
        books: current.books.filter(({ id }) => id !== book.id),
        cards: current.cards.map((card) => card.bookId === book.id ? { ...card, bookTitle: book.title } : card),
      };
    });
  }

  function saveVisitor(input: VisitorFields, id?: string) {
    setLibrary((current) => ({
      ...current,
      visitors: id
        ? current.visitors.map((visitor) => visitor.id === id ? { ...input, id } : visitor)
        : [...current.visitors, { ...input, id: nextId("В-", current.visitors) }],
    }));
  }

  function borrow(bookId: string, visitorId: string) {
    const date = today();
    setLibrary((current) => {
      const book = current.books.find(({ id }) => id === bookId);
      if (!book || book.copies < 1 || !current.visitors.some(({ id }) => id === visitorId)) return current;

      return {
        ...current,
        books: current.books.map((book) => book.id === bookId ? { ...book, copies: book.copies - 1 } : book),
        cards: [...current.cards, {
          id: nextId("ВИД-", current.cards),
          bookId,
          visitorId,
          borrowDate: date,
          returnDate: null,
        }],
      };
    });
  }

  function returnBook(id: string) {
    const date = today();
    setLibrary((current) => {
      const card = current.cards.find((item) => item.id === id);
      if (!card || card.returnDate) return current;

      return {
        ...current,
        books: current.books.map((book) => book.id === card.bookId ? { ...book, copies: book.copies + 1 } : book),
        cards: current.cards.map((item) => item.id === id ? { ...item, returnDate: date } : item),
      };
    });
  }

  return { ...library, saveBook, removeBook, saveVisitor, borrow, returnBook };
}

const LibraryContext = createContext<ReturnType<typeof useLibraryState> | null>(null);

export function LibraryProvider({ children }: { children: ReactNode }) {
  return <LibraryContext value={useLibraryState()}>{children}</LibraryContext>;
}

// eslint-disable-next-line react/only-export-components -- Провайдер і хук використовують один контекст.
export function useLibrary() {
  const library = useContext(LibraryContext);
  if (!library) throw new Error("Потрібен LibraryProvider");
  return library;
}
