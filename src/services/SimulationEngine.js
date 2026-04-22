// ─── SimulationEngine ──────────────────────────────────────────────────────
class SimulationEngine {
  createGroups(teams) {
    const shuffled = shuffle(teams);
    const groupNames = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const groups = {};
    groupNames.forEach((name, i) => {
      groups[name] = shuffled.slice(i * 4, i * 4 + 4);
    });
    return groups;
  }

  simulateMatch(teamA, teamB) {
    return {
      teamA,
      teamB,
      goalsA: Math.floor(Math.random() * 5),
      goalsB: Math.floor(Math.random() * 5),
      stadium: getRandomStadium(),
    };
  }

  playGroupStage(groups) {
    const results = {};
    Object.entries(groups).forEach(([groupName, teams]) => {
      const rounds = [
        [this.simulateMatch(teams[0], teams[1]), this.simulateMatch(teams[2], teams[3])],
        [this.simulateMatch(teams[0], teams[2]), this.simulateMatch(teams[1], teams[3])],
        [this.simulateMatch(teams[0], teams[3]), this.simulateMatch(teams[1], teams[2])],
      ];
      results[groupName] = rounds;
    });
    return results;
  }

  calculateStandings(groups, groupResults) {
    const standings = {};
    Object.entries(groups).forEach(([groupName, teams]) => {
      const table = {};
      teams.forEach(team => {
        table[team.id] = { team, points: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0 };
      });

      groupResults[groupName].flat().forEach(match => {
        const a = table[match.teamA.id];
        const b = table[match.teamB.id];
        a.goalsFor     += match.goalsA;
        a.goalsAgainst += match.goalsB;
        a.goalDiff      = a.goalsFor - a.goalsAgainst;
        b.goalsFor     += match.goalsB;
        b.goalsAgainst += match.goalsA;
        b.goalDiff      = b.goalsFor - b.goalsAgainst;

        if (match.goalsA > match.goalsB)      { a.points += 3; }
        else if (match.goalsB > match.goalsA) { b.points += 3; }
        else                                  { a.points += 1; b.points += 1; }
      });

      standings[groupName] = Object.values(table).sort((a, b) => {
        if (b.points    !== a.points)    return b.points    - a.points;
        if (b.goalDiff  !== a.goalDiff)  return b.goalDiff  - a.goalDiff;
        if (b.goalsFor  !== a.goalsFor)  return b.goalsFor  - a.goalsFor;
        return Math.random() - 0.5;
      });
    });
    return standings;
  }

  simulateKnockoutMatch(teamA, teamB) {
    const goalsA = Math.floor(Math.random() * 4);
    const goalsB = Math.floor(Math.random() * 4);
    let penaltyA = 0, penaltyB = 0, winner;

    if (goalsA > goalsB) {
      winner = teamA;
    } else if (goalsB > goalsA) {
      winner = teamB;
    } else {
      // Guaranteed tie-break in penalties
      do {
        penaltyA = Math.floor(Math.random() * 6);
        penaltyB = Math.floor(Math.random() * 6);
      } while (penaltyA === penaltyB);
      winner = penaltyA > penaltyB ? teamA : teamB;
    }

    return { teamA, teamB, goalsA, goalsB, penaltyA, penaltyB, winner, stadium: getRandomStadium() };
  }

  // Bracket seeding: left=1A×2B,1C×2D,1E×2F,1G×2H / right=1B×2A,1D×2C,1F×2E,1H×2G
  buildBracket16(standings) {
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

  playKnockoutStage(standings) {
    // Round of 16: 16 teams → 8 matches
    const roundOf16 = this.buildBracket16(standings).map(m =>
      this.simulateKnockoutMatch(m.teamA, m.teamB)
    );

    // Quarter-finals: 8 teams → 4 matches
    const quarters = [];
    for (let i = 0; i < roundOf16.length; i += 2) {
      quarters.push(this.simulateKnockoutMatch(roundOf16[i].winner, roundOf16[i + 1].winner));
    }

    // Semi-finals: 4 teams → 2 matches
    const semis = [];
    for (let i = 0; i < quarters.length; i += 2) {
      semis.push(this.simulateKnockoutMatch(quarters[i].winner, quarters[i + 1].winner));
    }

    // Final: 2 teams → 1 match
    const finalMatch = this.simulateKnockoutMatch(semis[0].winner, semis[1].winner);

    return { roundOf16, quarters, semis, finalMatch };
  }
}

const simulationEngine = new SimulationEngine();
