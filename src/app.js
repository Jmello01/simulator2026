const { useState, useEffect, useRef } = React;

const GIT_USER = "jmello01";

// ==========================================
// DATA
// ==========================================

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

// ==========================================
// PURE LOGIC
// ==========================================

async function fetchTeams() {
  try {
    const response = await fetch(
      "https://development-internship-api.geopostenergy.com/WorldCup/GetAllTeams",
      { headers: { "git-user": GIT_USER } }
    );
    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    
    const apiTeams = await response.json();
    const mappedApiTeams = apiTeams.map(t => ({
      id: t.token,      
      name: t.nome,     
      flag: "🏳️", // API don't provide flags
    }));

    // Hybrid Logic: Use API teams + Fill rest from our hardcoded list to reach 48
    const existingNames = new Set(mappedApiTeams.map(t => t.name.toLowerCase()));
    const extraTeams = ALL_TEAMS_48.filter(t => !existingNames.has(t.name.toLowerCase()));
    
    // Combine and slice to exactly 48
    const finalTeams = [...mappedApiTeams, ...extraTeams].slice(0, 48);
    
    console.log(`Loaded ${finalTeams.length} teams (API: ${mappedApiTeams.length}, Extra: ${finalTeams.length - mappedApiTeams.length})`);
    return finalTeams;
  } catch (error) {
    console.error("Failed to fetch from API, falling back to local data:", error);
    return ALL_TEAMS_48;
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
  const groupNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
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
    const matches = [];
    // Rodada 1: 1x2, 3x4
    // Rodada 2: 1x3, 2x4
    // Rodada 3: 1x4, 2x3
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

function buildBracket32(standings) {
  // Coletar 1º e 2º lugares (24 times)
  const automaticQualifiers = [];
  const thirdPlaceCandidates = [];

  Object.entries(standings).forEach(([groupName, table]) => {
    automaticQualifiers.push(table[0].team); // 1º
    automaticQualifiers.push(table[1].team); // 2º
    thirdPlaceCandidates.push(table[2]);     // 3º (com os dados de pts, saldo para critério)
  });

  // Ordenar terceiros colocados para pegar os 8 melhores
  const best8Thirds = thirdPlaceCandidates
    .sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
      if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
      return Math.random() - 0.5;
    })
    .slice(0, 8)
    .map(entry => entry.team);

  // Total 32 times
  const all32 = [...automaticQualifiers, ...best8Thirds];
  const shuffled32 = shuffle(all32);

  // Criar 16 confrontos iniciais
  const matches = [];
  for (let i = 0; i < 32; i += 2) {
    matches.push({ teamA: shuffled32[i], teamB: shuffled32[i + 1] });
  }
  return matches;
}

function playKnockoutStage(standings) {
  // Round of 32 (32 teams -> 16 matches)
  const bracket32 = buildBracket32(standings);
  const roundOf32 = bracket32.map(m => simulateKnockoutMatch(m.teamA, m.teamB));

  // Round of 16 (16 teams -> 8 matches)
  const roundOf16 = [];
  for (let i = 0; i < roundOf32.length; i += 2) {
    roundOf16.push(simulateKnockoutMatch(roundOf32[i].winner, roundOf32[i + 1].winner));
  }

  // Quarters (8 teams -> 4 matches)
  const quarters = [];
  for (let i = 0; i < roundOf16.length; i += 2) {
    quarters.push(simulateKnockoutMatch(roundOf16[i].winner, roundOf16[i + 1].winner));
  }

  // Semis (4 teams -> 2 matches)
  const semis = [];
  for (let i = 0; i < quarters.length; i += 2) {
    semis.push(simulateKnockoutMatch(quarters[i].winner, quarters[i + 1].winner));
  }

  // Final (2 teams -> 1 match)
  const finalMatch = simulateKnockoutMatch(semis[0].winner, semis[1].winner);

  return { roundOf32, roundOf16, quarters, semis, finalMatch };
}

async function postFinalResult(finalMatch) {
  const body = {
    equipeA: finalMatch.teamA.id,       // token do time A
    equipeB: finalMatch.teamB.id,       // token do time B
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

  // API retorna texto puro, não JSON — por isso usamos .text()
  const text = await response.text();
  console.log("Resposta POST:", text);

  return { success: response.ok, message: text };
}

// ==========================================
// REACT COMPONENTS (Abstraindo a UI)
// ==========================================

const GroupStandings = ({ groupName, standings }) => (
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
            <td>{row.team.name}</td>
            <td>{row.points}</td>
            <td>{row.goalDiff > 0 ? "+" : ""}{row.goalDiff}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ── 2D SYMMETRIC TREE BRACKET COMPONENT ──
// ── 2D SYMMETRIC TREE BRACKET COMPONENT ──
const KnockoutPhase = ({ knockout }) => {
  if (!knockout) return null;

  // Split wings based on our match sequence order
  const left32 = knockout.roundOf32.slice(0, 8);
  const left16 = knockout.roundOf16.slice(0, 4);
  const left8 = knockout.quarters.slice(0, 2);
  const left4 = [knockout.semis[0]];

  const right32 = knockout.roundOf32.slice(8, 16);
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
        <div className="bracket-col col-32">
          {left32.map((m, i) => <MatchBox key={i} title="Fase de 32" match={m} />)}
        </div>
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
        <div className="bracket-col col-32">
          {right32.map((m, i) => <MatchBox key={i} title="Fase de 32" match={m} />)}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// INTERACTIVE HERO COMPONENT
// ==========================================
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
        {Array.from({length: 15}).map((_, i) => <div key={i} className={`particle p${i}`}></div>)}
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

// Main App Component Orquestrador
const App = () => {
  const [simulationState, setSimulationState] = useState(null);

  const handleStart = async () => {
    try {
      const teams = await fetchTeams();
      const groups = createGroups(teams);
      const groupResults = playGroupStage(groups);
      const standings = calculateStandings(groups, groupResults);
      const knockout = playKnockoutStage(standings);

      setSimulationState({
        groups,
        groupResults,
        standings,
        knockout
      });

      console.log("Enviando resultado da final para API geopostenergy...");
      const apiResponse = await postFinalResult(knockout.finalMatch);
      console.log("Resposta da API (Campeão Registrado!):", apiResponse);

    } catch (e) {
      console.error(e);
      alert("Falha ao simular. Verifique o log.");
    }
  };

  return (
    <div className="app-container">
      {!simulationState ? (
        <InteractiveHero onStart={handleStart} />
      ) : (
        <>
          <header className="compact-header">
            <h2>Simulator 2026</h2>
            <button id="btn-start" onClick={handleStart}>
              Rodar Nova Simulação
            </button>
          </header>

          <main>
            {/* Symmetric Bracket occupies main view */}
            <section>
              <KnockoutPhase knockout={simulationState.knockout} />
            </section>

            {/* Group tables relegated to a compact grid below */}
            <section>
              <div className="groups-container">
                {Object.keys(simulationState.groups).map(groupName => (
                  <GroupStandings
                    key={groupName}
                    groupName={groupName}
                    standings={simulationState.standings[groupName]}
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