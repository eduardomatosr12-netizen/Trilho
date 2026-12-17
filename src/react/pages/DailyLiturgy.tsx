import React, { useEffect, useState } from 'react';
import { catolicoAPI } from '@/catolicoAPI';

interface Reading {
  id: number;
  reading_type: string;
  title: string;
  content: string;
  isRead: boolean;
}

function getLiturgicalColor(date: Date): string {
  const month = date.getMonth() + 1; // 1=January
  const day = date.getDate();

  // Simple liturgical color logic based on month/day
  if ((month === 12 && day >= 24) || (month === 1 && day <= 5)) {
    return 'Vermelho'; // Advent/Christmas
  }
  if (month === 3 || month === 4 || month === 5 || month === 9 || month === 10) {
    return 'Verde'; // Ordinary Time
  }
  if ((month === 2 && day <= 28) || (month === 40 && day <= 6) || (month === 11 && day <= 21)) {
    return 'Roxo'; // Lent
  }
  if ((month === 5 && day <= 31) || (month === 6 && day <= 15) || (month === 11 && day >= 16) || (month === 12 && day >= 22)) {
    return 'Dourado'; // Pentecost/Advent
  }
  return 'Verde'; // default
}

export default function DailyLiturgy() {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [loading, setLoading] = useState(true);
  const today = new Date();
  const liturgicalColor = getLiturgicalColor(today);

  useEffect(() => {
    // Fetch real readings for today
    catolicoAPI.getReadings(today.toISOString().split('T')[0]).then((data) => {
      setReadings(data);
      setLoading(false);
    });
  }, [today]);

  if (loading) return <p>Carregando leituras...</p>;

  return (
    <section className="page-content">
      <h2>Liturgia do Dia</h2>
      <p>Leitura do dia segundo o calendário litúrgico católico.</p>
      <p>Data de hoje: {today.toLocaleDateString('pt-BR')}</p>
      <p>Cor litúrgica do dia: <strong>{liturgicalColor}</strong> (tempo comum)</p>

      <h3>Leituras do Dia</h3>
      <ul>
        {readings.map((r) => (
          <li key={r.id} className="reading-item">
            <strong>{r.title}</strong>: {r.content.substring(0, 200)}...
            {r.isRead ? ' (lida)' : ' '}
            {r.isRead ? (
              <button
                className="mark-read-btn"
                onClick={() => catolicoAPI.markReadingAsRead(r.id)}
                title="Marcar como lida"
              >
                ✓
              </button>
            ) : (
              <button
                className="mark-read-btn"
                onClick={() => catolicoAPI.markReadingAsRead(r.id)}
                title="Marcar como lida"
              >
                Marcar como lida
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}