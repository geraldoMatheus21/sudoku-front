import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import styles from './RankingScreen.module.css';

interface Jogador {
  id: number;
  username: string;
  pontuacao: number;
}

export const RankingScreen = () => {
  const [ranking, setRanking] = useState<Jogador[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/sudoku/ranking')
      .then(res => {
        setRanking(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className={styles.loading}>Carregando ranking...</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🏆 Hall dos Mais Fortes</h1>

      {ranking.length === 0 ? (
        <p className={styles.empty}>Nenhum feiticeiro pontuou ainda. Seja o primeiro!</p>
      ) : (
        <div className={styles.table}>
          <div className={styles.header}>
            <span>Posição</span>
            <span>Feiticeiro</span>
            <span>Pontuação</span>
          </div>
          {ranking.map((jogador, index) => (
            <div key={jogador.id} className={styles.row}>
              <span className={styles.position}>
                {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
              </span>
              <span className={styles.username}>{jogador.username}</span>
              <span className={styles.pontuacao}>{jogador.pontuacao}</span>
            </div>
          ))}
        </div>
      )}

      <button onClick={() => navigate('/dashboard')} className={styles.backButton}>
        Voltar ao Saguão
      </button>
    </div>
  );
};