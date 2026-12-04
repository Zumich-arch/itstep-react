import { useState } from 'react';
import CityFunction from './task1/CityFunction.jsx';
import CityClass from './task2/CityClass.jsx';
import BookFunction from './task3/BookFunction.jsx';
import BookClass from './task4/BookClass.jsx';

const pages = [
  { id: 1, label: 'Завдання 1', component: CityFunction },
  { id: 2, label: 'Завдання 2', component: CityClass },
  { id: 3, label: 'Завдання 3', component: BookFunction },
  { id: 4, label: 'Завдання 4', component: BookClass },
];

function App() {
  const [current, setCurrent] = useState(1);

  const page = pages.find((p) => p.id === current);
  const Page = page.component;

  return (
    <div className="app">
      <nav className="menu">
        {pages.map((p) => (
          <button
            key={p.id}
            className={p.id === current ? 'active' : ''}
            onClick={() => setCurrent(p.id)}
          >
            {p.label}
          </button>
        ))}
      </nav>
      <Page />
    </div>
  );
}

export default App;
