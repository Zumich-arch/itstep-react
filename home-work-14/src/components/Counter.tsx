import styles from "./Counter.module.css";

import { increment, decrement, incrementByAmount, decrementByAmount } from "../store/slices/counterSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";



export function Counter() {

  const count = useAppSelector((state) => state.counter.value)
  const dispatch = useAppDispatch()

  return (
    <section className={styles["simple-counter"]} aria-label="Лічильник">
      <h2 className={styles["simple-counter__title"]}>Лічильник</h2>
      <p className={styles["simple-counter__value"]}>{count}</p>

      <div className={styles["simple-counter__buttons"]}>
        <button
          type="button"
          className={styles["simple-counter__btn"] + " " + styles["simple-counter__btn--plus"]}
          onClick={() => dispatch(increment())}
        >
          +1
        </button>
        <button
          type="button"
          className={styles["simple-counter__btn"] + " " + styles["simple-counter__btn--minus"]}
          onClick={() => dispatch(decrement())}
        >
          -1
        </button>
        <button
          type="button"
          className={styles["simple-counter__btn"] + " " + styles["simple-counter__btn--plus"]}
          onClick={() => dispatch(incrementByAmount(2))}
        >
          +2
        </button>
        <button
          type="button"
          className={styles["simple-counter__btn"] + " " + styles["simple-counter__btn--minus"]}
          onClick={() => dispatch(decrementByAmount(2))}
        >
          -2
        </button>
        <button
          type="button"
          className={styles["simple-counter__btn"] + " " + styles["simple-counter__btn--plus"]}
          onClick={() => dispatch(incrementByAmount(3))}
        >
          +3
        </button>
        <button
          type="button"
          className={styles["simple-counter__btn"] + " " + styles["simple-counter__btn--minus"]}
          onClick={() => dispatch(decrementByAmount(3))}
        >
          -3
        </button>
      </div>
    </section>
  );
}
