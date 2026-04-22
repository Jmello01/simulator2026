// ─── StatsService ──────────────────────────────────────────────────────────
class StatsService {
  compute(sim) {
    const goals = {}, conceded = {}, meta = {};
    let totalGoals = 0, penalties = 0;

    const track = (m) => {
      totalGoals += m.goalsA + m.goalsB;
      if (!meta[m.teamA.id]) meta[m.teamA.id] = { name: m.teamA.name, flag: m.teamA.flag };
      if (!meta[m.teamB.id]) meta[m.teamB.id] = { name: m.teamB.name, flag: m.teamB.flag };
      goals[m.teamA.id]    = (goals[m.teamA.id]    || 0) + m.goalsA;
      goals[m.teamB.id]    = (goals[m.teamB.id]    || 0) + m.goalsB;
      conceded[m.teamA.id] = (conceded[m.teamA.id] || 0) + m.goalsB;
      conceded[m.teamB.id] = (conceded[m.teamB.id] || 0) + m.goalsA;
      if ((m.penaltyA || 0) > 0 || (m.penaltyB || 0) > 0) penalties++;
    };

    Object.values(sim.groupResults).forEach(rounds => rounds.forEach(r => r.forEach(track)));
    [
      ...sim.knockout.roundOf16,
      ...sim.knockout.quarters,
      ...sim.knockout.semis,
      sim.knockout.finalMatch,
    ].forEach(track);

    const topId = Object.entries(goals).sort((a, b) => b[1] - a[1])[0]?.[0];
    const defId = Object.entries(conceded).sort((a, b) => a[1] - b[1])[0]?.[0];

    return {
      totalGoals,
      penalties,
      topScorer:   topId ? { ...meta[topId], goals: goals[topId] }         : null,
      bestDefense: defId ? { ...meta[defId], conceded: conceded[defId] }   : null,
    };
  }
}

const statsService = new StatsService();
