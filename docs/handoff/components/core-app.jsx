// Lexora Daily — Core product app shell.
// Each device frame embeds <CoreApp dark={...} initial={...}/>.
//
// Phase-2 routing:
//   - tab: which bottom-nav destination is active
//           home · library · vocab (labelled "Words") · profile
//   - route: a full-screen route on top of the active tab.
//           reader · reader-word · reader-tx · completion · rsession
//           progress · convert
//
// Progress is *not* a tab any more — it's a route reached from Home's
// streak strip and from Profile. Library is a tab (discovery earns the
// permanent slot). The old vqueue+vlib split collapsed into a single
// Words screen with embedded review CTA.

function CoreApp({ dark = false, initial = 'home', guest = true, instanceId = 'core', homeMode = 'active', convertTrigger = 'threeDays', userStage = 'mature', reviewMode = 'unlocked', showUnlockToast = false }) {
  // Map a single `initial` token to (tab, route). Some tokens are pure
  // tabs, some are routes — the canvas pins each artboard via one token.
  const initialTab = (
    ['home'].includes(initial) ? 'home' :
    ['library'].includes(initial) ? 'library' :
    ['words', 'vlib', 'vqueue'].includes(initial) ? 'vocab' :
    ['profile'].includes(initial) ? 'profile' :
    ['reader', 'reader-word', 'reader-tx', 'completion'].includes(initial) ? 'home' :
    ['rsession'].includes(initial) ? 'vocab' :
    ['progress'].includes(initial) ? 'home' :
    ['convert'].includes(initial) ? 'profile' :
    'home'
  );
  const ROUTES = ['reader', 'reader-word', 'reader-tx', 'completion', 'rsession', 'rsession-starter', 'progress', 'convert',
                  'convert-firstWord', 'convert-threeDays', 'convert-streakRisk', 'convert-device', 'convert-library', 'convert-wordSyncRisk'];
  const initialRoute = ROUTES.includes(initial) ? initial : null;

  const [tab, setTab] = React.useState(initialTab);
  const [route, setRoute] = React.useState(initialRoute);
  const [guestState, setGuest] = React.useState(guest);
  const [state, setState] = React.useState({
    native: 'tr',
    target: 'en',
    level: 'A2',
  });

  // navigate to a route (or back to the active tab if 'home')
  const go = (to) => {
    if (to === 'home')    { setRoute(null); setTab('home'); return; }
    if (to === 'library') { setRoute(null); setTab('library'); return; }
    if (to === 'words')   { setRoute(null); setTab('vocab'); return; }
    if (to === 'profile') { setRoute(null); setTab('profile'); return; }
    setRoute(to);
  };

  const openTab = (t) => { setTab(t); setRoute(null); };

  // routes that fill the screen and suppress the tab bar
  const FULL_SCREEN = ['reader', 'reader-word', 'reader-tx', 'completion', 'rsession', 'progress'];

  return (
    <div className={`lex ${dark ? 'lex-dark' : 'lex-light'}`}
      style={{ height: '100%', width: '100%', position: 'relative', overflow: 'hidden', background: 'var(--bg)' }}>

      {/* ── TAB CONTENT ───────────────────────────────────── */}
      {!route && tab === 'home'    && <CoreHome    go={go} guest={guestState} openTab={openTab} mode={homeMode} userStage={userStage} />}
      {!route && tab === 'library' && <CoreLibrary go={go} />}
      {!route && tab === 'vocab'   && <CoreWords   go={go} openTab={openTab} userStage={userStage} />}
      {!route && tab === 'profile' && <CoreProfile go={go} openTab={openTab} guest={guestState} setGuest={setGuest} userStage={userStage} />}

      {/* ── FULL-SCREEN ROUTES (above tab content, tab bar hidden) ── */}
      {(route === 'reader' || route === 'reader-word' || route === 'reader-tx') && (
        <div style={{ position: 'absolute', inset: 0, background: 'var(--bg)', zIndex: 20 }}>
          <CoreReader go={go} set={setState} state={state} dark={dark}
            openWord={route === 'reader-word' ? 'murmur' : null}
            openTx={route === 'reader-tx' ? 's3' : null} />
        </div>
      )}
      {route === 'completion' && (
        <div style={{ position: 'absolute', inset: 0, background: 'var(--bg)', zIndex: 20 }}>
          <CoreCompletion go={go} openTab={openTab} />
        </div>
      )}
      {(route === 'rsession' || route === 'rsession-starter') && (
        <div style={{ position: 'absolute', inset: 0, background: 'var(--bg)', zIndex: 20 }}>
          <CoreRSession go={go}
            reviewMode={route === 'rsession-starter' ? 'starter' : reviewMode}
            showUnlockToast={showUnlockToast} />
        </div>
      )}
      {route === 'progress' && (
        <div style={{ position: 'absolute', inset: 0, background: 'var(--bg)', zIndex: 20 }}>
          <CoreProgress go={go} openTab={openTab} userStage={userStage} />
        </div>
      )}

      {/* Conversion sheet — semi-modal, sits over active tab.
          The route token doubles as the trigger key. */}
      {route && route.startsWith('convert') && (() => {
        const trigger = route === 'convert' ? convertTrigger : route.slice('convert-'.length);
        return <CoreConvertModal go={go} openTab={openTab} trigger={trigger} />;
      })()}

      {/* ── TAB BAR ───────────────────────────────────────── */}
      {!FULL_SCREEN.includes(route) && (
        <CoreTabBar tab={tab} setTab={openTab} />
      )}
    </div>
  );
}

Object.assign(window, { CoreApp });
