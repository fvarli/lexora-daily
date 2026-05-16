// Lexora Daily — Core product · canvas composition.

const CORE_W = 380;
const CORE_H = 822;

const CoreFrame = ({ dark, route = 'home', guest = false, homeMode = 'active', userStage = 'mature', id }) => (
  <IOSDevice width={CORE_W} height={CORE_H} dark={dark}>
    <CoreApp dark={dark} initial={route} guest={guest} homeMode={homeMode} userStage={userStage}
      instanceId={id || route + (dark ? '-d' : '-l')} />
  </IOSDevice>
);

function CoreCanvas() {
  const [t, setTweak] = useTweaks(window.LEX_CORE_TWEAKS);

  const showLight = t.theme === 'light' || t.theme === 'split';
  const showDark  = t.theme === 'dark'  || t.theme === 'split';

  // Apply palette tweak the same way as the onboarding canvas.
  React.useEffect(() => {
    const p = Array.isArray(t.palette) ? t.palette : LEX_CORE_PALETTES[0];
    const r = document.documentElement.style;
    r.setProperty('--brand-600', p[0]);
    r.setProperty('--brand-700', p[1]);
    r.setProperty('--brand-50',  p[2]);
    r.setProperty('--accent',    p[3]);
  }, [t.palette]);

  // Screen list with friendly labels. We render each in both light + dark
  // when split is enabled. `route` is the initial token passed to CoreApp.
  const screens = [
    { route: 'home',         label: '01 · Home · active',                 spec: 'Continue is dominant · Today slim' },
    { route: 'home',         label: '01b · Home · new user',              spec: 'Today as hero · starter rails',     homeMode: 'new' },
    { route: 'library',      label: '02 · Library',                       spec: 'Editorial spread + picks + topics' },
    { route: 'reader',       label: '03 · Reader',                        spec: 'Drop-cap, tap-word, audio' },
    { route: 'reader-word',  label: '04 · Word sheet',                    spec: 'Mastery track + context + cite' },
    { route: 'reader-tx',    label: '05 · Sentence translate',            spec: 'Inline whisper translation' },
    { route: 'completion',   label: '06 · Article completion',            spec: 'Quiet handoff + review path' },
    { route: 'words',        label: '07 · Words',                         spec: 'Due-today + status tabs' },
    { route: 'rsession',     label: '08 · Review session',                spec: 'Card stack · 4 grades' },
    { route: 'progress',     label: '09 · Progress · archetype + intel',  spec: 'The Quiet Builder · patterns · letter' },
    { route: 'profile',      label: '10 · Profile · identity + DNA',      spec: 'Archetype banner · Reading DNA · literary' },
    { route: 'convert',      label: '11 · Conversion · default trigger',  spec: 'Kept vs Lost spine · 5 trigger copies' },
  ];

  return (
    <DesignCanvas minScale={0.15} maxScale={2}>

      <DCSection id="overview"
        title="Lexora Daily — Core product"
        subtitle="12 high-fidelity mobile screens · light + dark · interactive prototype">
        <DCArtboard id="brand" label="System overview" width={560} height={CORE_H}>
          <CoreBrandSheet />
        </DCArtboard>
      </DCSection>

      {/* Interactive */}
      <DCSection id="proto"
        title="Interactive prototype"
        subtitle="Tap into the hero. Tap a word. Translate a sentence. Finish, review, return.">
        {showLight && (
          <DCArtboard id="proto-l" label="Live · Light · guest"
            width={CORE_W} height={CORE_H}>
            <CoreFrame dark={false} route="home" guest={true} id="proto-l" />
          </DCArtboard>
        )}
        {showDark && (
          <DCArtboard id="proto-d" label="Live · Dark · signed in"
            width={CORE_W} height={CORE_H}>
            <CoreFrame dark={true} route="home" guest={false} id="proto-d" />
          </DCArtboard>
        )}
      </DCSection>

      {/* Light per-screen */}
      {showLight && (
        <DCSection id="light"
          title="All screens · Light"
          subtitle="Twelve states, in order of the daily ritual.">
          {screens.map((s, idx) => (
            <DCArtboard key={'L-' + idx} id={'L-' + idx + '-' + s.route} label={s.label}
              width={CORE_W} height={CORE_H}>
              <CoreFrame dark={false} route={s.route} homeMode={s.homeMode || 'active'}
                guest={s.route === 'convert' || s.route === 'profile' || s.homeMode === 'new'}
                id={'L-' + idx + '-' + s.route} />
            </DCArtboard>
          ))}
        </DCSection>
      )}

      {showDark && (
        <DCSection id="dark"
          title="All screens · Dark"
          subtitle="Validated for low-light reading.">
          {screens.map((s, idx) => (
            <DCArtboard key={'D-' + idx} id={'D-' + idx + '-' + s.route} label={s.label}
              width={CORE_W} height={CORE_H}>
              <CoreFrame dark={true} route={s.route} homeMode={s.homeMode || 'active'}
                guest={s.route === 'convert' || s.route === 'profile' || s.homeMode === 'new'}
                id={'D-' + idx + '-' + s.route} />
            </DCArtboard>
          ))}
        </DCSection>
      )}

      {/* Conversion surfaces — Phase 4C: five distinct interruption levels */}
      <DCSection id="convsurfaces"
        title="Conversion · contextual surfaces"
        subtitle="Five trigger contexts get five different interruption levels — inline chip, banner, light sheet, interstitial, hard modal.">
        <DCArtboard id="conv-firstWord" label="01 · Inline chip (first saved word)"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="convert-firstWord" guest={true}
              instanceId="conv-firstWord" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="conv-streakRisk" label="02 · Banner (streak at risk)"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="convert-streakRisk" guest={true}
              instanceId="conv-streakRisk" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="conv-threeDays" label="03 · Light sheet (3-day streak)"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="convert-threeDays" guest={true}
              instanceId="conv-threeDays" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="conv-device" label="04 · Interstitial (device continuity)"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="convert-device" guest={true}
              instanceId="conv-device" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="conv-library" label="05 · Hard modal (library cap · only blocker)"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="convert-library" guest={true}
              instanceId="conv-library" />
          </IOSDevice>
        </DCArtboard>
      </DCSection>

      {/* Lifecycle progression — Phase 4C: identity timing */}
      <DCSection id="lifecycle"
        title="Identity · lifecycle progression"
        subtitle="The archetype is earned. Day 1 has no name. Day 3 hints at a shape. Day 7 is &lsquo;earning&rsquo;. Day 14+ unlocks &lsquo;The Quiet Builder&rsquo;.">
        <DCArtboard id="life-d1" label="Day 1 · Welcome"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="profile" guest={false} userStage="day1"
              instanceId="life-d1" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="life-d3" label="Day 3 · A shape is starting to show"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="profile" guest={false} userStage="day3"
              instanceId="life-d3" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="life-d7" label="Day 7 · Pattern emerging"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="profile" guest={false} userStage="day7"
              instanceId="life-d7" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="life-mature" label="Day 14+ · The Quiet Builder"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="profile" guest={false} userStage="mature"
              instanceId="life-mature" />
          </IOSDevice>
        </DCArtboard>
      </DCSection>

      {/* Empty states — Phase 4C: believable low-data screens */}
      <DCSection id="empty"
        title="Empty states · low-data realism"
        subtitle="The prototype no longer assumes rich data. Insufficient signal yields calm, honest screens.">
        <DCArtboard id="empty-home" label="Home · Day 1"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="home" homeMode="new" guest={true} userStage="day1"
              instanceId="empty-home" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="empty-words" label="Words · no saves yet"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="words" guest={true} userStage="day1"
              instanceId="empty-words" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="empty-progress" label="Progress · day three"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="progress" guest={false} userStage="day3"
              instanceId="empty-progress" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="empty-progress-7" label="Progress · day seven (pattern emerging)"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="progress" guest={false} userStage="day7"
              instanceId="empty-progress-7" />
          </IOSDevice>
        </DCArtboard>
      </DCSection>

      {/* Phase 4D additions: Review starter mode + Sync-warning conv + Handoff */}
      <DCSection id="phase4d"
         title="Phase 4D · implementation realism"
         subtitle="Starter vs unlocked review, the soft sync warning that replaces the hard cap, and the developer handoff page.">
        <DCArtboard id="rs-starter" label="Review · starter mode (first 5 sessions)"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="rsession-starter" guest={false}
              instanceId="rs-starter" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="rs-unlocked" label="Review · unlocked (after 5 sessions)"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="rsession" guest={false}
              reviewMode="unlocked" showUnlockToast={true}
              instanceId="rs-unlocked" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="conv-softcap" label="Soft sync warning (replaces hard cap)"
          width={CORE_W} height={CORE_H}>
          <IOSDevice width={CORE_W} height={CORE_H} dark={false}>
            <CoreApp dark={false} initial="convert-wordSyncRisk" guest={true}
              instanceId="conv-softcap" />
          </IOSDevice>
        </DCArtboard>
        <DCArtboard id="handoff" label="Developer handoff doc"
          width={960} height={CORE_H}>
          <CoreHandoff />
        </DCArtboard>
      </DCSection>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme">
          <TweakRadio label="Mode" value={t.theme}
            options={['light', 'dark', 'split']}
            onChange={v => setTweak('theme', v)} />
        </TweakSection>
        <TweakSection label="Brand palette">
          <TweakColor label="Hue" value={t.palette}
            options={LEX_CORE_PALETTES}
            onChange={v => setTweak('palette', v)} />
        </TweakSection>
      </TweaksPanel>
    </DesignCanvas>
  );
}

