// ─── GroupStandings ────────────────────────────────────────────────────────
const GroupStandings = ({ groupName, standings, rounds }) => (
  <div className="group">
    <h3>Grupo {groupName}</h3>
    <table className="standings-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Seleção</th>
          <th>Pts</th>
          <th>SG</th>
        </tr>
      </thead>
      <tbody>
        {standings.map((row, i) => (
          <tr key={row.team.id} className={i < 2 ? 'qualified' : ''}>
            <td>{i + 1}</td>
            <td>{row.team.flag} {row.team.name}</td>
            <td>{row.points}</td>
            <td>{row.goalDiff > 0 ? "+" : ""}{row.goalDiff}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <div className="group-matches">
      {rounds.map((round, ri) => (
        <div key={ri} className="round-block">
          <span className="round-label">Rodada {ri + 1}</span>
          {round.map((m, mi) => (
            <div key={mi} className="group-match-row">
              <span className={`gm-team ${m.goalsA > m.goalsB ? 'gm-winner' : ''}`}>
                {m.teamA.flag} {m.teamA.name}
              </span>
              <span className="gm-score">{m.goalsA} x {m.goalsB}</span>
              <span className={`gm-team gm-right ${m.goalsB > m.goalsA ? 'gm-winner' : ''}`}>
                {m.teamB.name} {m.teamB.flag}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);
