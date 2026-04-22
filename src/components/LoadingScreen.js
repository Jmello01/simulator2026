// ─── LoadingScreen ─────────────────────────────────────────────────────────
const LoadingScreen = ({ step }) => (
  <div className="loading-screen">
    <img src="assets/images/trophy.png" className="ls-trophy" alt="Troféu" />
    <div className="ls-step">{step}</div>
    <div className="ls-dots"><span /><span /><span /></div>
  </div>
);
