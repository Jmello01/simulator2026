// ─── ApiService ────────────────────────────────────────────────────────────
class ApiService {
  async fetchTeams() {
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

  async postFinalResult(finalMatch) {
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
}

const apiService = new ApiService();
