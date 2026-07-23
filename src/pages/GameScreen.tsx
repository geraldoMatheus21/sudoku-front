import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { Board } from '../pages/Board'; // Seu componente existente
import styles from './GameScreen.module.css';

export const GameScreen = () => {
  const { id } = useParams<{ id: string }>();
  const [tabuleiro, setTabuleiro] = useState<number[][]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/sudoku/partidas/${id}`).then(res => {
      setTabuleiro(res.data.tabuleiro);
      setLoading(false);
    }).catch(console.error);
  }, [id]);

  if (loading) return <div className={styles.loading}>Carregando tabuleiro...</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Missão #{id}</h1>
      <Board initialBoard={tabuleiro} partidaId={id!} />
    </div>
  );
};