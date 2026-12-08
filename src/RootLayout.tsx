import { Link, NavLink, Outlet } from "react-router";
import styles from "./library.module.css";

const links = [
  ["/books", "Книги"],
  ["/visitors", "Відвідувачі"],
  ["/cards", "Картки видачі"],
  ["/statistics", "Статистика"],
];

export function RootLayout() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/books" className={styles.brand}>Менеджер бібліотеки</Link>
          <nav aria-label="Розділи бібліотеки">
            {links.map(([path, label]) => (
              <NavLink key={path} to={path} className={({ isActive }) => isActive ? styles.active : undefined}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className={styles.main}><Outlet /></main>
    </>
  );
}

export function RouteMessage({ missing = false }: { missing?: boolean }) {
  return (
    <section className={styles.notice}>
      <h1>{missing ? "404 — Сторінку не знайдено" : "Сталася помилка"}</h1>
      <Link to="/books">До списку книг</Link>
    </section>
  );
}
