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
  const [errors, setErrors] = useState<boolean[][]>(
    Array.from({ length: 9 }, () => Array(9).fill(false))
  );

  const isFixed = (row: number, col: number) => initialBoard[row][col] !== 0;

  const handleCellClick = (row: number, col: number) => {
    if (isFixed(row, col)) return;
    setSelectedCell([row, col]);
  };

  const handleNumberInput = async (num: number) => {
    if (!selectedCell) return;
    const [row, col] = selectedCell;
    if (isFixed(row, col)) return;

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
        setErrors(prev => {
          const newErrors = prev.map(r => [...r]);
          newErrors[row][col] = false;
          return newErrors;
        });
      }
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Erro ao jogar');
    }
  };

  const handleClearCell = async () => {
    if (!selectedCell) return;
    const [row, col] = selectedCell;
    if (isFixed(row, col)) return;

    try {
      const response = await api.delete(`/sudoku/partidas/${partidaId}/celula`, {
        data: { linha: row, coluna: col },
      });
      if (response.status === 200) {
        const newBoard = board.map(r => [...r]);
        newBoard[row][col] = null;
        setBoard(newBoard);
        setMessage('');
        setErrors(prev => {
          const newErrors = prev.map(r => [...r]);
          newErrors[row][col] = false;
          return newErrors;
        });
      }
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Erro ao limpar célula');
    }
  };

  const handleVerificar = async () => {
    try {
      const response = await api.post(`/sudoku/partidas/${partidaId}/verificar`);
      const erros: [number, number][] = response.data;
      const newErrors = Array.from({ length: 9 }, () => Array(9).fill(false));
      erros.forEach(([r, c]) => {
        newErrors[r][c] = true;
      });
      setErrors(newErrors);
      setMessage(
        erros.length === 0
          ? '✅ Parabéns! Tabuleiro correto!'
          : `⚠️ ${erros.length} erro(s) encontrado(s). Corrija-os!`
      );
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Erro ao verificar');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key >= '1' && e.key <= '9') {
      handleNumberInput(parseInt(e.key));
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      handleClearCell();
    }
  };

  useEffect(() => {
    setBoard(initialBoard.map(row => row.map(cell => (cell === 0 ? null : cell))));
  }, [initialBoard]);

  return (
    <div className={styles.boardContainer} onKeyDown={handleKeyDown} tabIndex={0}>
      <div className={styles.board}>
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className={styles.row}>
            {row.map((cell, colIndex) => {
              const fixed = isFixed(rowIndex, colIndex);
              return (
                <div
                  key={colIndex}
                  className={`${styles.cell} ${fixed ? styles.fixed : ''} ${
                    selectedCell?.[0] === rowIndex && selectedCell?.[1] === colIndex ? styles.selected : ''
                  } ${errors[rowIndex][colIndex] ? styles.error : ''}`}
                  onClick={() => handleCellClick(rowIndex, colIndex)}
                >
                  {cell ?? ''}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {message && <p className={styles.message}>{message}</p>}
      <button onClick={handleVerificar} className={styles.verifyButton}>
        Verificar Tabuleiro
      </button>
    </div>
  );
};