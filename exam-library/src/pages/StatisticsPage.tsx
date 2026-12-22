import { useMemo } from "react";
import { useLibrary } from "../context/LibraryContext";
import { compare } from "../components/tableControls";
import styles from "../library.module.css";

function topFive(ids: string[], name: (id: string) => string) {
  const counts = new Map<string, number>();
  for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);

  return Array.from(counts, ([id, total]) => ({ id, name: name(id), total }))
    .sort((a, b) => b.total - a.total || compare(a.name, b.name))
    .slice(0, 5);
}

function Ranking({ title, entries }: { title: string; entries: ReturnType<typeof topFive> }) {
  return (
    <section className={styles.ranking}>
      <h2>{title}</h2>
      {entries.length ? (
        <ol>{entries.map((entry) => (
          <li key={entry.id}><span>{entry.name}</span><strong>{entry.total}</strong></li>
        ))}</ol>
      ) : <p>Ще немає виданих книг</p>}
    </section>
  );
}

export function StatisticsPage() {
  const { books, visitors, cards } = useLibrary();
  const rankings = useMemo(() => ({
    books: topFive(cards.map((card) => card.bookId), (id) =>
      books.find((book) => book.id === id)?.title ?? cards.find((card) => card.bookId === id)?.bookTitle ?? id),
    visitors: topFive(cards.map((card) => card.visitorId), (id) =>
      visitors.find((visitor) => visitor.id === id)?.fullName ?? id),
  }), [books, cards, visitors]);

  return (
    <>
      <div className={styles.heading}><h1>Статистика</h1></div>
      <div className={styles.rankings}>
        <Ranking title="Топ-5 книг за кількістю видач" entries={rankings.books} />
        <Ranking title="Топ-5 відвідувачів за кількістю видач" entries={rankings.visitors} />
      </div>
    </>
  );
}
