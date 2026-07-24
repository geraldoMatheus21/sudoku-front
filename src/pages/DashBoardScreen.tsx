import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import styles from './DashboardScreen.module.css';

interface Partida {
  id: number;
  dificuldade: string;
  status: string;
  pontuacao: number;
  dataInicio: string;
}

export const DashboardScreen = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [partidas, setPartidas] = useState<Partida[]>([]);
  const [dificuldade, setDificuldade] = useState('FACIL');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/sudoku/partidas')
      .then(res => setPartidas(res.data))
      .catch(console.error);
  }, []);

  const iniciarNovaPartida = async () => {
    setLoading(true);
    try {
      const res = await api.post(`/sudoku/partidas/nova?dificuldade=${dificuldade}`);
      navigate(`/game/${res.data.id}`);
    } catch (err) {
      console.error('Erro ao criar partida:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletar = async (partidaId: number, event: React.MouseEvent) => {
    event.stopPropagation();
    if (window.confirm('Tem certeza que deseja deletar esta missão?')) {
      try {
        await api.delete(`/sudoku/partidas/${partidaId}`);
        setPartidas(prev => prev.filter(p => p.id !== partidaId));
      } catch (err) {
        console.error('Erro ao deletar partida:', err);
      }
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Bem-vindo, Feiticeiro {user?.username}</h1>
        <button onClick={logout} className={styles.logoutButton}>Logout</button>
      </header>

      <div className={styles.painel}>
        <h2>Nova Missão</h2>
        <select value={dificuldade} onChange={e => setDificuldade(e.target.value)} className={styles.select}>
          <option value="FACIL">Fácil</option>
          <option value="MEDIO">Médio</option>
          <option value="DIFICIL">Difícil</option>
        </select>
        <button onClick={iniciarNovaPartida} disabled={loading} className={styles.startButton}>
          {loading ? 'Abrindo portal...' : 'Iniciar Caçada'}
        </button>
      </div>

      <div className={styles.missoes}>
        <h2>Missões Ativas</h2>
        <div className={styles.grid}>
          {partidas.map(partida => (
            <div key={partida.id} className={styles.card} onClick={() => navigate(`/game/${partida.id}`)}>
              <span className={`${styles.badge} ${styles[partida.status]}`}>{partida.status}</span>
              <h3>Missão #{partida.id}</h3>
              <p>Pontuação: {partida.pontuacao}</p>
              <button 
                onClick={(e) => handleDeletar(partida.id, e)} 
                className={styles.deleteButton}
              >
                🗑️ Deletar
              </button>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => navigate('/ranking')} className={styles.rankingButton}>
        Hall dos Mais Fortes
      </button>
    </div>
  );
};