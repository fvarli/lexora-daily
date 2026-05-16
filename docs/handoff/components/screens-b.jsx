// Lexora Daily — screens (5–8).

// 5. DAILY GOAL ───────────────────────────────────────────────────────────
function GoalScreen({ state, set, go, total }) {
  // Goals framed as commitments to identity, not minutes-as-currency.
  const goals = [
    { m: 5,  t: 'Light',     s: '1 short article. Best for busy weeks.' },
    { m: 10, t: 'Steady',    s: '1 article + vocabulary review.' },
    { m: 15, t: 'Focused',   s: '2 articles, recommended for fluency.' },
    { m: 20, t: 'Immersive', s: 'Long-form reading and listening.' },
  ];
  return (
    <div className="screen">
      <TopBar onBack={() => go('level')} step={4} total={total} />
      <div className="screen-head">
        <div className="eyebrow" style={{ marginBottom: 14 }}>Step 4 of 4</div>
        <h1 className="display">A few minutes, <em>every day</em></h1>
        <p className="body" style={{ marginTop: 12 }}>
          Small, consistent reading beats long, sporadic sessions. You can change this any time.
        </p>
      </div>
      <div className="screen-body" style={{ gap: 10 }}>
        {goals.map(g => {
          const selected = state.goal === g.m;
          return (
            <button key={g.m} className="opt" aria-selected={selected}
              onClick={() => set({ goal: g.m })}>
              <div className="opt-flag" style={{
                fontFamily: 'Inter, system-ui',
                fontSize: 15, fontWeight: 600,
                letterSpacing: '-0.02em',
              }}>
                {g.m}<span style={{
                  fontSize: 9, fontWeight: 500, marginLeft: 1, opacity: 0.7,
                }}>m</span>
              </div>
              <div className="opt-body">
                <div className="opt-title">{g.t}</div>
                <div className="opt-sub">{g.s}</div>
              </div>
              <div className="opt-check">{selected && <CheckIcon />}</div>
            </button>
          );
        })}
      </div>
      <div className="screen-foot">
        <p className="caption" style={{ textAlign: 'center', marginBottom: 12 }}>
          We'll send a gentle reminder at a time that fits your routine.
        </p>
        <button className="btn btn-primary" disabled={!state.goal}
          onClick={() => go('entry')}>
          Continue
        </button>
      </div>
    </div>
  );
}

// 6. GUEST-FIRST ENTRY ────────────────────────────────────────────────────
function EntryScreen({ state, go, dark }) {
  const lang = state.target ? LANGS[state.target].english : 'English';
  return (
    <div className="screen" style={{ paddingTop: 56 }}>
      <TopBar onBack={() => go('goal')} />
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between',
      }}>
        {/* Editorial hero — replaces "illustration" with a typographic poster */}
        <div style={{
          background: 'var(--bg-elev)',
          border: '1px solid var(--line)',
          borderRadius: 24,
          padding: '28px 24px 24px',
          marginTop: 8,
          position: 'relative', overflow: 'hidden',
          boxShadow: 'var(--shadow-card)',
        }}>
          {/* corner accent */}
          <div style={{
            position: 'absolute', top: -40, right: -40,
            width: 140, height: 140, borderRadius: '50%',
            background: 'radial-gradient(circle, var(--tint-soft), transparent 65%)',
            pointerEvents: 'none',
          }} />
          <div className="eyebrow" style={{ color: 'var(--tint)' }}>
            Your daily edition · {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </div>
          <div className="serif" style={{
            fontSize: 30, fontWeight: 400,
            lineHeight: 1.08, letterSpacing: '-0.025em',
            marginTop: 12, color: 'var(--text)',
          }}>
            The small city <em style={{ color: 'var(--tint)' }}>
            that learned to listen</em>
          </div>
          <div className="caption" style={{ marginTop: 12 }}>
            6 min · {lang} · {state.level || 'A2'} · Adapted for you
          </div>
          {/* page edge metaphor */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4,
            marginTop: 18, paddingTop: 18,
            borderTop: '1px solid var(--line)',
            fontFamily: '"JetBrains Mono", ui-monospace, monospace',
            fontSize: 10, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'var(--text-soft)',
          }}>
            <span>Edition 01</span>
            <span style={{ flex: 1 }} />
            <span>{state.goal || 10} min today</span>
          </div>
        </div>

        <div>
          <h1 className="display" style={{ fontSize: 30 }}>
            You're <em>ready</em>.
          </h1>
          <p className="body" style={{ marginTop: 10 }}>
            Today's reading is waiting. Start now — sign up later to sync progress and unlock streaks.
          </p>
        </div>

        <div>
          <button className="btn btn-primary"
            onClick={() => go('reader')}>
            Start learning now
          </button>
          <button className="btn btn-ghost" style={{ marginTop: 10 }}
            onClick={() => go('create')}>
            Save my progress
          </button>
          <p className="caption" style={{ textAlign: 'center', marginTop: 14 }}>
            No account needed to read.{' '}
            <span style={{ color: 'var(--text-mute)' }}>You can sign in anytime.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// 7. ACCOUNT CREATION ────────────────────────────────────────────────────
