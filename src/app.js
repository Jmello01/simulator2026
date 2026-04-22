// ─── App (root component) ──────────────────────────────────────────────────
const App = () => {
  const [simulationState, setSimulationState] = useState(null);
  const [showLiveFinal, setShowLiveFinal]     = useState(false);
  const [isLoading, setIsLoading]             = useState(false);
  const [loadingStep, setLoadingStep]         = useState('');

  const handleStart = async () => {
    setShowLiveFinal(false);
    setIsLoading(true);
    const delay = ms => new Promise(r => setTimeout(r, ms));

    try {
      setLoadingStep('Buscando seleções da FIFA...');
      const teams = await apiService.fetchTeams();
      await delay(380);

      setLoadingStep('Sorteando os 8 grupos...');
      const groups = simulationEngine.createGroups(teams);
      await delay(350);

      setLoadingStep('Simulando fase de grupos...');
      const groupResults = simulationEngine.playGroupStage(groups);
      await delay(380);

      setLoadingStep('Calculando classificados...');
      const standings = simulationEngine.calculateStandings(groups, groupResults);
      await delay(280);

      setLoadingStep('Simulando mata-mata...');
      const knockout = simulationEngine.playKnockoutStage(standings);
      await delay(380);

      setLoadingStep('Registrando o campeão...');
      const state = { groups, groupResults, standings, knockout };

      historyService.save({
        name: knockout.finalMatch.winner.name,
        flag: knockout.finalMatch.winner.flag,
        date: new Date().toLocaleDateString('pt-BR'),
      });

      setSimulationState(state);
      await apiService.postFinalResult(knockout.finalMatch);
    } catch (e) {
      console.error(e);
      alert("Falha ao simular. Verifique o log.");
    } finally {
      setIsLoading(false);
    }
  };

  const stats   = simulationState ? statsService.compute(simulationState) : null;
  const history = historyService.load();

  return (
    <div className="app-container">
      {isLoading && <LoadingScreen step={loadingStep} />}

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

            {stats && <TournamentStats stats={stats} history={history} />}
          </main>
        </>
      )}
    </div>
  );
};

// ─── Mount ─────────────────────────────────────────────────────────────────
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
