import clsx from 'clsx';
import styles from './Counter.module.css';

interface CounterProps {
  total: number;
  completed: number;
}

function Counter({ total, completed }: CounterProps) {
  return (
    <div className={styles.counter}>
      <div className={clsx(styles.badge, styles.total)}>
        <span>Усього задач</span>
        <span className={styles.value}>{total}</span>
      </div>
      <div className={clsx(styles.badge, styles.done)}>
        <span>Виконано</span>
        <span className={styles.value}>{completed}</span>
      </div>
    </div>
  );
}

export default Counter;
