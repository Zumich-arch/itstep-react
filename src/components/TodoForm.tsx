import type { FormEvent } from 'react';
import type { SortOrder } from '../types';

interface TodoFormProps {
  inputValue: string;
  onInputChange: (value: string) => void;
  onAdd: () => void;
  onToggleSort: () => void;
  sortOrder: SortOrder;
}

function TodoForm({
  inputValue,
  onInputChange,
  onAdd,
  onToggleSort,
  sortOrder,
}: TodoFormProps) {
  // форма дозволяє додавати і кнопкою, і клавішею Enter
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAdd();
  };

  let sortLabel = 'Сортувати';
  if (sortOrder === 'asc') sortLabel = 'Сортування: А-Я';
  if (sortOrder === 'desc') sortLabel = 'Сортування: Я-А';

  return (
    <form className="controls" onSubmit={handleSubmit}>
      <input
        type="text"
        id="todo-input"
        placeholder="Що потрібно зробити?"
        value={inputValue}
        onChange={(e) => onInputChange(e.target.value)}
        autoComplete="off"
      />
      <button type="submit" id="add-button" title="Додати задачу">
        <span className="btn-icon">＋</span> Додати
      </button>
      <button
        type="button"
        id="sort-button"
        onClick={onToggleSort}
        title="Сортувати за алфавітом"
      >
        <span className="btn-icon">⇅</span> {sortLabel}
      </button>
    </form>
  );
}

export default TodoForm;