function CreateScreen({ state, set, go, dark }) {
  const onSubmit = (e) => {
    e.preventDefault();
    if (state.email && state.password && state.password.length >= 8) go('reader');
  };
  const pwdStrength = (state.password || '').length >= 12 ? 3
    : (state.password || '').length >= 8 ? 2
    : (state.password || '').length > 0 ? 1 : 0;

  return (
    <div className="screen">
      <TopBar onBack={() => go('entry')} />
      <div className="screen-head">
        <h1 className="display">Create your <em>account</em></h1>
        <p className="body" style={{ marginTop: 12 }}>
          Save your level, streaks, and saved words across devices.
        </p>
      </div>

      <div className="screen-body" style={{ gap: 10 }}>
        <SocialButton kind="apple" dark={dark} />
        <SocialButton kind="google" dark={dark} />

        <div className="or">or with email</div>

        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="field">
            <label>Email</label>
            <input type="email" placeholder="you@domain.com"
              value={state.email || ''}
              onChange={e => set({ email: e.target.value })} />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" placeholder="At least 8 characters"
              value={state.password || ''}
              onChange={e => set({ password: e.target.value })} />
            <div className="pwd-meter">
              <span className={pwdStrength >= 1 ? 'on' : ''} />
              <span className={pwdStrength >= 2 ? 'on' : ''} />
              <span className={pwdStrength >= 3 ? 'on' : ''} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary"
            disabled={!state.email || !(state.password && state.password.length >= 8)}>
            Create account
          </button>
        </form>
      </div>

      <div className="screen-foot" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <p className="caption" style={{ textAlign: 'center', maxWidth: 280 }}>
          By continuing you agree to our{' '}
          <span style={{ color: 'var(--text-mute)', textDecoration: 'underline' }}>Terms</span>
          {' '}and{' '}
          <span style={{ color: 'var(--text-mute)', textDecoration: 'underline' }}>Privacy Policy</span>.
        </p>
        <button className="btn btn-link" onClick={() => go('login')}>
          Already have an account? <span style={{ color: 'var(--tint)', marginLeft: 4 }}>Sign in</span>
        </button>
      </div>
    </div>
  );
}

