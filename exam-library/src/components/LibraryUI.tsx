import { useEffect, useRef, type ReactNode } from "react";
import type { useTableControls } from "./tableControls";
import styles from "../library.module.css";

export function PageHeading({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  return (
    <div className={styles.heading}>
      <div><h1>{title}</h1><p>Записів: {count}</p></div>
      {children}
    </div>
  );
}

export function TableControls({ controls, options, placeholder }: {
  controls: ReturnType<typeof useTableControls>;
  options: [string, string][];
  placeholder: string;
}) {
  return (
    <div className={styles.toolbar}>
      <label>Пошук<input type="search" placeholder={placeholder} value={controls.query} onChange={(event) => controls.change("q", event.target.value)} /></label>
      <label>Сортувати за<select value={controls.sort} onChange={(event) => controls.change("sort", event.target.value)}>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select></label>
    </div>
  );
}

export function RecordsTable({ headers, empty, children }: { headers: string[]; empty: boolean; children: ReactNode }) {
  if (empty) return <p className={styles.empty}>Записів не знайдено</p>;
  return (
    <div className={styles.tableWrap} tabIndex={0} aria-label="Таблиця записів" role="region">
      <table>
        <thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="dialog-title" onCancel={(event) => {
      event.preventDefault();
      close();
    }}>
      <div className={styles.dialogHeader}>
        <h2 id="dialog-title">{title}</h2>
        <button type="button" className={styles.secondary} aria-label="Закрити" onClick={close}>×</button>
      </div>
      {children}
    </dialog>
  );
}

export function FormActions({ close, pending, label = "Зберегти" }: { close: () => void; pending: boolean; label?: string }) {
  return (
    <div className={styles.formActions}>
      <button type="button" className={styles.secondary} onClick={close}>Скасувати</button>
      <button type="submit" disabled={pending}>{label}</button>
    </div>
  );
}
