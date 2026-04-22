// ─── KnockoutPhase ─────────────────────────────────────────────────────────
const KnockoutPhase = ({ knockout, onWatchFinal }) => {
  if (!knockout) return null;

  const left16  = knockout.roundOf16.slice(0, 4);
  const left8   = knockout.quarters.slice(0, 2);
  const left4   = [knockout.semis[0]];

  const right16 = knockout.roundOf16.slice(4, 8);
  const right8  = knockout.quarters.slice(2, 4);
  const right4  = [knockout.semis[1]];

  const finalMatch = knockout.finalMatch;

  const MatchBox = ({ title, match }) => {
    if (!match) return <div className="tree-match empty"></div>;
    const isPenalty = match.penaltyA > 0 || match.penaltyB > 0;
    const isWinnerA = match.winner && match.winner.id === match.teamA.id;
    const isWinnerB = match.winner && match.winner.id === match.teamB.id;

    return (
      <div className="tree-match">
        <div className="match-header">{title}</div>
        <div className="match-stadium" title={match.stadium?.name}>
          <span className="stadium-icon">📍</span> {match.stadium?.name}
        </div>
        <div className={`team-row ${isWinnerA ? 'winner' : ''}`}>
          <span className="t-name">{match.teamA.flag} {match.teamA.name}</span>
          <span className="t-score">{match.goalsA}</span>
        </div>
        <div className={`team-row ${isWinnerB ? 'winner' : ''}`}>
          <span className="t-name">{match.teamB.flag} {match.teamB.name}</span>
          <span className="t-score">{match.goalsB}</span>
        </div>
        {isPenalty && (
          <div className="penalty">Pên: {match.penaltyA} x {match.penaltyB}</div>
        )}
      </div>
    );
  };

  return (
    <div className="bracket-scroll-container">
      <div className="bracket-wrapper expanded">

        {/* Left Wing */}
        <div className="bracket-col col-16">
          {left16.map((m, i) => <MatchBox key={i} title="Oitavas" match={m} />)}
        </div>
        <div className="bracket-col col-8">
          {left8.map((m, i) => <MatchBox key={i} title="Quartas" match={m} />)}
        </div>
        <div className="bracket-col col-4">
          {left4.map((m, i) => <MatchBox key={i} title="Semifinal" match={m} />)}
        </div>

        {/* Center — Final */}
        <div className="bracket-col col-center">
          <div className="final-label">FINAL 2026</div>
          <MatchBox title="A Grande Final" match={finalMatch} />
          {finalMatch.winner && (
            <div className="champion-box">
              <div className="label-champ">CAMPEÃO DO MUNDO</div>
              <div className="champ-name">{finalMatch.winner.flag} {finalMatch.winner.name}</div>
              {onWatchFinal && (
                <button className="btn-watch-final" onClick={onWatchFinal}>
                  ▶ Assistir Final
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Wing */}
        <div className="bracket-col col-4">
          {right4.map((m, i) => <MatchBox key={i} title="Semifinal" match={m} />)}
        </div>
        <div className="bracket-col col-8">
          {right8.map((m, i) => <MatchBox key={i} title="Quartas" match={m} />)}
        </div>
        <div className="bracket-col col-16">
          {right16.map((m, i) => <MatchBox key={i} title="Oitavas" match={m} />)}
        </div>

      </div>
    </div>
  );
};