// 8. LOGIN ───────────────────────────────────────────────────────────────
function LoginScreen({ state, set, go, dark }) {
  const onSubmit = (e) => {
    e.preventDefault();
    if (state.email && state.password) go('reader');
  };
  return (
    <div className="screen">
      <TopBar onBack={() => go('create')} />
      <div className="screen-head">
        <h1 className="display">Welcome <em>back</em></h1>
        <p className="body" style={{ marginTop: 12 }}>
          Pick up right where you left off.
        </p>
      </div>

      <div className="screen-body" style={{ gap: 10 }}>
        <SocialButton kind="apple" dark={dark} label="Continue with Apple" />
        <SocialButton kind="google" dark={dark} label="Continue with Google" />

        <div className="or">or with email</div>

        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="field">
            <label>Email</label>
            <input type="email" placeholder="you@domain.com"
              value={state.email || ''}
              onChange={e => set({ email: e.target.value })} />
          </div>
          <div className="field">
            <label style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Password</span>
              <button type="button" className="btn-link"
                style={{ padding: 0, height: 'auto', textTransform: 'none', letterSpacing: 0, fontSize: 12, color: 'var(--tint)' }}
                onClick={() => go('reset')}>
                Forgot?
              </button>
            </label>
            <input type="password" placeholder="Your password"
              value={state.password || ''}
              onChange={e => set({ password: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-primary"
            disabled={!state.email || !state.password}>
            Sign in
          </button>
        </form>
      </div>

      <div className="screen-foot" style={{ display: 'flex', justifyContent: 'center' }}>
        <button className="btn btn-link" onClick={() => go('create')}>
          New to Lexora? <span style={{ color: 'var(--tint)', marginLeft: 4 }}>Create account</span>
        </button>
      </div>
    </div>
  );
}

// PASSWORD RESET (a sub-screen of login) ─────────────────────────────────
function ResetScreen({ state, set, go }) {
  const [sent, setSent] = React.useState(false);
  return (
    <div className="screen">
      <TopBar onBack={() => { setSent(false); go('login'); }} />
      <div className="screen-head">
        <h1 className="display">Reset your <em>password</em></h1>
        <p className="body" style={{ marginTop: 12 }}>
          {sent ? "Check your inbox. We've sent a link valid for 30 minutes."
                : "We'll send a secure link to your email."}
        </p>
      </div>
      <div className="screen-body">
        {!sent && (
          <div className="field">
            <label>Email</label>
            <input type="email" placeholder="you@domain.com"
              value={state.email || ''}
              onChange={e => set({ email: e.target.value })} />
          </div>
        )}
        {sent && (
          <div style={{
            padding: 16, borderRadius: 14,
            background: 'var(--tint-soft)',
            border: '1px solid var(--tint-line)',
            color: 'var(--tint)',
            fontSize: 13, lineHeight: 1.5,
          }}>
            Email sent to <strong>{state.email || 'you@domain.com'}</strong>. If you don't see it within a few minutes, check your spam folder.
          </div>
        )}
      </div>
      <div className="screen-foot">
        <button className="btn btn-primary"
          disabled={!sent && !state.email}
          onClick={() => sent ? go('login') : setSent(true)}>
          {sent ? 'Back to sign in' : 'Send reset link'}
        </button>
      </div>
    </div>
  );
}

// social auth buttons — Apple is iOS only per the brief
function SocialButton({ kind, dark, label }) {
  const icons = {
    apple: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
        <path d="M12.6 9.4c0-2 1.6-3 1.7-3-.9-1.4-2.4-1.5-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 5.9 1 7.9.7 1 1.5 2 2.5 2 1 0 1.4-.7 2.6-.7s1.6.7 2.6.7c1.1 0 1.8-1 2.5-1.9.8-1.1 1.1-2.1 1.1-2.2-.1 0-2.2-.8-2.3-3.2zM10.6 3.6C11.2 3 11.6 2 11.5 1c-.9 0-2 .6-2.6 1.3-.6.6-1 1.6-.9 2.5 1 .1 2-.5 2.6-1.2z"/>
      </svg>
    ),
    google: (
      <svg width="18" height="18" viewBox="0 0 18 18">
        <path fill="#EA4335" d="M9 3.5c1.3 0 2.5.5 3.4 1.3l2.5-2.5C13.3.8 11.3 0 9 0 5.5 0 2.5 2 1 5l3 2.3C4.7 5.1 6.7 3.5 9 3.5z"/>
        <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.7H9V11h4.8c-.2 1.2-.9 2.2-1.9 2.8l2.9 2.3c1.7-1.6 2.8-3.9 2.8-6.9z"/>
        <path fill="#FBBC05" d="M4 10.7c-.2-.6-.3-1.1-.3-1.7s.1-1.2.3-1.7L1 5C.4 6.2 0 7.6 0 9c0 1.4.3 2.8 1 4l3-2.3z"/>
        <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.3c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8L1 13c1.5 3 4.5 5 8 5z"/>
      </svg>
    ),
  };
  const labels = {
    apple: label || 'Continue with Apple',
    google: label || 'Continue with Google',
  };
  return (
    <button className="opt" style={{
      justifyContent: 'center', padding: '16px',
      background: kind === 'apple' && !dark ? 'var(--text)' :
                  kind === 'apple' && dark ? 'var(--bg-elev)' : 'var(--bg-elev)',
      color: kind === 'apple' && !dark ? 'var(--bg)' : 'var(--text)',
      border: kind === 'apple' && !dark ? 'none' : '1px solid var(--line-strong)',
    }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {icons[kind]}
        <span style={{ fontWeight: 600, fontSize: 15 }}>{labels[kind]}</span>
      </span>
    </button>
  );
}

Object.assign(window, { GoalScreen, EntryScreen, CreateScreen, LoginScreen, ResetScreen, SocialButton });
