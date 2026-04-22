// ─── FinalLiveModal ────────────────────────────────────────────────────────
const FinalLiveModal = ({ finalMatch, onClose }) => {
  const [phase, setPhase]           = useState('intro');
  const [minute, setMinute]         = useState(0);
  const [scoreA, setScoreA]         = useState(0);
  const [scoreB, setScoreB]         = useState(0);
  const [feedEvents, setFeedEvents] = useState([]);
  const [goalFlash, setGoalFlash]   = useState(null);
  const [penKickIndex, setPenKickIndex] = useState(0);
  const [champion, setChampion]     = useState(null);
  const timerRef                    = useRef(null);
  const goalTimeline                = useRef([]);

  const isPenalty = finalMatch.penaltyA > 0 || finalMatch.penaltyB > 0;
  const [penKicks] = useState(() =>
    isPenalty
      ? generatePenaltyKicks(finalMatch.penaltyA, finalMatch.penaltyB, finalMatch.teamA, finalMatch.teamB)
      : []
  );

  // Build goal timeline on mount
  useEffect(() => {
    const used = new Set();
    const uniqMin = (lo, hi) => {
      let m;
      do { m = lo + Math.floor(Math.random() * (hi - lo + 1)); } while (used.has(m));
      used.add(m);
      return m;
    };

    const goals = [];
    for (let i = 0; i < finalMatch.goalsA; i++)
      goals.push({ minute: uniqMin(3, 89), side: 'A', team: finalMatch.teamA });
    for (let i = 0; i < finalMatch.goalsB; i++)
      goals.push({ minute: uniqMin(3, 89), side: 'B', team: finalMatch.teamB });
    goals.sort((a, b) => a.minute - b.minute);
    goalTimeline.current = goals;

    const t = setTimeout(() => setPhase('playing'), 1800);
    return () => clearTimeout(t);
  }, []);

  // Match clock
  useEffect(() => {
    if (phase !== 'playing') return;
    timerRef.current = setInterval(() => {
      setMinute(prev => {
        const next = prev + 1;

        goalTimeline.current.filter(g => g.minute === next).forEach(g => {
          if (g.side === 'A') setScoreA(s => s + 1);
          else                setScoreB(s => s + 1);
          setFeedEvents(f => [{ ...g, key: Math.random() }, ...f].slice(0, 6));
          setGoalFlash({ ...g, flashKey: Date.now() });
          setTimeout(() => setGoalFlash(null), 2500);
        });

        if (next === 45) {
          clearInterval(timerRef.current);
          setPhase('halftime');
          setTimeout(() => setPhase('playing'), 3000);
          return 45;
        }
        if (next >= 90) {
          clearInterval(timerRef.current);
          setPhase(isPenalty ? 'penalties' : 'done');
          if (!isPenalty) setChampion(finalMatch.winner);
          return 90;
        }
        return next;
      });
    }, 75);
    return () => clearInterval(timerRef.current);
  }, [phase]);

  // Penalty animation
  useEffect(() => {
    if (phase !== 'penalties') return;
    let idx = 0;
    const iv = setInterval(() => {
      idx++;
      setPenKickIndex(idx);
      if (idx >= penKicks.length) {
        clearInterval(iv);
        setTimeout(() => { setChampion(finalMatch.winner); setPhase('done'); }, 800);
      }
    }, 1000);
    return () => clearInterval(iv);
  }, [phase]);

  const skipToEnd = () => {
    clearInterval(timerRef.current);
    setScoreA(finalMatch.goalsA);
    setScoreB(finalMatch.goalsB);
    setMinute(90);
    setPenKickIndex(penKicks.length);
    setChampion(finalMatch.winner);
    setPhase('done');
  };

  const aKicksShown = penKicks.filter(k => k.team === 'A').slice(0, Math.ceil(penKickIndex / 2));
  const bKicksShown = penKicks.filter(k => k.team === 'B').slice(0, Math.floor(penKickIndex / 2));
  const penAGoals   = aKicksShown.filter(k => k.scored).length;
  const penBGoals   = bKicksShown.filter(k => k.scored).length;

  const phaseLabel = {
    intro:     '⏳ Carregando...',
    playing:   minute < 45 ? '🔴 1º TEMPO' : '🔴 2º TEMPO',
    halftime:  '⏸ INTERVALO',
    penalties: '⚡ DISPUTA DE PÊNALTIS',
    done:      '🏁 FIM DE JOGO',
  }[phase] || '';

  return (
    <div className="flm-overlay">
      <div className="flm-modal">

        {/* Top bar */}
        <div className="flm-top-bar">
          <span className="flm-phase-badge">{phaseLabel}</span>
          <span className="flm-stadium-name">📍 {finalMatch.stadium?.name}</span>
        </div>

        {/* Scoreboard */}
        <div className="flm-board">
          <div className="flm-club">
            <div className="flm-big-flag">{finalMatch.teamA.flag}</div>
            <div className="flm-club-name">{finalMatch.teamA.name}</div>
          </div>
          <div className="flm-center-board">
            <div className="flm-score-nums">
              <span className={`flm-num ${scoreA > scoreB ? 'leading' : ''}`}>{scoreA}</span>
              <span className="flm-colon">:</span>
              <span className={`flm-num ${scoreB > scoreA ? 'leading' : ''}`}>{scoreB}</span>
            </div>
            {isPenalty && (phase === 'penalties' || phase === 'done') && (
              <div className="flm-pen-scoreline">Pên: {penAGoals} – {penBGoals}</div>
            )}
            <div className="flm-clock-display">
              {phase === 'halftime'
                ? "45'"
                : (phase === 'done' || phase === 'penalties')
                  ? "90'"
                  : `${minute}'`}
            </div>
          </div>
          <div className="flm-club">
            <div className="flm-big-flag">{finalMatch.teamB.flag}</div>
            <div className="flm-club-name">{finalMatch.teamB.name}</div>
          </div>
        </div>

        {/* Goal flash */}
        {goalFlash && (
          <div className="flm-goal-flash" key={goalFlash.flashKey}>
            <div className="flm-goal-ball">⚽</div>
            <div className="flm-goal-word">GOOOOOL!</div>
            <div className="flm-goal-scorer">{goalFlash.team.name}</div>
          </div>
        )}

        {/* Animated pitch with players */}
        {(phase === 'playing' || phase === 'intro') && !goalFlash && (
          <div className="flm-playing-area">
            <div className="flm-pitch">
              <div className="flm-pitch-inner">
                <div className="flm-midline"></div>
                <div className="flm-center-circle"></div>
                <div className="flm-penalty-box left-box"></div>
                <div className="flm-penalty-box right-box"></div>
                <div className="flm-goal left-goal"></div>
                <div className="flm-goal right-goal"></div>
                {[1, 2, 3, 4, 5].map(n => <div key={`a${n}`} className={`flm-player team-a pa${n}`}></div>)}
                {[1, 2, 3, 4, 5].map(n => <div key={`b${n}`} className={`flm-player team-b pb${n}`}></div>)}
              </div>
              <div className="flm-ball-anim">⚽</div>
              <div className="flm-pitch-legend">
                <span className="legend-a">{finalMatch.teamA.name}</span>
                <span className="legend-b">{finalMatch.teamB.name}</span>
              </div>
            </div>
            {feedEvents.length > 0 && (
              <div className="flm-feed-side">
                <div className="flm-feed-title">Gols</div>
                {feedEvents.map((e, i) => (
                  <div key={i} className="flm-feed-row">
                    <span className="flm-feed-min">{e.minute}'</span>
                    <span className="flm-feed-team">{e.team.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Halftime message */}
        {phase === 'halftime' && (
          <div className="flm-halftime-msg">
            <div className="flm-halftime-icon">⏸</div>
            <div>Intervalo</div>
            <small>Segundo tempo em instantes...</small>
          </div>
        )}

        {/* Penalties grid */}
        {(phase === 'penalties' || (phase === 'done' && isPenalty && !champion)) && (
          <div className="flm-pen-grid">
            <div className="flm-pen-side">
              <div className="flm-pen-team-label">{finalMatch.teamA.flag}</div>
              <div className="flm-pen-kicks">
                {aKicksShown.map((k, i) => (
                  <span key={i} className={`flm-pen-dot ${k.scored ? 'in' : 'out'}`}>
                    {k.scored ? '⚽' : '❌'}
                  </span>
                ))}
              </div>
            </div>
            <div className="flm-pen-vs">Cobranças</div>
            <div className="flm-pen-side right">
              <div className="flm-pen-team-label">{finalMatch.teamB.flag}</div>
              <div className="flm-pen-kicks">
                {bKicksShown.map((k, i) => (
                  <span key={i} className={`flm-pen-dot ${k.scored ? 'in' : 'out'}`}>
                    {k.scored ? '⚽' : '❌'}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Champion reveal */}
        {phase === 'done' && champion && (
          <div className="flm-champion">
            <div className="flm-confetti-wrap">
              {Array.from({ length: 24 }).map((_, i) => (
                <div
                  key={i}
                  className={`conf cp${i % 8}`}
                  style={{ left: `${(i * 4.3) % 98}%`, animationDelay: `${(i * 0.15) % 2}s` }}
                ></div>
              ))}
            </div>
            <img src="assets/images/trophy.png" className="flm-champ-trophy-img" alt="Troféu" />
            <div className="flm-champ-flag-big">{champion.flag}</div>
            <div className="flm-champ-label">CAMPEÃO DO MUNDO 2026</div>
            <div className="flm-champ-name-big">{champion.name}</div>
            <button className="flm-see-bracket" onClick={onClose}>
              Ver Chaveamento Completo →
            </button>
          </div>
        )}

        {/* Skip button */}
        {phase !== 'done' && (
          <button className="flm-skip" onClick={skipToEnd}>Avançar →</button>
        )}

      </div>
    </div>
  );
};
