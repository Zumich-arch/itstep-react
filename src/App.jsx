import { useState } from 'react';
import Film from './components/Film.jsx';
import Profile from './components/Profile.jsx';
import Clock from './components/Clock.jsx';
import Pet from './components/Pet.jsx';

const pages = [
  { id: 1, label: 'Завдання 1', component: Film },
  { id: 2, label: 'Завдання 2', component: Profile },
  { id: 3, label: 'Завдання 3', component: Clock },
  { id: 4, label: 'Завдання 4', component: Pet },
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
