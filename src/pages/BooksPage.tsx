import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type z } from "zod";
import { bookSchema } from "../schemas";
import { useLibrary } from "../context/LibraryContext";
import type { Book } from "../types";
import { FormActions, Modal, PageHeading, RecordsTable, TableControls } from "../components/LibraryUI";
import { compare, matches, useTableControls } from "../components/tableControls";
import styles from "../library.module.css";

type BookFields = z.infer<typeof bookSchema>;
const fields = [
  { name: "title", label: "Назва", type: "text" },
  { name: "author", label: "Автор", type: "text" },
  { name: "publisher", label: "Видавництво", type: "text" },
  { name: "year", label: "Рік", type: "number" },
  { name: "pages", label: "Сторінок", type: "number" },
  { name: "copies", label: "Доступні примірники", type: "number" },
] as const;

function BookForm({ book, close }: { book?: Book; close: () => void }) {
  const { saveBook } = useLibrary();
  const { register, handleSubmit, formState } = useForm<BookFields>({
    defaultValues: book ?? { title: "", author: "", publisher: "", copies: 0 },
    resolver: zodResolver(bookSchema),
  });
  return (
    <Modal title={book ? "Редагувати книгу" : "Нова книга"} close={close}>
      <form noValidate className={styles.form} onSubmit={handleSubmit((data) => {
        saveBook(data, book?.id);
        close();
      })}>
        {fields.map(({ name, label, type }) => (
          <label key={name}>{label}
            <input type={type} aria-invalid={!!formState.errors[name]} {...register(name, { valueAsNumber: type === "number" })} />
            {formState.errors[name] && <span className={styles.error} role="alert">{formState.errors[name]?.message}</span>}
          </label>
        ))}
        <FormActions close={close} pending={formState.isSubmitting} />
      </form>
    </Modal>
  );
}

export function BooksPage() {
  const { books, cards, removeBook } = useLibrary();
  const [editing, setEditing] = useState<Book | "new" | null>(null);
  const [notice, setNotice] = useState("");
  const controls = useTableControls("title");
  const visible = books
    .filter((book) => matches(controls.query, book.title, book.author, book.publisher))
    .sort((a, b) => {
      if (controls.sort === "copies") return b.copies - a.copies;
      if (controls.sort === "author") return compare(a.author, b.author);
      return compare(a.title, b.title);
    });

  function remove(book: Book) {
    setNotice("");
    if (cards.some((card) => card.bookId === book.id && !card.returnDate)) {
      setNotice("Спочатку поверніть видані примірники книги «" + book.title + "».");
      return;
    }
    if (confirm("Видалити книгу «" + book.title + "»?")) removeBook(book);
  }

  return (
    <>
      <PageHeading title="Книги" count={books.length}>
        <button onClick={() => setEditing("new")}>Додати книгу</button>
      </PageHeading>
      <TableControls controls={controls} options={[["title", "Назвою"], ["author", "Автором"], ["copies", "Кількістю примірників"]]} placeholder="Назва, автор або видавництво" />
      {notice && <p role="alert" className={styles.notice}>{notice}</p>}
      <RecordsTable empty={!visible.length} headers={["ID", "Назва", "Автор", "Рік", "Видавництво", "Сторінок", "В наявності", "Дії"]}>
        {visible.map((book) => (
          <tr key={book.id}>
            <td>{book.id}</td><td><strong>{book.title}</strong></td><td>{book.author}</td><td>{book.year}</td>
            <td>{book.publisher}</td><td>{book.pages}</td><td>{book.copies}</td>
            <td><div className={styles.rowActions}>
              <button className={styles.secondary} onClick={() => setEditing(book)}>Редагувати</button>
              <button className={styles.danger} onClick={() => remove(book)}>Видалити</button>
            </div></td>
          </tr>
        ))}
      </RecordsTable>
      {editing && <BookForm book={editing === "new" ? undefined : editing} close={() => setEditing(null)} />}
    </>
  );
}
