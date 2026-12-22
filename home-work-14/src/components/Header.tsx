import { useAppSelector } from "../store/hooks";
import styles from "./Header.module.css";
// src/components/Header.tsx

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export function Header({
  title = "Task List",
  subtitle = "Організуй свої щоденні справи та завдання",
}: HeaderProps) {
  const action = useAppSelector((state) => state.counter.action);
  return (
    <header className={styles["app-header"]}>
      <div className={styles["app-header__icon-wrapper"]}>
        <span className={styles["app-header__icon"]}>📋</span>
      </div>
      <h1 className={styles["app-header__title"]}>{title}{action && " · " + action}</h1>
      <p className={styles["app-header__subtitle"]}>{subtitle}</p>
    </header>
  );
}
