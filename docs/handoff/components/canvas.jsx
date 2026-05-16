// Lexora Daily — canvas composition + tweaks panel.

// Brand palette options. Each: [primary, deep, soft, accent].
const LEX_PALETTES = [
  ['#5B21B6', '#4C1D95', '#F5F3FF', '#06B6D4'], // violet · spec default
  ['#1E3A8A', '#1E40AF', '#EEF2FF', '#F59E0B'], // navy · trust + warm accent
  ['#14532D', '#166534', '#ECFDF5', '#F97316'], // forest · calm + saffron
  ['#7F1D1D', '#991B1B', '#FEF2F2', '#0EA5E9'], // oxblood · literary + sky
];

const FRAME_W = 380;
const FRAME_H = 822;

// Each artboard is an IOSDevice with a LexApp inside, pinned to a specific
// route via initial=. The "live" ones default to 'splash' so the prototype
// is fully clickable; the per-screen artboards lock to a single route.
const Frame = ({ dark, route = 'splash', id }) => (
  <IOSDevice width={FRAME_W} height={FRAME_H} dark={dark}>
    <LexApp dark={dark} initial={route} instanceId={id || route + (dark ? '-d' : '-l')} />
  </IOSDevice>
);

function LexCanvas() {
  const [t, setTweak] = useTweaks(window.LEX_TWEAK_DEFAULTS);

  // Theme controls let the user inspect the system in light, dark, or split.
  const showLight = t.theme === 'light' || t.theme === 'split';
  const showDark  = t.theme === 'dark'  || t.theme === 'split';

  // Apply hue tweak by overriding the brand variables at :root.
  // t.accentHue is a palette array — [primary, deep, soft, accent].
  React.useEffect(() => {
    const p = Array.isArray(t.accentHue) ? t.accentHue : LEX_PALETTES[0];
    const r = document.documentElement.style;
    r.setProperty('--brand-600', p[0]);
    r.setProperty('--brand-700', p[1]);
    r.setProperty('--brand-50',  p[2]);
    r.setProperty('--accent',    p[3]);
  }, [t.accentHue]);

  const screens = [
    { id: 'splash', label: 'Splash' },
    { id: 'native', label: 'Native language' },
    { id: 'target', label: 'Target language' },
    { id: 'level',  label: 'CEFR level' },
    { id: 'goal',   label: 'Daily goal' },
    { id: 'entry',  label: 'Guest entry' },
    { id: 'create', label: 'Account creation' },
    { id: 'login',  label: 'Sign in' },
    { id: 'reset',  label: 'Password reset' },
    { id: 'reader', label: 'Reader (destination)' },
  ];

  return (
    <DesignCanvas minScale={0.15} maxScale={2}>
      {/* INTRO ─ tagline + system overview */}
      <DCSection id="overview"
        title="Lexora Daily — Onboarding & Entry"
        subtitle="Premium, reading-first language learning. Editorial typography, calm spacing, guest-first.">
        <DCArtboard id="brand" label="Brand sheet" width={520} height={FRAME_H}>
          <BrandSheet />
        </DCArtboard>
      </DCSection>

      {/* INTERACTIVE PROTOTYPES ─ tap through the full flow */}
      <DCSection id="prototypes"
        title="Interactive prototype"
        subtitle="Tap any element. Begin at the splash and walk through the full first-run.">
        {showLight && (
          <DCArtboard id="proto-light" label="Light · interactive"
            width={FRAME_W} height={FRAME_H}>
            <Frame dark={false} route="splash" id="proto-l" />
          </DCArtboard>
        )}
        {showDark && (
          <DCArtboard id="proto-dark" label="Dark · interactive"
            width={FRAME_W} height={FRAME_H}>
            <Frame dark={true} route="splash" id="proto-d" />
          </DCArtboard>
        )}
      </DCSection>

      {/* LIGHT screens ─ static per-route */}
      {showLight && (
        <DCSection id="light"
          title="All screens · Light"
          subtitle="Each step of the onboarding + entry experience, pinned to a single route.">
          {screens.map(s => (
            <DCArtboard key={s.id} id={'L-' + s.id} label={s.label}
              width={FRAME_W} height={FRAME_H}>
              <Frame dark={false} route={s.id} id={'L-' + s.id} />
            </DCArtboard>
          ))}
        </DCSection>
      )}

      {/* DARK screens */}
      {showDark && (
        <DCSection id="dark"
          title="All screens · Dark"
          subtitle="The same system, validated against a low-light reading context.">
          {screens.map(s => (
            <DCArtboard key={s.id} id={'D-' + s.id} label={s.label}
              width={FRAME_W} height={FRAME_H}>
              <Frame dark={true} route={s.id} id={'D-' + s.id} />
            </DCArtboard>
          ))}
        </DCSection>
      )}

      {/* TweaksPanel mounts itself at body level via portal */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme">
          <TweakRadio label="Mode" value={t.theme}
            options={['light', 'dark', 'split']}
            onChange={v => setTweak('theme', v)} />
        </TweakSection>
        <TweakSection label="Brand palette">
          <TweakColor label="Hue" value={t.accentHue}
            options={LEX_PALETTES}
            onChange={v => setTweak('accentHue', v)} />
        </TweakSection>
      </TweaksPanel>
    </DesignCanvas>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Brand sheet — shows the system at a glance so reviewers see the rules
// before they see the screens.
// ─────────────────────────────────────────────────────────────────────────
function BrandSheet() {
  const swatch = (name, hex, sub) => (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 0', borderBottom: '1px solid #EFEDE8',
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: hex, border: '1px solid rgba(0,0,0,.06)',
      }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#161318', letterSpacing: '-0.01em' }}>{name}</div>
        {sub && <div style={{ fontSize: 12, color: '#6B6770', marginTop: 2 }}>{sub}</div>}
      </div>
      <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 12, color: '#6B6770', textTransform: 'uppercase' }}>{hex}</div>
    </div>
  );
  return (
    <div style={{
      height: '100%', padding: '40px 36px',
      background: '#FBFAF8', color: '#161318',
      fontFamily: 'Inter, system-ui', overflow: 'auto',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: '#5B21B6', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: '"Source Serif 4", Georgia, serif',
          fontStyle: 'italic', fontSize: 26, fontWeight: 500,
          letterSpacing: '-0.04em', lineHeight: 1,
          paddingBottom: 4, paddingRight: 4,
        }}>L</div>
        <div>
          <div style={{
            fontFamily: '"Source Serif 4", Georgia, serif',
            fontSize: 22, fontWeight: 400,
            fontStyle: 'italic', letterSpacing: '-0.025em',
          }}>Lexora
            <span style={{
              display: 'inline-block', width: 5, height: 5, borderRadius: 3,
              background: '#06B6D4', marginLeft: 2, transform: 'translateY(-12px)',
            }} />
          </div>
          <div style={{ fontSize: 10, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#6B6770', marginTop: 2 }}>Daily</div>
        </div>
      </div>

      <div style={{
        marginTop: 24, fontFamily: '"Source Serif 4", Georgia, serif',
        fontSize: 28, fontWeight: 400, lineHeight: 1.1, letterSpacing: '-0.025em',
      }}>
        “Read your way to <em style={{ color: '#5B21B6' }}>fluency</em>.”
      </div>

      <div style={{ marginTop: 28 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6B6770', marginBottom: 8 }}>Brand</div>
        {swatch('Brand · Primary',   '#5B21B6', 'CTAs, selection, brand moments')}
        {swatch('Brand · Deep',      '#4C1D95', 'Hover & pressed states')}
        {swatch('Accent · Cyan',     '#06B6D4', 'The dot. Sparingly: marks, links')}
        {swatch('Neutral · Ink',     '#161318', 'Body text')}
        {swatch('Neutral · Paper',   '#FBFAF8', 'Light background')}
        {swatch('Neutral · Night',   '#0E0B14', 'Dark background')}
      </div>

      <div style={{ marginTop: 28 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6B6770', marginBottom: 12 }}>Type</div>
        <div style={{
          fontFamily: '"Source Serif 4", Georgia, serif',
          fontSize: 30, fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1,
        }}>
          Source Serif 4 <span style={{ color: '#6B6770', fontSize: 12, letterSpacing: 0 }}>· Editorial</span>
        </div>
        <div style={{
          fontFamily: 'Inter, system-ui', fontSize: 22,
          fontWeight: 600, letterSpacing: '-0.02em', marginTop: 10,
        }}>
          Inter <span style={{ color: '#6B6770', fontSize: 12, fontWeight: 400 }}>· UI</span>
        </div>
      </div>

      <div style={{ marginTop: 28 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6B6770', marginBottom: 12 }}>Principles</div>
        <ul style={{ margin: 0, padding: '0 0 0 16px', fontSize: 13, color: '#3a363f', lineHeight: 1.7 }}>
          <li>Editorial first — type, whitespace and rhythm carry the brand.</li>
          <li>Guest-first — no wall between user and reading.</li>
          <li>One decision per screen — hairline cards, calm CTAs.</li>
          <li>Sub-300ms transitions, ease-out — never bouncy.</li>
        </ul>
      </div>
    </div>
  );
}

// Mount
ReactDOM.createRoot(document.getElementById('root')).render(<LexCanvas />);
