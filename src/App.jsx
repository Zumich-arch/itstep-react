import { useState } from 'react';
import RestaurantPage from './components/Restaurant.jsx';
import LoginForm from './components/LoginForm.jsx';

function LoginPage() {
  return <LoginForm title="Вхід в обліковий запис" />;
}

const pages = [
  { id: 1, label: 'Завдання 1–2: Ресторан', component: RestaurantPage },
  { id: 3, label: 'Завдання 3: Логін і пароль', component: LoginPage },
];

function App() {
  const [current, setCurrent] = useState(1);

  const page = pages.find((p) => p.id === current);
  const Page = page.component;

  return (
    <div className="app">
      <header className="header">
        <nav className="menu">
          {pages.map((p) => (
            <button
              key={p.id}
              className={p.id === current ? 'tab active' : 'tab'}
              onClick={() => setCurrent(p.id)}
            >
              {p.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="main">
        <Page />
      </main>
    </div>
  );
}

export default App;
