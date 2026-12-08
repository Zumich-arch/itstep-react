import { Board } from "./components/Board";
import { Button } from "./components/Button";
import { ThemeToggle } from "./components/ThemeToggle";
import { Turn } from "./components/Turn";

export default function App() {
  return (
    <main className="game">
      <ThemeToggle />
      <h1 className="title">Гра хрестики-нулики</h1>
      <Turn />
      <Board />
      <Button />
    </main>
  );
}
