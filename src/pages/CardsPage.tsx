import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type z } from "zod";
import { cardSchema } from "../schemas";
import { useLibrary } from "../context/LibraryContext";
import { FormActions, Modal, PageHeading, RecordsTable, TableControls } from "../components/LibraryUI";
import { compare, matches, useTableControls } from "../components/tableControls";
import styles from "../library.module.css";

type CardFields = z.infer<typeof cardSchema>;

function CardForm({ close }: { close: () => void }) {
  const { books, visitors, borrow } = useLibrary();
  const available = books.filter(({ copies }) => copies > 0);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CardFields>({
    resolver: zodResolver(cardSchema),
    defaultValues: { visitorId: "", bookId: "" },
  });
  return (
    <Modal title="Видати книгу" close={close}>
      <form noValidate className={styles.form} onSubmit={handleSubmit(({ bookId, visitorId }) => {
        borrow(bookId, visitorId);
        close();
      })}>
        <label>Відвідувач
          <select aria-invalid={!!errors.visitorId} {...register("visitorId")}>
            <option value="">Оберіть відвідувача</option>
            {visitors.map((person) => <option key={person.id} value={person.id}>{person.fullName}</option>)}
          </select>
          {errors.visitorId && <span className={styles.error} role="alert">{errors.visitorId.message}</span>}
        </label>
        <label>Книга
          <select aria-invalid={!!errors.bookId} {...register("bookId")}>
            <option value="">Оберіть книгу</option>
            {available.map((book) => <option key={book.id} value={book.id}>{book.title} ({book.copies})</option>)}
          </select>
          {errors.bookId && <span className={styles.error} role="alert">{errors.bookId.message}</span>}
        </label>
        <FormActions close={close} pending={isSubmitting || !available.length || !visitors.length} label="Видати" />
      </form>
    </Modal>
  );
}

export function CardsPage() {
  const { books, visitors, cards, returnBook } = useLibrary();
  const [open, setOpen] = useState(false);
  const controls = useTableControls("borrowDate");
  const visible = cards.map((card) => ({
    ...card,
    book: card.bookTitle ?? books.find(({ id }) => id === card.bookId)?.title ?? card.bookId,
    visitor: visitors.find(({ id }) => id === card.visitorId)?.fullName ?? card.visitorId,
  })).filter((card) => matches(controls.query, card.id, card.book, card.visitor, card.borrowDate, card.returnDate ?? ""))
    .sort((a, b) => controls.sort === "returnDate"
      ? compare(b.returnDate ?? "", a.returnDate ?? "")
      : compare(b.borrowDate, a.borrowDate) || compare(b.id, a.id));

  return (
    <>
      <PageHeading title="Картки видачі" count={cards.length}>
        <button onClick={() => setOpen(true)}>Видати книгу</button>
      </PageHeading>
      <TableControls controls={controls} options={[["borrowDate", "Датою видачі"], ["returnDate", "Датою повернення"]]} placeholder="Книга, відвідувач, номер або дата" />
      <RecordsTable empty={!visible.length} headers={["ID", "Відвідувач", "Книга", "Видано", "Повернено"]}>
        {visible.map((card) => (
          <tr key={card.id}>
            <td>{card.id}</td><td>{card.visitor}</td><td><strong>{card.book}</strong></td><td>{card.borrowDate}</td>
            <td>{card.returnDate ?? <button className={styles.secondary} onClick={() => returnBook(card.id)}>↩ Повернути</button>}</td>
          </tr>
        ))}
      </RecordsTable>
      {open && <CardForm close={() => setOpen(false)} />}
    </>
  );
}
