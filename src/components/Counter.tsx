import styles from "./Counter.module.css";
// src/components/Counter.tsx
import type { FilterStatus } from "../types";

interface CounterProps {
  total: number;
  completed: number;
  currentFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
}

export function Counter({
  total,
  completed,
  currentFilter,
  onFilterChange,
}: CounterProps) {
  const active = Math.max(0, total - completed);
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className={styles["counter"]} aria-label="Статистика завдань та фільтри">
      <div className={styles["counter__grid"]}>
        <button
          type="button"
          className={`${styles["counter__card"]} ${styles["counter__card--total"]} ${
            currentFilter === "all" ? styles["counter__card--selected"] : ""
          }`}
          aria-pressed={currentFilter === "all"}
          onClick={() => onFilterChange("all")}
          title="Показати всі завдання"
        >
          <span className={styles["counter__label"]}>Всього</span>
          <span className={styles["counter__value"]}>{total}</span>
        </button>

        <button
          type="button"
          className={`${styles["counter__card"]} ${styles["counter__card--active"]} ${
            currentFilter === "active" ? styles["counter__card--selected"] : ""
          }`}
          aria-pressed={currentFilter === "active"}
          onClick={() => onFilterChange("active")}
          title="Показати тільки активні"
        >
          <span className={styles["counter__label"]}>В процесі</span>
          <span className={styles["counter__value"]}>{active}</span>
        </button>

        <button
          type="button"
          className={`${styles["counter__card"]} ${styles["counter__card--completed"]} ${
            currentFilter === "completed" ? styles["counter__card--selected"] : ""
          }`}
          aria-pressed={currentFilter === "completed"}
          onClick={() => onFilterChange("completed")}
          title="Показати тільки виконані"
        >
          <span className={styles["counter__label"]}>Виконано</span>
          <span className={styles["counter__value"]}>{completed}</span>
        </button>
      </div>

      <div className={styles["counter__progress"]}>
        <div className={styles["counter__progress-info"]}>
          <span className={styles["counter__progress-label"]}>Прогрес виконання</span>
          <span className={styles["counter__progress-value"]}>{percentage}%</span>
        </div>
        <div className={styles["counter__progress-bar"]}>
          <div
            className={styles["counter__progress-fill"]}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </section>
  );
}
