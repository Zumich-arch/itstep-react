interface HeaderProps {
  totalCount: number;
  completedCount: number;
}

export function Header({ totalCount, completedCount }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-title-group">
        <span className="header-icon">📝</span>
        <h1>Мій Список Завдань</h1>
      </div>
      <p className="header-subtitle">
        {totalCount > 0
          ? `Виконано ${completedCount} з ${totalCount} завдань`
          : "Додайте своє перше завдання"}
      </p>
    </header>
  );
}
