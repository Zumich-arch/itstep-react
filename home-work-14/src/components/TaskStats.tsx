import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectCounts, selectFilter, setFilter } from "../store/slices/tasksSlice";
import styles from "./TaskStats.module.css";



export function TaskStats() {
  const { total, completed, active } = useAppSelector(selectCounts);
  const currentFilter = useAppSelector(selectFilter);
  const dispatch = useAppDispatch();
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
          onClick={() => dispatch(setFilter("all"))}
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
          onClick={() => dispatch(setFilter("active"))}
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
          onClick={() => dispatch(setFilter("completed"))}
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
