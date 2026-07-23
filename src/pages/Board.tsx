import { useState, useEffect } from 'react';
import api from '../services/api';
import styles from './Board.module.css';

type CellValue = number | null;

interface BoardProps {
  initialBoard: number[][];
  partidaId: string;
}

export const Board = ({ initialBoard, partidaId }: BoardProps) => {
  const [board, setBoard] = useState<CellValue[][]>(() =>
    initialBoard.map(row => row.map(cell => (cell === 0 ? null : cell)))
  );
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [message, setMessage] = useState('');

  const handleCellClick = (row: number, col: number) => {
    setSelectedCell([row, col]);
  };

  const handleNumberInput = async (num: number) => {
    if (!selectedCell) return;
    const [row, col] = selectedCell;
    if (board[row][col] !== null) return; // célula fixa

    try {
      const response = await api.post(`/sudoku/partidas/${partidaId}/jogar`, {
        linha: row,
        coluna: col,
        numero: num,
      });
      if (response.status === 200) {
        const newBoard = board.map(r => [...r]);
        newBoard[row][col] = num;
        setBoard(newBoard);
        setMessage('');
      }
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Movimento inválido');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key >= '1' && e.key <= '9') {
      handleNumberInput(parseInt(e.key));
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      // implementar remoção se necessário
    }
  };

  // Sincroniza o tabuleiro se a prop mudar
  useEffect(() => {
    setBoard(initialBoard.map(row => row.map(cell => (cell === 0 ? null : cell))));
  }, [initialBoard]);

  return (
    <div className={styles.boardContainer} onKeyDown={handleKeyDown} tabIndex={0}>
      <div className={styles.board}>
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className={styles.row}>
            {row.map((cell, colIndex) => (
              <div
                key={colIndex}
                className={`${styles.cell} ${selectedCell?.[0] === rowIndex && selectedCell?.[1] === colIndex ? styles.selected : ''}`}
                onClick={() => handleCellClick(rowIndex, colIndex)}
              >
                {cell ?? ''}
              </div>
            ))}
          </div>
        ))}
      </div>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
};