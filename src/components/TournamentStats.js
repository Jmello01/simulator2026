// ─── TournamentStats ───────────────────────────────────────────────────────
const TournamentStats = ({ stats, history }) => (
  <section className="stats-section">
    <h3 className="stats-title">Estatísticas do Torneio</h3>
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-value">{stats.totalGoals}</div>
        <div className="stat-label">Gols no torneio</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{stats.penalties}</div>
        <div className="stat-label">Decisões nos pênaltis</div>
      </div>
      {stats.topScorer && (
        <div className="stat-card">
          <div className="stat-value">{stats.topScorer.flag} {stats.topScorer.goals}</div>
          <div className="stat-label">Mais gols · {stats.topScorer.name}</div>
        </div>
      )}
      {stats.bestDefense && (
        <div className="stat-card">
          <div className="stat-value">{stats.bestDefense.flag} {stats.bestDefense.conceded}</div>
          <div className="stat-label">Menos sofridos · {stats.bestDefense.name}</div>
        </div>
      )}
    </div>

    {history.length > 0 && (
      <div className="sim-history">
        <div className="sim-history-title">Últimas Simulações</div>
        <div className="sim-history-list">
          {history.map((h, i) => (
            <div key={i} className="sim-history-item">
              <span className="sh-flag">{h.flag}</span>
              <span className="sh-name">{h.name}</span>
              <span className="sh-date">{h.date}</span>
            </div>
          ))}
        </div>
      </div>
    )}
  </section>
);
