// ─── InteractiveHero ───────────────────────────────────────────────────────
const InteractiveHero = ({ onStart }) => {
  const [timeLeft, setTimeLeft] = useState({});
  const [isMuted, setIsMuted]   = useState(true);
  const [typed, setTyped]       = useState('');
  const btnRef    = useRef(null);
  const trophyRef = useRef(null);
  const videoRef  = useRef(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
      if (!videoRef.current.muted) {
        videoRef.current.play().catch(e => console.log("Audio blocked", e));
      }
    }
  };

  // Countdown to World Cup 2026
  useEffect(() => {
    const targetDate = new Date("2026-06-11T00:00:00").getTime();
    const interval = setInterval(() => {
      const distance = targetDate - Date.now();
      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days:    Math.floor(distance / 86400000),
        hours:   Math.floor((distance % 86400000) / 3600000),
        minutes: Math.floor((distance % 3600000)  / 60000),
        seconds: Math.floor((distance % 60000)    / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setTyped(HERO_SUBTITLE.slice(0, i));
      if (i >= HERO_SUBTITLE.length) clearInterval(iv);
    }, 38);
    return () => clearInterval(iv);
  }, []);

  const handleMouseMove = (e) => {
    const x = (window.innerWidth  / 2 - e.pageX) / 25;
    const y = (window.innerHeight / 2 - e.pageY) / 25;
    if (trophyRef.current)
      trophyRef.current.style.transform = `rotateY(${-x}deg) rotateX(${y}deg) translateZ(30px)`;
    if (btnRef.current) {
      const r    = btnRef.current.getBoundingClientRect();
      const dist = Math.hypot(
        e.pageX - (r.left + r.width  / 2),
        e.pageY - (r.top  + r.height / 2)
      );
      btnRef.current.style.transform = dist < 150
        ? `translate(${(e.pageX - (r.left + r.width  / 2)) * 0.3}px, ${(e.pageY - (r.top + r.height / 2)) * 0.3}px) scale(1.05)`
        : `translate(0,0) scale(1)`;
    }
  };

  const pastChampions = [
    { year: 2022, country: "Argentina", flag: "🇦🇷", url: "https://en.wikipedia.org/wiki/2022_FIFA_World_Cup" },
    { year: 2018, country: "França",    flag: "🇫🇷", url: "https://en.wikipedia.org/wiki/2018_FIFA_World_Cup" },
    { year: 2014, country: "Alemanha",  flag: "🇩🇪", url: "https://en.wikipedia.org/wiki/2014_FIFA_World_Cup" },
    { year: 2010, country: "Espanha",   flag: "🇪🇸", url: "https://en.wikipedia.org/wiki/2010_FIFA_World_Cup" },
    { year: 2006, country: "Itália",    flag: "🇮🇹", url: "https://en.wikipedia.org/wiki/2006_FIFA_World_Cup" },
    { year: 2002, country: "Brasil",    flag: "🇧🇷", url: "https://en.wikipedia.org/wiki/2002_FIFA_World_Cup" },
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

            {/* Left panel */}
            <div className="hero-left">
              <h1>Simulator <span>2026</span></h1>
              <p className="hero-subtitle">
                {typed}<span className="type-cursor">|</span>
              </p>

              <div className="countdown-box">
                <div className="time-block"><span>{timeLeft.days    ?? '00'}</span><small>Dias</small></div>
                <div className="time-block"><span>{timeLeft.hours   ?? '00'}</span><small>Horas</small></div>
                <div className="time-block"><span>{timeLeft.minutes ?? '00'}</span><small>Min</small></div>
                <div className="time-block"><span>{timeLeft.seconds ?? '00'}</span><small>Seg</small></div>
              </div>

              <div className="btn-container">
                <button id="btn-start" ref={btnRef} onClick={onStart} className="pulse-btn">
                  Iniciar Simulação
                </button>
              </div>

              {/* Favorites panel */}
              <div className="favorites-panel">
                <div className="fav-title">Favoritos da Copa</div>
                {FAVORITES.map((f, i) => (
                  <div key={i} className="fav-row">
                    <span className="fav-flag">{f.flag}</span>
                    <span className="fav-name">{f.name}</span>
                    <div className="fav-bar-wrap">
                      <div className="fav-bar" style={{ width: `${f.pct * 5.2}%` }}></div>
                    </div>
                    <span className="fav-pct">{f.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right panel — trophy with sparkles */}
            <div className="hero-right">
              <div ref={trophyRef} className="interactive-trophy-wrapper">
                <img
                  src="assets/images/trophy.png"
                  alt="World Cup Trophy"
                  className="interactive-trophy spinning-trophy"
                />
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className={`trophy-sparkle ts${i}`}>✦</div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Scrolling flags banner */}
        <div className="flags-banner">
          <div className="flags-track">
            {[...FLAGS_32, ...FLAGS_32].map((t, i) => (
              <span key={i} className="flag-item" title={t.name}>{t.flag}</span>
            ))}
          </div>
        </div>

        {/* Past champions carousel */}
        <div className="champions-carousel">
          <div className="carousel-track">
            {pastChampions.concat(pastChampions).concat(pastChampions).map((champ, idx) => (
              <a
                href={champ.url}
                target="_blank"
                rel="noopener noreferrer"
                className="champ-card"
                key={idx}
              >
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
