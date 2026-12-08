import styled from "styled-components";
import { useTheme, type Theme } from "../context/ThemeContext";
import type { CellValue } from "../types";

interface CellProps {
  cell: CellValue;
  cellClick: () => void;
  isWinner: boolean;
}

const StyledCell = styled.button<{ $theme: Theme; $winner: boolean; $mark: CellValue }>`
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: 8px;
  border: 1px solid ${({ $theme }) => $theme === "dark" ? "#334155" : "#e2e8f0"};
  background: ${({ $winner }) => $winner ? "#14784d" : "var(--surface)"};
  color: ${({ $winner, $mark }) => $winner ? "white" : $mark === "X" ? "var(--mark-x)" : "var(--mark-o)"};
  box-shadow: var(--shadow);
  font-size: 2.5rem;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background: ${({ $winner, $theme }) => $winner ? "#116341" : $theme === "dark" ? "#334155" : "#f8fafc"};
  }
`;

export function Cell({ cell, cellClick, isWinner }: CellProps) {
  const { theme } = useTheme();
  return (
    <StyledCell type="button" aria-label={cell || "Порожня клітинка"} $theme={theme} $winner={isWinner} $mark={cell} onClick={cellClick}>
      {cell}
    </StyledCell>
  );
}
