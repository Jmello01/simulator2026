// ─── Global React hooks ────────────────────────────────────────────────────
const { useState, useEffect, useRef } = React;

// ─── App constants ─────────────────────────────────────────────────────────
const GIT_USER = "jmello01";

const ALL_TEAMS_48 = [
  { id: "CAN", name: "Canadá",            flag: "🇨🇦" },
  { id: "USA", name: "Estados Unidos",    flag: "🇺🇸" },
  { id: "MEX", name: "México",            flag: "🇲🇽" },
  { id: "ARG", name: "Argentina",         flag: "🇦🇷" },
  { id: "BRA", name: "Brasil",            flag: "🇧🇷" },
  { id: "URU", name: "Uruguai",           flag: "🇺🇾" },
  { id: "COL", name: "Colômbia",          flag: "🇨🇴" },
  { id: "ECU", name: "Equador",           flag: "🇪🇨" },
  { id: "PAR", name: "Paraguai",          flag: "🇵🇾" },
  { id: "FRA", name: "França",            flag: "🇫🇷" },
  { id: "ENG", name: "Inglaterra",        flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { id: "CRO", name: "Croácia",           flag: "🇭🇷" },
  { id: "POR", name: "Portugal",          flag: "🇵🇹" },
  { id: "NED", name: "Holanda",           flag: "🇳🇱" },
  { id: "GER", name: "Alemanha",          flag: "🇩🇪" },
  { id: "ESP", name: "Espanha",           flag: "🇪🇸" },
  { id: "BEL", name: "Bélgica",           flag: "🇧🇪" },
  { id: "SUI", name: "Suíça",             flag: "🇨🇭" },
  { id: "AUT", name: "Áustria",           flag: "🇦🇹" },
  { id: "SCO", name: "Escócia",           flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" },
  { id: "TUR", name: "Turquia",           flag: "🇹🇷" },
  { id: "CZE", name: "República Tcheca",  flag: "🇨🇿" },
  { id: "SWE", name: "Suécia",            flag: "🇸🇪" },
  { id: "BIH", name: "Bósnia e Herz.",    flag: "🇧🇦" },
  { id: "JPN", name: "Japão",             flag: "🇯🇵" },
  { id: "KOR", name: "Coreia do Sul",     flag: "🇰🇷" },
  { id: "AUS", name: "Austrália",         flag: "🇦🇺" },
  { id: "KSA", name: "Arábia Saudita",    flag: "🇸🇦" },
  { id: "IRN", name: "Irã",               flag: "🇮🇷" },
  { id: "IRQ", name: "Iraque",            flag: "🇮🇶" },
  { id: "UZB", name: "Uzbequistão",       flag: "🇺🇿" },
  { id: "JOR", name: "Jordânia",          flag: "🇯🇴" },
  { id: "QAT", name: "Catar",             flag: "🇶🇦" },
  { id: "MAR", name: "Marrocos",          flag: "🇲🇦" },
  { id: "SEN", name: "Senegal",           flag: "🇸🇳" },
  { id: "NGR", name: "Nigéria",           flag: "🇳🇬" },
  { id: "EGY", name: "Egito",             flag: "🇪🇬" },
  { id: "TUN", name: "Tunísia",           flag: "🇹🇳" },
  { id: "ALG", name: "Argélia",           flag: "🇩🇿" },
  { id: "GHA", name: "Gana",              flag: "🇬🇭" },
  { id: "RSA", name: "África do Sul",     flag: "🇿🇦" },
  { id: "CIV", name: "Costa do Marfim",   flag: "🇨🇮" },
  { id: "COD", name: "RD Congo",          flag: "🇨🇩" },
  { id: "CPV", name: "Cabo Verde",        flag: "🇨🇻" },
  { id: "NZL", name: "Nova Zelândia",     flag: "🇳🇿" },
  { id: "PAN", name: "Panamá",            flag: "🇵🇦" },
  { id: "HAI", name: "Haiti",             flag: "🇭🇹" },
  { id: "CUW", name: "Curaçao",           flag: "🇨🇼" },
];

const STADIUMS = [
  { name: "MetLife Stadium, NY/NJ",               country: "🇺🇸" },
  { name: "AT&T Stadium, Dallas",                 country: "🇺🇸" },
  { name: "Mercedes-Benz Stadium, Atlanta",       country: "🇺🇸" },
  { name: "SoFi Stadium, Los Angeles",            country: "🇺🇸" },
  { name: "Lincoln Financial Field, Philadelphia",country: "🇺🇸" },
  { name: "Levi's Stadium, SF Bay Area",          country: "🇺🇸" },
  { name: "NRG Stadium, Houston",                 country: "🇺🇸" },
  { name: "Lumen Field, Seattle",                 country: "🇺🇸" },
  { name: "Hard Rock Stadium, Miami",             country: "🇺🇸" },
  { name: "Gillette Stadium, Boston",             country: "🇺🇸" },
  { name: "Arrowhead Stadium, KC",                country: "🇺🇸" },
  { name: "BC Place, Vancouver",                  country: "🇨🇦" },
  { name: "BMO Field, Toronto",                   country: "🇨🇦" },
  { name: "Estadio Azteca, Mexico City",          country: "🇲🇽" },
  { name: "Estadio BBVA, Monterrey",              country: "🇲🇽" },
  { name: "Estadio Akron, Guadalajara",           country: "🇲🇽" },
];

const HERO_SUBTITLE = "Vivencie a emoção da maior Copa do Mundo da história.";

const FAVORITES = [
  { flag: "🇧🇷", name: "Brasil",     pct: 18 },
  { flag: "🇫🇷", name: "França",     pct: 16 },
  { flag: "🇦🇷", name: "Argentina",  pct: 14 },
  { flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", name: "Inglaterra", pct: 12 },
  { flag: "🇪🇸", name: "Espanha",    pct: 11 },
];

const FLAGS_32 = ALL_TEAMS_48.slice(0, 32);

// ─── Utility functions ─────────────────────────────────────────────────────

function getRandomStadium() {
  return STADIUMS[Math.floor(Math.random() * STADIUMS.length)];
}

function getFlagByName(nome) {
  const found = ALL_TEAMS_48.find(t => t.name.toLowerCase() === nome.toLowerCase());
  return found ? found.flag : "🏳️";
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ─── Penalty kick sequence generator ──────────────────────────────────────
function generatePenaltyKicks(penA, penB, teamA, teamB) {
  const aScored = Array(5).fill(false);
  const bScored = Array(5).fill(false);
  shuffle([0, 1, 2, 3, 4]).slice(0, Math.min(penA, 5)).forEach(i => aScored[i] = true);
  shuffle([0, 1, 2, 3, 4]).slice(0, Math.min(penB, 5)).forEach(i => bScored[i] = true);
  const kicks = [];
  for (let i = 0; i < 5; i++) {
    kicks.push({ team: 'A', teamObj: teamA, round: i + 1, scored: aScored[i] });
    kicks.push({ team: 'B', teamObj: teamB, round: i + 1, scored: bScored[i] });
  }
  return kicks;
}