const LEX_CORE_PALETTES = [
  ['#5B21B6', '#4C1D95', '#F5F3FF', '#06B6D4'], // violet · default
  ['#1E3A8A', '#1E40AF', '#EEF2FF', '#F59E0B'], // navy
  ['#14532D', '#166534', '#ECFDF5', '#F97316'], // forest
  ['#7F1D1D', '#991B1B', '#FEF2F2', '#0EA5E9'], // oxblood
];

// ─── BRAND SHEET ─────────────────────────────────────────────────────────
function CoreBrandSheet() {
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
          letterSpacing: '-0.04em', paddingBottom: 4, paddingRight: 4,
        }}>L</div>
        <div>
          <div style={{
            fontFamily: '"Source Serif 4", Georgia, serif',
            fontSize: 22, fontStyle: 'italic',
            letterSpacing: '-0.025em',
          }}>Lexora<span style={{
            display: 'inline-block', width: 5, height: 5, borderRadius: 3,
            background: '#06B6D4', marginLeft: 2, transform: 'translateY(-12px)',
          }} /></div>
          <div style={{
            fontSize: 10, letterSpacing: '0.32em', textTransform: 'uppercase',
            color: '#6B6770', marginTop: 2,
          }}>Daily</div>
        </div>
      </div>

      <div style={{
        marginTop: 26,
        fontFamily: '"Source Serif 4", Georgia, serif',
        fontSize: 26, fontWeight: 400, lineHeight: 1.12,
        letterSpacing: '-0.025em',
      }}>
        The core product, <em style={{ color: '#5B21B6' }}>twelve screens</em>.
      </div>
      <p style={{ marginTop: 12, fontSize: 13.5, color: '#6B6770', lineHeight: 1.55, maxWidth: '38ch' }}>
        Reading is the verb. Vocabulary is a side-effect. Streaks are quiet.
        Guest mode is real. Every detail descends from these four lines.
      </p>

      <div style={{
        marginTop: 24, fontSize: 11, letterSpacing: '0.14em',
        textTransform: 'uppercase', color: '#6B6770', fontWeight: 600,
        marginBottom: 12,
      }}>Screen flow</div>
      <ol style={{
        margin: 0, padding: 0, listStyle: 'none',
        fontSize: 13, color: '#161318', lineHeight: 1.55,
        counterReset: 'flow',
      }}>
        {[
          ['Home', 'continue · today · review · picks'],
          ['Library', 'collections + level + topic'],
          ['Reader', 'tap-word, sentence-tx, audio'],
          ['Word sheet', 'IPA, mastery, examples, save'],
          ['Sentence translate', 'inline native overlay'],
          ['Completion', 'streak + saved words + review now'],
          ['Words', 'due today + status library'],
          ['Review session', '3-grade · weighted "Got it"'],
          ['Progress', 'reflective storytelling'],
          ['Profile', 'account, languages, prefs'],
          ['Conversion modal', 'specific, value-based copy'],
        ].map(([t, s], i) => (
          <li key={i} style={{
            padding: '7px 0',
            borderTop: i === 0 ? 'none' : '1px solid #EFEDE8',
            display: 'flex', alignItems: 'baseline', gap: 14,
            counterIncrement: 'flow',
          }}>
            <span style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 11, color: '#5B21B6', width: 18,
            }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontWeight: 600, color: '#161318', minWidth: 130 }}>{t}</span>
            <span style={{ color: '#6B6770', fontSize: 12.5 }}>{s}</span>
          </li>
        ))}
      </ol>

      <div style={{
        marginTop: 24, fontSize: 11, letterSpacing: '0.14em',
        textTransform: 'uppercase', color: '#6B6770', fontWeight: 600,
        marginBottom: 12,
      }}>Reuses</div>
      <p style={{ fontSize: 12, color: '#6B6770', lineHeight: 1.55, margin: 0 }}>
        Source Serif 4 + Inter type pair · Violet/Cyan brand · iOS frame and
        bottom-sheet primitives shared with onboarding · same hairline borders,
        18-22px radii, 160ms-cubic transitions throughout.
      </p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<CoreCanvas />);
