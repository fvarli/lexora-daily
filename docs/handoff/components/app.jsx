// Lexora Daily — App: state + routing + transitions for the prototype.
// Each device frame embeds one <LexApp dark={...} initial={...}/>.
// State persists per-instance (so the light & dark live frames don't
// interfere). Transitions use crossfade + small Y-slide to feel like
// iOS pushes without the visual cost of a true page-stack.

const ROUTES = [
  'splash', 'native', 'target', 'level', 'goal',
  'entry', 'create', 'login', 'reset', 'reader',
];

function LexApp({ dark = false, initial = 'splash', instanceId = 'lex' }) {
  const [route, setRoute] = React.useState(initial);
  const [history, setHistory] = React.useState([initial]);
  const [state, setState] = React.useState({
    native: null,
    target: null,
    level: null,
    goal: null,
    email: '',
    password: '',
  });
  const [transition, setTransition] = React.useState({ from: null, dir: 'forward', t: 0 });

  // Animate route changes — t goes from 0 to 1 over ~240ms.
  const goRef = React.useRef(null);
  const go = React.useCallback((next) => {
    if (next === route) return;
    const forward = ROUTES.indexOf(next) >= ROUTES.indexOf(route);
    setTransition({ from: route, dir: forward ? 'forward' : 'back', t: 0 });
    setRoute(next);
    setHistory(h => forward ? [...h, next] : h.slice(0, -1).length ? h.slice(0, -1) : [next]);
  }, [route]);

  React.useEffect(() => {
    if (transition.from == null) return;
    let raf, start;
    const tick = (ts) => {
      if (!start) start = ts;
      const t = Math.min(1, (ts - start) / 220);
      setTransition(prev => ({ ...prev, t }));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTransition({ from: null, dir: 'forward', t: 0 });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [route]);

  const set = (patch) => setState(s => ({ ...s, ...patch }));

  // Used by the per-screen progress dots in onboarding
  const total = 4;

  const renderScreen = (key) => {
    const props = { state, set, go, dark, total };
    switch (key) {
      case 'splash':  return <SplashScreen  {...props} />;
      case 'native':  return <NativeScreen  {...props} />;
      case 'target':  return <TargetScreen  {...props} />;
      case 'level':   return <LevelScreen   {...props} />;
      case 'goal':    return <GoalScreen    {...props} />;
      case 'entry':   return <EntryScreen   {...props} />;
      case 'create':  return <CreateScreen  {...props} />;
      case 'login':   return <LoginScreen   {...props} />;
      case 'reset':   return <ResetScreen   {...props} />;
      case 'reader':  return <ReaderScreen  {...props} />;
      default:        return <SplashScreen  {...props} />;
    }
  };

  // outgoing screen slides + fades out; incoming slides + fades in
  const t = transition.t;
  const dir = transition.dir;
  const outProgress = t;     // 0→1
  const inProgress = t;      // 0→1
  const slideAmount = 14;

  return (
    <div className={`lex ${dark ? 'lex-dark' : 'lex-light'}`}
         style={{ position: 'relative', height: '100%', width: '100%', overflow: 'hidden' }}>
      {/* Outgoing screen */}
      {transition.from && (
        <div style={{
          position: 'absolute', inset: 0,
          opacity: 1 - outProgress,
          transform: `translateY(${dir === 'forward' ? -slideAmount * outProgress : slideAmount * outProgress}px)`,
          pointerEvents: 'none',
        }}>
          {renderScreen(transition.from)}
        </div>
      )}
      {/* Incoming */}
      <div style={{
        position: 'absolute', inset: 0,
        opacity: transition.from ? inProgress : 1,
        transform: `translateY(${transition.from ? (dir === 'forward' ? slideAmount * (1 - inProgress) : -slideAmount * (1 - inProgress)) : 0}px)`,
      }}>
        {renderScreen(route)}
      </div>
    </div>
  );
}

Object.assign(window, { LexApp, ROUTES });
