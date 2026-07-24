import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { Board } from '../pages/Board';
import styles from './GameScreen.module.css';
import { stringToGrid } from '../utils/sudoku';

export const GameScreen = () => {
  const { id } = useParams<{ id: string }>();
  const [tabuleiro, setTabuleiro] = useState<number[][]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    api.get(`/sudoku/partidas/${id}`)
      .then(res => {
        const grid = stringToGrid(res.data.tabuleiroAtual);
        setTabuleiro(grid);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Erro ao carregar o tabuleiro.');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className={styles.loading}>Carregando tabuleiro...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Missão #{id}</h1>
      <Board initialBoard={tabuleiro} partidaId={id!} />
    </div>
  );
};