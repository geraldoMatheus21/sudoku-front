import { useEffect, useState } from 'react';
import api from '../services/api';
import styles from './RankingScreen.module.css';

interface RankingEntry {
  posicao: number;
  username: string;
  pontuacao: number;
}

export const RankingScreen = () => {
  const [ranking, setRanking] = useState<RankingEntry[]>([]);

  useEffect(() => {
    api.get('/sudoku/ranking').then(res => setRanking(res.data)).catch(console.error);
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Hall dos Mais Fortes</h1>
      <div className={styles.table}>
        {ranking.map(entry => (
          <div key={entry.posicao} className={styles.row}>
            <span className={styles.posicao}>#{entry.posicao}</span>
            <span className={styles.username}>{entry.username}</span>
            <span className={styles.pontuacao}>{entry.pontuacao} pts</span>
          </div>
        ))}
      </div>
    </div>
  );
};