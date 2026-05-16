// Lexora Daily — screens (1–4).
// Each screen takes { state, set, go, dark, total } and renders a full
// device-frame body (i.e. the area inside IOSDevice, below the status bar).

// 1. SPLASH ───────────────────────────────────────────────────────────────
function SplashScreen({ go, dark }) {
  // animation-ready composition: subtle violet wash + offset cyan accent
  return (
    <div className="screen" style={{
      padding: 0,
      background: dark
        ? 'radial-gradient(140% 80% at 50% 18%, rgba(91,33,182,0.22), transparent 60%), var(--bg)'
        : 'radial-gradient(140% 80% at 50% 18%, rgba(91,33,182,0.08), transparent 60%), var(--bg)',
      position: 'relative',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
    }}>
      {/* offset cyan halo */}
      <div style={{
        position: 'absolute', top: '46%', left: '60%',
        width: 220, height: 220, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(6,182,212,0.18), transparent 65%)',
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />

      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        gap: 16, position: 'relative', zIndex: 1,
      }}>
        {/* Wordmark */}
        <div style={{
          fontFamily: '"Source Serif 4", Georgia, serif',
          fontSize: 56, fontWeight: 400, letterSpacing: '-0.035em',
          color: 'var(--text)', lineHeight: 1,
        }}>
          <span style={{ fontStyle: 'italic' }}>Lexora</span>
          <span style={{
            display: 'inline-block', width: 10, height: 10, borderRadius: '50%',
            background: 'var(--accent)', marginLeft: 2, transform: 'translateY(-6px)',
          }} />
        </div>
        <div style={{
          fontFamily: 'Inter, system-ui', fontSize: 11, fontWeight: 600,
          letterSpacing: '0.46em', textTransform: 'uppercase',
          color: 'var(--text-mute)', paddingLeft: '0.46em',
        }}>Daily</div>
      </div>

      <div style={{
        position: 'absolute', bottom: 64, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18,
      }}>
        <div className="serif" style={{
          fontSize: 17, fontStyle: 'italic',
          color: 'var(--text-mute)', textAlign: 'center', maxWidth: 280,
        }}>“Read your way to fluency.”</div>
        <button className="btn btn-primary" style={{ width: 'calc(100% - 48px)' }}
          onClick={() => go('native')}>
          Begin
        </button>
      </div>
    </div>
  );
}

// 2. NATIVE LANGUAGE ──────────────────────────────────────────────────────
function NativeScreen({ state, set, go, total }) {
  const choose = (k) => {
    set({ native: k });
  };
  return (
    <div className="screen">
      <TopBar onBack={() => go('splash')} step={1} total={total} />
      <div className="screen-head">
        <div className="eyebrow" style={{ marginBottom: 14 }}>Step 1 of 4</div>
        <h1 className="display">I speak<em>…</em></h1>
        <p className="body" style={{ marginTop: 12 }}>
          Pick the language you're most comfortable in. We'll translate hints and definitions into it.
        </p>
      </div>
      <div className="screen-body">
        <Option
          selected={state.native === 'tr'}
          onClick={() => choose('tr')}
          badge="Tr"
          title="Türkçe"
          subtitle="Turkish"
        />
        <Option
          selected={state.native === 'en'}
          onClick={() => choose('en')}
          badge="En"
          title="English"
          subtitle="English"
        />
      </div>
      <div className="screen-foot">
        <button className="btn btn-primary" disabled={!state.native}
          onClick={() => go('target')}>
          Continue
        </button>
      </div>
    </div>
  );
}

// 3. TARGET LANGUAGE ──────────────────────────────────────────────────────
function TargetScreen({ state, set, go, total }) {
  // Available targets are scoped by native language per the brief.
  const targets = state.native === 'tr' ? ['en', 'es']
                 : state.native === 'en' ? ['es']
                 : ['en', 'es'];

  // Sample editorial line shown next to each target so the page reads less
  // like a form and more like a library card.
  const blurb = {
    en: 'Modern essays, newsletters, and short fiction — tuned to your level.',
    es: 'Crónicas, cuentos breves y noticias culturales en español auténtico.',
  };

  return (
    <div className="screen">
      <TopBar onBack={() => go('native')} step={2} total={total} />
      <div className="screen-head">
        <div className="eyebrow" style={{ marginBottom: 14 }}>Step 2 of 4</div>
        <h1 className="display">I want to learn<em>…</em></h1>
        <p className="body" style={{ marginTop: 12 }}>
          Choose what you'd like to read every day. You can add another language later.
        </p>
      </div>
      <div className="screen-body">
        {targets.map(t => (
          <Option
            key={t}
            selected={state.target === t}
            onClick={() => set({ target: t })}
            badge={LANGS[t].letter}
            title={LANGS[t].english}
            subtitle={blurb[t]}
          />
        ))}
        {targets.length === 1 && (
          <p className="caption" style={{ marginTop: 8, paddingLeft: 4 }}>
            More target languages are on the way. We're adding French and Italian next.
          </p>
        )}
      </div>
      <div className="screen-foot">
        <button className="btn btn-primary" disabled={!state.target}
          onClick={() => go('level')}>
          Continue
        </button>
      </div>
    </div>
  );
}

// 4. CEFR LEVEL ───────────────────────────────────────────────────────────
function LevelScreen({ state, set, go, total }) {
  const levels = [
    { k: 'A1', t: 'Beginner', s: 'Short, simple sentences. Daily-life vocabulary.' },
    { k: 'A2', t: 'Elementary', s: 'Common topics, predictable structures.' },
    { k: 'B1', t: 'Intermediate', s: 'Articles and stories with familiar themes.' },
    { k: 'B2', t: 'Upper-intermediate', s: 'Nuanced essays, idioms, abstract topics.' },
  ];
  return (
    <div className="screen">
      <TopBar onBack={() => go('target')} step={3} total={total} />
      <div className="screen-head">
        <div className="eyebrow" style={{ marginBottom: 14 }}>Step 3 of 4</div>
        <h1 className="display">Your reading <em>level</em></h1>
        <p className="body" style={{ marginTop: 12 }}>
          Not sure? Pick the closest — we adjust difficulty as you read.
        </p>
      </div>
      <div className="screen-body" style={{ gap: 10 }}>
        {levels.map(l => (
          <Option
            key={l.k}
            selected={state.level === l.k}
            onClick={() => set({ level: l.k })}
            badge={l.k}
            title={l.t}
            subtitle={l.s}
          />
        ))}
      </div>
      <div className="screen-foot">
        <button className="btn btn-link" onClick={() => set({ level: 'A2' })}>
          Take a 60-second placement quiz instead
        </button>
        <button className="btn btn-primary" disabled={!state.level}
          style={{ marginTop: 8 }}
          onClick={() => go('goal')}>
          Continue
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { SplashScreen, NativeScreen, TargetScreen, LevelScreen });
