const { useState, useEffect, useRef } = React;

const GIT_USER = "jmello01";

const ALL_TEAMS_48 = [
  { id: "CAN", name: "Canadá", flag: "🇨🇦" },
  { id: "USA", name: "Estados Unidos", flag: "🇺🇸" },
  { id: "MEX", name: "México", flag: "🇲🇽" },
  { id: "ARG", name: "Argentina", flag: "🇦🇷" },
  { id: "BRA", name: "Brasil", flag: "🇧🇷" },
  { id: "URU", name: "Uruguai", flag: "🇺🇾" },
  { id: "COL", name: "Colômbia", flag: "🇨🇴" },
  { id: "ECU", name: "Equador", flag: "🇪🇨" },
  { id: "PAR", name: "Paraguai", flag: "🇵🇾" },
  { id: "FRA", name: "França", flag: "🇫🇷" },
  { id: "ENG", name: "Inglaterra", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { id: "CRO", name: "Croácia", flag: "🇭🇷" },
  { id: "POR", name: "Portugal", flag: "🇵🇹" },
  { id: "NED", name: "Holanda", flag: "🇳🇱" },
  { id: "GER", name: "Alemanha", flag: "🇩🇪" },
  { id: "ESP", name: "Espanha", flag: "🇪🇸" },
  { id: "BEL", name: "Bélgica", flag: "🇧🇪" },
  { id: "SUI", name: "Suíça", flag: "🇨🇭" },
  { id: "AUT", name: "Áustria", flag: "🇦🇹" },
  { id: "SCO", name: "Escócia", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" },
  { id: "TUR", name: "Turquia", flag: "🇹🇷" },
  { id: "CZE", name: "República Tcheca", flag: "🇨🇿" },
  { id: "SWE", name: "Suécia", flag: "🇸🇪" },
  { id: "BIH", name: "Bósnia e Herz.", flag: "🇧🇦" },
  { id: "JPN", name: "Japão", flag: "🇯🇵" },
  { id: "KOR", name: "Coreia do Sul", flag: "🇰🇷" },
  { id: "AUS", name: "Austrália", flag: "🇦🇺" },
  { id: "KSA", name: "Arábia Saudita", flag: "🇸🇦" },
  { id: "IRN", name: "Irã", flag: "🇮🇷" },
  { id: "IRQ", name: "Iraque", flag: "🇮🇶" },
  { id: "UZB", name: "Uzbequistão", flag: "🇺🇿" },
  { id: "JOR", name: "Jordânia", flag: "🇯🇴" },
  { id: "QAT", name: "Catar", flag: "🇶🇦" },
  { id: "MAR", name: "Marrocos", flag: "🇲🇦" },
  { id: "SEN", name: "Senegal", flag: "🇸🇳" },
  { id: "NGR", name: "Nigéria", flag: "🇳🇬" },
  { id: "EGY", name: "Egito", flag: "🇪🇬" },
  { id: "TUN", name: "Tunísia", flag: "🇹🇳" },
  { id: "ALG", name: "Argélia", flag: "🇩🇿" },
  { id: "GHA", name: "Gana", flag: "🇬🇭" },
  { id: "RSA", name: "África do Sul", flag: "🇿🇦" },
  { id: "CIV", name: "Costa do Marfim", flag: "🇨🇮" },
  { id: "COD", name: "RD Congo", flag: "🇨🇩" },
  { id: "CPV", name: "Cabo Verde", flag: "🇨🇻" },
  { id: "NZL", name: "Nova Zelândia", flag: "🇳🇿" },
  { id: "PAN", name: "Panamá", flag: "🇵🇦" },
  { id: "HAI", name: "Haiti", flag: "🇭🇹" },
  { id: "CUW", name: "Curaçao", flag: "🇨🇼" },
];

const STADIUMS = [
  { name: "MetLife Stadium, NY/NJ", country: "🇺🇸" },
  { name: "AT&T Stadium, Dallas", country: "🇺🇸" },
  { name: "Mercedes-Benz Stadium, Atlanta", country: "🇺🇸" },
  { name: "SoFi Stadium, Los Angeles", country: "🇺🇸" },
  { name: "Lincoln Financial Field, Philadelphia", country: "🇺🇸" },
  { name: "Levi's Stadium, SF Bay Area", country: "🇺🇸" },
  { name: "NRG Stadium, Houston", country: "🇺🇸" },
  { name: "Lumen Field, Seattle", country: "🇺🇸" },
  { name: "Hard Rock Stadium, Miami", country: "🇺🇸" },
  { name: "Gillette Stadium, Boston", country: "🇺🇸" },
  { name: "Arrowhead Stadium, KC", country: "🇺🇸" },
  { name: "BC Place, Vancouver", country: "🇨🇦" },
  { name: "BMO Field, Toronto", country: "🇨🇦" },
  { name: "Estadio Azteca, Mexico City", country: "🇲🇽" },
  { name: "Estadio BBVA, Monterrey", country: "🇲🇽" },
  { name: "Estadio Akron, Guadalajara", country: "🇲🇽" },
];

function getRandomStadium() {
  return STADIUMS[Math.floor(Math.random() * STADIUMS.length)];
}

function getFlagByName(nome) {
  const found = ALL_TEAMS_48.find(t => t.name.toLowerCase() === nome.toLowerCase());
  return found ? found.flag : "🏳️";
}

async function fetchTeams() {
  try {
    const response = await fetch(
      "https://development-internship-api.geopostenergy.com/WorldCup/GetAllTeams",
      { headers: { "git-user": GIT_USER } }
    );
    if (!response.ok) throw new Error(`API Error: ${response.status}`);

    const apiTeams = await response.json();
    const teams = apiTeams.map(t => ({
      id: t.token,
      name: t.nome,
      flag: getFlagByName(t.nome),
    }));

    console.log(`Loaded ${teams.length} teams from API`);
    return teams;
  } catch (error) {
    console.error("Failed to fetch from API, falling back to local data:", error);
    return ALL_TEAMS_48.slice(0, 32);
  }
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createGroups(teams) {
  const shuffled = shuffle(teams);
  const groupNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const groups = {};
  groupNames.forEach((name, i) => {
    groups[name] = shuffled.slice(i * 4, i * 4 + 4);
  });
  return groups;
}

function simulateMatch(teamA, teamB) {
  return {
    teamA,
    teamB,
    goalsA: Math.floor(Math.random() * 5),
    goalsB: Math.floor(Math.random() * 5),
    stadium: getRandomStadium(),
  };
}

function playGroupStage(groups) {
  const results = {};
  Object.entries(groups).forEach(([groupName, teams]) => {
    const rounds = [
      [simulateMatch(teams[0], teams[1]), simulateMatch(teams[2], teams[3])],
      [simulateMatch(teams[0], teams[2]), simulateMatch(teams[1], teams[3])],
      [simulateMatch(teams[0], teams[3]), simulateMatch(teams[1], teams[2])],
    ];
    results[groupName] = rounds;
  });
  return results;
}

function calculateStandings(groups, groupResults) {
  const standings = {};
  Object.entries(groups).forEach(([groupName, teams]) => {
    const table = {};
    teams.forEach(team => {
      table[team.id] = { team, points: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0 };
    });

    groupResults[groupName].flat().forEach(match => {
      const a = table[match.teamA.id];
      const b = table[match.teamB.id];
      a.goalsFor += match.goalsA;
      a.goalsAgainst += match.goalsB;
      a.goalDiff = a.goalsFor - a.goalsAgainst;
      b.goalsFor += match.goalsB;
      b.goalsAgainst += match.goalsA;
      b.goalDiff = b.goalsFor - b.goalsAgainst;

      if (match.goalsA > match.goalsB) {
        a.points += 3;
      } else if (match.goalsB > match.goalsA) {
        b.points += 3;
      } else {
        a.points += 1;
        b.points += 1;
      }
    });

    standings[groupName] = Object.values(table).sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
      if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
      return Math.random() - 0.5;
    });
  });
  return standings;
}

function simulateKnockoutMatch(teamA, teamB) {
  const goalsA = Math.floor(Math.random() * 4);
  const goalsB = Math.floor(Math.random() * 4);
  let penaltyA = 0;
  let penaltyB = 0;
  let winner;

  if (goalsA > goalsB) {
    winner = teamA;
  } else if (goalsB > goalsA) {
    winner = teamB;
  } else {
    do {
      penaltyA = Math.floor(Math.random() * 6);
      penaltyB = Math.floor(Math.random() * 6);
    } while (penaltyA === penaltyB); // Desempate garantido
    winner = penaltyA > penaltyB ? teamA : teamB;
  }
  return { teamA, teamB, goalsA, goalsB, penaltyA, penaltyB, winner, stadium: getRandomStadium() };
}

// Chaveamento conforme Figura 1 do enunciado:
// Esquerda: 1A vs 2B, 1C vs 2D, 1E vs 2F, 1G vs 2H
// Direita:  1B vs 2A, 1D vs 2C, 1F vs 2E, 1H vs 2G
function buildBracket16(standings) {
  const g = (group, pos) => standings[group][pos].team;
  return [
    { teamA: g("A", 0), teamB: g("B", 1) },
    { teamA: g("C", 0), teamB: g("D", 1) },
    { teamA: g("E", 0), teamB: g("F", 1) },
    { teamA: g("G", 0), teamB: g("H", 1) },
    { teamA: g("B", 0), teamB: g("A", 1) },
    { teamA: g("D", 0), teamB: g("C", 1) },
    { teamA: g("F", 0), teamB: g("E", 1) },
    { teamA: g("H", 0), teamB: g("G", 1) },
  ];
}

function playKnockoutStage(standings) {
  // Oitavas de final: 16 equipes → 8 partidas
  const roundOf16 = buildBracket16(standings).map(m => simulateKnockoutMatch(m.teamA, m.teamB));

  // Quartas de final: 8 equipes → 4 partidas
  const quarters = [];
  for (let i = 0; i < roundOf16.length; i += 2) {
    quarters.push(simulateKnockoutMatch(roundOf16[i].winner, roundOf16[i + 1].winner));
  }

  // Semifinais: 4 equipes → 2 partidas
  const semis = [];
  for (let i = 0; i < quarters.length; i += 2) {
    semis.push(simulateKnockoutMatch(quarters[i].winner, quarters[i + 1].winner));
  }

  // Final: 2 equipes → 1 partida
  const finalMatch = simulateKnockoutMatch(semis[0].winner, semis[1].winner);

  return { roundOf16, quarters, semis, finalMatch };
}

async function postFinalResult(finalMatch) {
  const body = {
    equipeA: finalMatch.teamA.id,
    equipeB: finalMatch.teamB.id,
    golsEquipeA: finalMatch.goalsA,
    golsEquipeB: finalMatch.goalsB,
    golsPenaltyTimeA: finalMatch.penaltyA,
    golsPenaltyTimeB: finalMatch.penaltyB,
  };

  console.log("Enviando resultado da final:", body);

  const response = await fetch(
    "https://development-internship-api.geopostenergy.com/WorldCup/FinalResult",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "git-user": GIT_USER,
      },
      body: JSON.stringify(body),
    }
  );

  console.log("Status POST:", response.status);


  const text = await response.text();
  console.log("Resposta POST:", text);

  return { success: response.ok, message: text };
}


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
              <span className={`gm-team ${m.goalsA > m.goalsB ? 'gm-winner' : ''}`}>{m.teamA.flag} {m.teamA.name}</span>
              <span className="gm-score">{m.goalsA} x {m.goalsB}</span>
              <span className={`gm-team gm-right ${m.goalsB > m.goalsA ? 'gm-winner' : ''}`}>{m.teamB.name} {m.teamB.flag}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const KnockoutPhase = ({ knockout, onWatchFinal }) => {
  if (!knockout) return null;

  const left16 = knockout.roundOf16.slice(0, 4);
  const left8 = knockout.quarters.slice(0, 2);
  const left4 = [knockout.semis[0]];

  const right16 = knockout.roundOf16.slice(4, 8);
  const right8 = knockout.quarters.slice(2, 4);
  const right4 = [knockout.semis[1]];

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
        {isPenalty && <div className="penalty">Pên: {match.penaltyA} x {match.penaltyB}</div>}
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

        {/* Center - Finals */}
        <div className="bracket-col col-center">
          <div className="final-label">FINAL 2026</div>
          <MatchBox title="A Grande Final" match={finalMatch} />
          {finalMatch.winner && (
            <div className="champion-box">
              <div className="label-champ">CAMPEÃO DO MUNDO</div>
              <div className="champ-name">{finalMatch.winner.flag} {finalMatch.winner.name}</div>
              {onWatchFinal && (
                <button className="btn-watch-final" onClick={onWatchFinal}>▶ Assistir Final</button>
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

// ─── Penalty kick sequence generator ──────────────────────────────────────
function generatePenaltyKicks(penA, penB, teamA, teamB) {
  const aScored = Array(5).fill(false);
  const bScored = Array(5).fill(false);
  shuffle([0,1,2,3,4]).slice(0, Math.min(penA, 5)).forEach(i => aScored[i] = true);
  shuffle([0,1,2,3,4]).slice(0, Math.min(penB, 5)).forEach(i => bScored[i] = true);
  const kicks = [];
  for (let i = 0; i < 5; i++) {
    kicks.push({ team: 'A', teamObj: teamA, round: i + 1, scored: aScored[i] });
    kicks.push({ team: 'B', teamObj: teamB, round: i + 1, scored: bScored[i] });
  }
  return kicks;
}

// ─── Final Live Modal ──────────────────────────────────────────────────────
const FinalLiveModal = ({ finalMatch, onClose }) => {
  const [phase, setPhase] = useState('intro');
  const [minute, setMinute] = useState(0);
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [feedEvents, setFeedEvents] = useState([]);
  const [goalFlash, setGoalFlash] = useState(null);
  const [penKickIndex, setPenKickIndex] = useState(0);
  const [champion, setChampion] = useState(null);
  const timerRef = useRef(null);
  const goalTimeline = useRef([]);

  const isPenalty = finalMatch.penaltyA > 0 || finalMatch.penaltyB > 0;
  const [penKicks] = useState(() =>
    isPenalty ? generatePenaltyKicks(finalMatch.penaltyA, finalMatch.penaltyB, finalMatch.teamA, finalMatch.teamB) : []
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
          else setScoreB(s => s + 1);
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
  const penAGoals = aKicksShown.filter(k => k.scored).length;
  const penBGoals = bKicksShown.filter(k => k.scored).length;

  const phaseLabel = {
    intro:      '⏳ Carregando...',
    playing:    minute < 45 ? '🔴 1º TEMPO' : '🔴 2º TEMPO',
    halftime:   '⏸ INTERVALO',
    penalties:  '⚡ DISPUTA DE PÊNALTIS',
    done:       '🏁 FIM DE JOGO',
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
              {phase === 'halftime' ? "45'" : (phase === 'done' || phase === 'penalties') ? "90'" : `${minute}'`}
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
                {[1,2,3,4,5].map(n => <div key={`a${n}`} className={`flm-player team-a pa${n}`}></div>)}
                {[1,2,3,4,5].map(n => <div key={`b${n}`} className={`flm-player team-b pb${n}`}></div>)}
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
                  <span key={i} className={`flm-pen-dot ${k.scored ? 'in' : 'out'}`}>{k.scored ? '⚽' : '❌'}</span>
                ))}
              </div>
            </div>
            <div className="flm-pen-vs">Cobranças</div>
            <div className="flm-pen-side right">
              <div className="flm-pen-team-label">{finalMatch.teamB.flag}</div>
              <div className="flm-pen-kicks">
                {bKicksShown.map((k, i) => (
                  <span key={i} className={`flm-pen-dot ${k.scored ? 'in' : 'out'}`}>{k.scored ? '⚽' : '❌'}</span>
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
                <div key={i} className={`conf cp${i % 8}`} style={{ left: `${(i * 4.3) % 98}%`, animationDelay: `${(i * 0.15) % 2}s` }}></div>
              ))}
            </div>
            <img src="assets/images/trophy.png" className="flm-champ-trophy-img" alt="Troféu" />
            <div className="flm-champ-flag-big">{champion.flag}</div>
            <div className="flm-champ-label">CAMPEÃO DO MUNDO 2026</div>
            <div className="flm-champ-name-big">{champion.name}</div>
            <button className="flm-see-bracket" onClick={onClose}>Ver Chaveamento Completo →</button>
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

const InteractiveHero = ({ onStart }) => {
  const [timeLeft, setTimeLeft] = useState({});
  const [isMuted, setIsMuted] = useState(true);
  const btnRef = useRef(null);
  const trophyRef = useRef(null);
  const videoRef = useRef(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
      if (!videoRef.current.muted) {
        videoRef.current.play().catch(e => console.log("Audio blocked", e));
      }
    }
  };

  useEffect(() => {
    const targetDate = new Date("2026-06-11T00:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 25;
    const y = (window.innerHeight / 2 - e.pageY) / 25;

    if (trophyRef.current) {
      trophyRef.current.style.transform = `rotateY(${-x}deg) rotateX(${y}deg) translateZ(30px)`;
    }

    if (btnRef.current) {
      const btnRect = btnRef.current.getBoundingClientRect();
      const btnX = btnRect.left + btnRect.width / 2;
      const btnY = btnRect.top + btnRect.height / 2;
      const dist = Math.hypot(e.pageX - btnX, e.pageY - btnY);

      if (dist < 150) {
        const moveX = (e.pageX - btnX) * 0.3;
        const moveY = (e.pageY - btnY) * 0.3;
        btnRef.current.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
      } else {
        btnRef.current.style.transform = `translate(0px, 0px) scale(1)`;
      }
    }
  };

  const pastChampions = [
    { year: 2022, country: "Argentina", flag: "🇦🇷", url: "https://en.wikipedia.org/wiki/2022_FIFA_World_Cup" },
    { year: 2018, country: "França", flag: "🇫🇷", url: "https://en.wikipedia.org/wiki/2018_FIFA_World_Cup" },
    { year: 2014, country: "Alemanha", flag: "🇩🇪", url: "https://en.wikipedia.org/wiki/2014_FIFA_World_Cup" },
    { year: 2010, country: "Espanha", flag: "🇪🇸", url: "https://en.wikipedia.org/wiki/2010_FIFA_World_Cup" },
    { year: 2006, country: "Itália", flag: "🇮🇹", url: "https://en.wikipedia.org/wiki/2006_FIFA_World_Cup" },
    { year: 2002, country: "Brasil", flag: "🇧🇷", url: "https://en.wikipedia.org/wiki/2002_FIFA_World_Cup" },
  ];

  return (
    <div className="hero-screen" onMouseMove={handleMouseMove}>
      <video ref={videoRef} autoPlay loop muted={isMuted} className="hero-video">
        <source src="assets/video/hero-bg.mp4" type="video/mp4" />
      </video>

      <button className="mute-btn" onClick={toggleMute}>
        {isMuted ? "🔇 Ligar Som do Fundo" : "🔊 Som Ligado!"}
      </button>

      <div className="particles">
        {Array.from({ length: 15 }).map((_, i) => <div key={i} className={`particle p${i}`}></div>)}
      </div>

      <div className="hero-overlay">
        <div className="hero-content">
          <div className="hero-split">
            <div className="hero-left">
              <h1>Simulator <span>2026</span></h1>
              <p className="hero-subtitle">Vivencie a emoção da maior Copa do Mundo da história.</p>

              <div className="countdown-box">
                <div className="time-block"><span>{timeLeft.days || '00'}</span><small>Dias</small></div>
                <div className="time-block"><span>{timeLeft.hours || '00'}</span><small>Horas</small></div>
                <div className="time-block"><span>{timeLeft.minutes || '00'}</span><small>Min</small></div>
                <div className="time-block"><span>{timeLeft.seconds || '00'}</span><small>Seg</small></div>
              </div>

              <div className="btn-container">
                <button id="btn-start" ref={btnRef} onClick={onStart} className="pulse-btn">
                  Iniciar Simulação
                </button>
              </div>
            </div>

            <div className="hero-right">
              <div ref={trophyRef} className="interactive-trophy-wrapper">
                <img src="assets/images/trophy.png" alt="World Cup Trophy" className="interactive-trophy spinning-trophy" />
              </div>
            </div>
          </div>
        </div>

        <div className="champions-carousel">
          <div className="carousel-track">
            {pastChampions.concat(pastChampions).concat(pastChampions).map((champ, idx) => (
              <a href={champ.url} target="_blank" rel="noopener noreferrer" className="champ-card" key={idx}>
                <span className="champ-year">{champ.year}</span>
                <span className="champ-flag">{champ.flag}</span>
                <span className="champ-name">{champ.country}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


const App = () => {
  const [simulationState, setSimulationState] = useState(null);
  const [showLiveFinal, setShowLiveFinal] = useState(false);

  const handleStart = async () => {
    setShowLiveFinal(false);
    try {
      const teams = await fetchTeams();
      const groups = createGroups(teams);
      const groupResults = playGroupStage(groups);
      const standings = calculateStandings(groups, groupResults);
      const knockout = playKnockoutStage(standings);

      setSimulationState({ groups, groupResults, standings, knockout });

      const apiResponse = await postFinalResult(knockout.finalMatch);
      console.log("Campeão Registrado:", apiResponse);
    } catch (e) {
      console.error(e);
      alert("Falha ao simular. Verifique o log.");
    }
  };

  return (
    <div className="app-container">
      {showLiveFinal && simulationState && (
        <FinalLiveModal
          finalMatch={simulationState.knockout.finalMatch}
          onClose={() => setShowLiveFinal(false)}
        />
      )}

      {!simulationState ? (
        <InteractiveHero onStart={handleStart} />
      ) : (
        <>
          <header className="compact-header">
            <h2>Simulator 2026</h2>
            <button id="btn-start" onClick={handleStart}>Rodar Nova Simulação</button>
          </header>

          <main>
            <section>
              <KnockoutPhase
                knockout={simulationState.knockout}
                onWatchFinal={() => setShowLiveFinal(true)}
              />
            </section>

            <section>
              <div className="groups-container">
                {Object.keys(simulationState.groups).map(groupName => (
                  <GroupStandings
                    key={groupName}
                    groupName={groupName}
                    standings={simulationState.standings[groupName]}
                    rounds={simulationState.groupResults[groupName]}
                  />
                ))}
              </div>
            </section>
          </main>
        </>
      )}
    </div>
  );
};

// Start application
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);