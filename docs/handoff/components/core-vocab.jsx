// Lexora Daily — Phase 4D · Words + Review (starter/unlocked modes, proper grades).
//
// REVIEW MODES:
//   'starter' — first 5 sessions. Tap-to-flip + 4 buttons only. No swipe,
//               no peek, no gesture hints.
//   'unlocked' — swipe gestures + long-press peek + edge tints + hints rail.
//                A one-time "Swipe shortcuts unlocked" toast is shown on
//                the first session after unlock.
//
// REVIEW GRADES (SM-2 lite):
//   again — <1 min, repeat in this session
//   hard  — 1 day, interval reduced
//   good  — 3 days, interval *= 2.5
//   easy  — 7 days, interval *= 2.5 *and* if word has ≥5 successful reviews
//           prior, mark as mastered candidate
//
// Completion counts each grade so the summary reflects the real session.

function CoreWords({ go, openTab, userStage = 'mature' }) {
  const [tab, setTab] = React.useState('all');

  const all = userStage === 'day1' ? [] : userStage === 'day3' ? [
    { en: 'market',  tr: 'pazar',     status: 'learning',  due: 'tomorrow', ago: '2d' },
    { en: 'evening', tr: 'akşam',     status: 'learning',  due: 'tomorrow', ago: '1d' },
    { en: 'morning', tr: 'sabah',     status: 'learning',  due: 'tomorrow', ago: '1d' },
  ] : [
    { en: 'murmur',        tr: 'mırıltı',    status: 'learning',  due: 'today',    ago: '2d' },
    { en: 'vendors',       tr: 'satıcılar',  status: 'learning',  due: 'today',    ago: '3d' },
    { en: 'gather',        tr: 'toplanmak',  status: 'learning',  due: 'today',    ago: '1w' },
    { en: 'patient',       tr: 'sabırlı',    status: 'reviewing', due: 'today',    ago: '4d' },
    { en: 'listening',     tr: 'dinleyerek', status: 'reviewing', due: 'today',    ago: '1w' },
    { en: 'market',        tr: 'pazar',      status: 'learning',  due: 'tomorrow', ago: '2d' },
    { en: 'neighbour',     tr: 'komşu',      status: 'reviewing', due: '2 days',   ago: '2w' },
    { en: 'evening',       tr: 'akşam',      status: 'mastered',  due: '—',        ago: '3w' },
    { en: 'morning',       tr: 'sabah',      status: 'mastered',  due: '—',        ago: '4w' },
    { en: 'neighbourhood', tr: 'mahalle',    status: 'mastered',  due: '—',        ago: '5w' },
  ];
  const due = all.filter(w => w.due === 'today').length;
  const counts = {
    all:        all.length,
    learning:   all.filter(w => w.status === 'learning').length,
    reviewing:  all.filter(w => w.status === 'reviewing').length,
    mastered:   all.filter(w => w.status === 'mastered').length,
  };
  const filtered = tab === 'all' ? all : all.filter(w => w.status === tab);

  if (userStage === 'day1' || all.length === 0) {
    return (
      <div style={{ height: '100%', overflow: 'auto', paddingBottom: 96 }}>
        <CoreAppBar left="Your vocabulary" title="Words" />
        <div className="empty">
          <div className="empty-glyph">
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 4h6a3 3 0 0 1 3 3v9a3 3 0 0 0-3-3H3z M15 4H9a3 3 0 0 0-3 3v9a3 3 0 0 1 3-3h6z" />
            </svg>
          </div>
          <div className="empty-h">No saved words <em>yet</em>.</div>
          <div className="empty-p">
            Tap any underlined word while reading. We&apos;ll bring it back to you tomorrow, then in three days, then a week.
          </div>
          <button className="empty-cta" onClick={() => openTab('home')}>
            Open today&apos;s edition
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 96 }}>
      <CoreAppBar left="Your vocabulary" title="Words" />

      {due > 0 ? (
        <div className="words-due">
          <div className="words-due-l">
            <div className="words-due-n">{due}</div>
            <div>
              <div className="words-due-t">due to review today</div>
              <div className="words-due-s">~90 seconds · spaced repetition</div>
            </div>
          </div>
          <button className="words-due-cta" onClick={() => go('rsession')}>
            Start
            {CoreIcons.arrow}
          </button>
        </div>
      ) : (
        <div className="empty" style={{ marginBottom: 16 }}>
          <div className="empty-h">Nothing due <em>today</em>.</div>
          <div className="empty-p">Your first review batch arrives tomorrow morning.</div>
        </div>
      )}

      <div className="search">
        {CoreIcons.search}
        <input placeholder="Search saved words…" />
      </div>

      <div className="words-tabs">
        {[
          { k: 'all',       l: 'All',       c: counts.all,       color: 'var(--text)' },
          { k: 'learning',  l: 'Learning',  c: counts.learning,  color: 'var(--accent)' },
          { k: 'reviewing', l: 'Reviewing', c: counts.reviewing, color: 'var(--tint)' },
          { k: 'mastered',  l: 'Mastered',  c: counts.mastered,  color: 'var(--text-mute)' },
        ].map(t => (
          <button key={t.k} className={`words-tab ${tab === t.k ? 'active' : ''}`}
            onClick={() => setTab(t.k)}>
            <span className="words-tab-pip" style={{ background: t.color }} />
            <span className="words-tab-l">{t.l}</span>
            <span className="words-tab-c">{t.c}</span>
          </button>
        ))}
      </div>

      <div className="words-list">
        {filtered.map((w, i) => (
          <div key={i} className="word-row" onClick={() => openTab('home')}>
            <div className="w">{w.en}</div>
            <div className="tr">{w.tr}</div>
            <div className="word-row-meta mono">{w.ago}</div>
            <div className={`pip ${w.status}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

// Rotating completion lines — Phase 4D rewrite. No "your morning self".
const RS_DONE_LINES = [
  ['Five revisited.',           'One now feels familiar. The rest can wait until morning.'],
  ['Quiet work, done.',          'Five words sharper than yesterday — small acts of memory.'],
  ['Enough for today.',          'Five revisited, one promoted, no streak broken. We&apos;ll see you tomorrow.'],
];

// SM-2-lite intervals. Returns a string label only for prototype.
function intervalForGrade(grade) {
  if (grade === 'again') return '<1m';
  if (grade === 'hard')  return '1d';
  if (grade === 'good')  return '3d';
  if (grade === 'easy')  return '7d';
  return '';
}

// `reviewMode` controls progressive disclosure:
//   'starter'  — buttons only, no swipe, no peek
//   'unlocked' — full gesture model (Phase 4B/C kinetic)
function CoreRSession({ go, reviewMode = 'unlocked', showUnlockToast = false }) {
  const cards = [
    { en: 'murmur',    ipa: '/ˈmɜː.mə/',     pos: 'noun', tr: 'mırıltı',    ex: 'A soft <strong>murmur</strong> filled the room.',           ctx: 'From <em>The small city</em>',  reviewsBefore: 2 },
    { en: 'vendors',   ipa: '/ˈvendəz/',     pos: 'noun', tr: 'satıcılar',  ex: 'The <strong>vendors</strong> arranged their stalls.',         ctx: 'From <em>The small city</em>',  reviewsBefore: 1 },
    { en: 'listening', ipa: '/ˈlɪs.ən.ɪŋ/',  pos: 'verb', tr: 'dinleyerek', ex: 'They were quietly <strong>listening</strong>.',               ctx: 'From <em>The small city</em>',  reviewsBefore: 4 },
    { en: 'gather',    ipa: '/ˈɡæðə/',       pos: 'verb', tr: 'toplanmak',  ex: 'Friends <strong>gather</strong> on Sunday mornings.',         ctx: 'From <em>Spice quarter</em>',    reviewsBefore: 3 },
    { en: 'patient',   ipa: '/ˈpeɪ.ʃənt/',   pos: 'adj.', tr: 'sabırlı',    ex: 'A <strong>patient</strong>, careful interviewer.',            ctx: 'From <em>Mayor&apos;s notebook</em>', reviewsBefore: 6 },
  ];
  const [i, setI] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [drag, setDrag] = React.useState({ x: 0, y: 0, active: false });
  const [flying, setFlying] = React.useState(null);
  const [peeking, setPeeking] = React.useState(false);
  const [justDone, setJustDone] = React.useState(-1);
  const [doneLine] = React.useState(() =>
    RS_DONE_LINES[Math.floor(Math.random() * RS_DONE_LINES.length)]);
  // Per-grade tally — drives the completion summary
  const [tally, setTally] = React.useState({ again: 0, hard: 0, good: 0, easy: 0, mastered: 0 });
  // One-time toast for users who just transitioned to unlocked
  const [unlockVisible, setUnlockVisible] = React.useState(showUnlockToast);
  React.useEffect(() => {
    if (!unlockVisible) return;
    const t = setTimeout(() => setUnlockVisible(false), 3200);
    return () => clearTimeout(t);
  }, [unlockVisible]);

  const pressRef = React.useRef({ timer: null, moved: false });
  const moveRef = React.useRef({ last: null, samples: [] });

  const w = cards[i];

  const cancelLongPress = () => {
    if (pressRef.current.timer) {
      clearTimeout(pressRef.current.timer);
      pressRef.current.timer = null;
    }
  };

  const commit = (grade) => {
    cancelLongPress();
    setPeeking(false);
    setFlying(grade === 'again' ? 'left' : grade === 'easy' ? 'up' : 'right');
    setJustDone(i);
    // Mastery candidate: only if 'easy' AND word has ≥5 prior successes.
    const masteryEarned = grade === 'easy' && (w.reviewsBefore || 0) >= 5;
    setTally(prev => ({
      ...prev,
      [grade]: prev[grade] + 1,
      mastered: prev.mastered + (masteryEarned ? 1 : 0),
    }));
    setTimeout(() => {
      if (i + 1 >= cards.length) {
        setDone(true);
      } else {
        setI(i + 1);
        setFlipped(false);
        setFlying(null);
        setDrag({ x: 0, y: 0, active: false });
        setTimeout(() => setJustDone(-1), 240);
      }
    }, 280);
  };

  // Gesture handlers — only attached when reviewMode === 'unlocked'.
  const onPointerDown = (e) => {
    if (flying) return;
    if (reviewMode !== 'unlocked') return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    pressRef.current.moved = false;

    if (!flipped) {
      pressRef.current.timer = setTimeout(() => {
        if (!pressRef.current.moved) setPeeking(true);
      }, 280);
    }
    setDrag({ x: 0, y: 0, active: true, start: { x: e.clientX, y: e.clientY } });
    moveRef.current = { last: { t: performance.now(), x: e.clientX, y: e.clientY }, samples: [] };
  };

  const onPointerMove = (e) => {
    if (!drag.active) return;
    const dx = e.clientX - drag.start.x;
    const dy = e.clientY - drag.start.y;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
      pressRef.current.moved = true;
      cancelLongPress();
    }
    const now = performance.now();
    const last = moveRef.current.last;
    if (last && now - last.t > 8) {
      moveRef.current.samples.push({ dt: now - last.t, dx: e.clientX - last.x, dy: e.clientY - last.y });
      if (moveRef.current.samples.length > 5) moveRef.current.samples.shift();
      moveRef.current.last = { t: now, x: e.clientX, y: e.clientY };
    }
    if (!flipped) return;
    setDrag(d => ({ ...d, x: dx, y: dy }));
  };

  const computeVelocity = () => {
    const s = moveRef.current.samples;
    if (s.length === 0) return { vx: 0, vy: 0 };
    const total = s.reduce((a, c) => ({ dt: a.dt + c.dt, dx: a.dx + c.dx, dy: a.dy + c.dy }),
                          { dt: 0, dx: 0, dy: 0 });
    if (total.dt === 0) return { vx: 0, vy: 0 };
    return { vx: total.dx / total.dt, vy: total.dy / total.dt };
  };

  const onPointerUp = (e) => {
    cancelLongPress();
    if (peeking) { setPeeking(false); return; }
    if (!drag.active) return;
    if (!flipped && Math.abs(drag.x) < 6 && Math.abs(drag.y) < 6) {
      setFlipped(true);
      setDrag({ x: 0, y: 0, active: false });
      return;
    }
    if (!flipped) {
      setDrag({ x: 0, y: 0, active: false });
      return;
    }
    const { vx, vy } = computeVelocity();
    const fastUp    = vy < -0.8;
    const fastLeft  = vx < -0.8;
    const fastRight = vx >  0.8;

    if (drag.y < -80 || fastUp)         commit('easy');
    else if (drag.x > 100 || fastRight) commit('good');
    else if (drag.x < -100 || fastLeft) commit('again');
    else setDrag({ x: 0, y: 0, active: false });
  };

  if (done) {
    return (
      <div className="rs4-done">
        <div className="rs4-done-eyebrow">Review complete</div>
        <h1 className="rs4-done-h"><em>{doneLine[0]}</em></h1>
        <p className="rs4-done-p" dangerouslySetInnerHTML={{ __html: doneLine[1] }} />

        <div className="rs4-constellation">
          {[0,1,2,3,4].map(idx => (
            <div key={idx} className="rs4-constellation-dot fill">
              <div className="ring"><div className="inner" /></div>
              <div className="lbl">0{idx + 1}</div>
            </div>
          ))}
        </div>

        <div className="rs4-done-stats">
          <div>
            <div className="rs4-done-stat-n">{cards.length}</div>
            <div className="rs4-done-stat-l">Reviewed</div>
          </div>
          <div>
            <div className="rs4-done-stat-n">{tally.mastered}</div>
            <div className="rs4-done-stat-l">Mastered</div>
          </div>
          <div>
            <div className="rs4-done-stat-n">2d</div>
            <div className="rs4-done-stat-l">Next due</div>
          </div>
        </div>

        {/* Grade breakdown — believable summary */}
        <div style={{
          display: 'flex', gap: 12, marginBottom: 22,
          padding: '12px 14px',
          background: 'var(--bg-sunken)',
          borderRadius: 14,
          fontSize: 11.5, color: 'var(--text-mute)',
        }}>
          <span><strong style={{ color: '#DC2626' }}>{tally.again}</strong> again</span>
          <span><strong style={{ color: '#D97706' }}>{tally.hard}</strong> hard</span>
          <span><strong style={{ color: 'var(--tint)' }}>{tally.good}</strong> good</span>
          <span><strong style={{ color: '#16A34A' }}>{tally.easy}</strong> easy</span>
        </div>

        <button className="btn btn-primary" onClick={() => go('home')}>
          Back to today
        </button>
      </div>
    );
  }

  // Drag transform / edge opacities (only meaningful when unlocked)
  const dx = drag.x, dy = drag.y;
  const rot = Math.max(-12, Math.min(12, dx / 14));
  const cardTransform = drag.active
    ? `translate(${dx}px, ${dy < 0 ? dy : dy * 0.2}px) rotate(${rot}deg)`
    : '';
  const edgeOpacityLeft  = dx < 0 && Math.abs(dx) > Math.abs(dy) ? Math.min(1, -dx / 100) : 0;
  const edgeOpacityRight = dx > 0 && Math.abs(dx) > Math.abs(dy) ? Math.min(1,  dx / 100) : 0;
  const edgeOpacityUp    = dy < 0 && Math.abs(dy) > Math.abs(dx) * 0.7 ? Math.min(1, -dy / 80) : 0;

  return (
    <div className={`rs4 mode-${reviewMode}`}>
      {unlockVisible && (
        <div className="rs4-unlock">
          <div className="rs4-unlock-glyph">
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 6l2.5 2.5L10 3" />
            </svg>
          </div>
          <div>
            <div className="rs4-unlock-t">Swipe shortcuts unlocked</div>
            <div className="rs4-unlock-s">← Again · → Good · ↑ Easy</div>
          </div>
        </div>
      )}

      <div className="rs4-head">
        <button className="icbtn" onClick={() => go('home')}>{CoreIcons.close}</button>
        <div className="rs4-head-l">
          {cards.map((_, j) => (
            <div key={j} className={`rs4-pip ${j < i ? 'done' : j === i ? 'current' : ''} ${j === justDone ? 'just-done' : ''}`} />
          ))}
        </div>
        <div className="rs4-head-c">{i + 1}<span style={{ opacity: 0.5 }}> / {cards.length}</span></div>
      </div>

      <div className="rs4-stack">
        {cards[i + 2] && <div className="rs4-stack-card depth-2" />}
        {cards[i + 1] && <div className="rs4-stack-card depth-1" />}

        <div className={`rs4-stack-card depth-0 ${drag.active ? 'dragging' : ''} ${flying ? 'flying-' + flying : ''} ${peeking ? 'peeking' : ''}`}
          style={{ transform: cardTransform }}
          onClick={() => reviewMode === 'starter' && !flipped && setFlipped(true)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}>

          <div className="rs4-edge left"  style={{ opacity: edgeOpacityLeft }} />
          <div className="rs4-edge right" style={{ opacity: edgeOpacityRight }} />
          <div className="rs4-edge up"    style={{ opacity: edgeOpacityUp }} />
          <div className="rs4-edge-label left"  style={{ opacity: edgeOpacityLeft  }}>Again ←</div>
          <div className="rs4-edge-label right" style={{ opacity: edgeOpacityRight }}>→ Good</div>
          <div className="rs4-edge-label up"    style={{ opacity: edgeOpacityUp    }}>↑ Easy</div>

          <div className="rs4-stage">{flipped ? 'Translation' : peeking ? 'Peek' : 'Recognise'}</div>

          {!flipped ? (
            <div className="rs4-front">
              <div className="rs4-pos">{w.pos}</div>
              <div className="rs4-w">{w.en}</div>
              <div className="rs4-ipa">{w.ipa}</div>
              <button className="rs4-speaker" onClick={(e) => e.stopPropagation()}>
                {CoreIcons.speaker}
                <span>Hear it</span>
              </button>
              <div className="rs4-hint">
                {reviewMode === 'starter'
                  ? 'Tap to reveal, then choose how it felt.'
                  : <>Tap to flip · <span className="kbd">hold</span> to peek</>}
              </div>
            </div>
          ) : (
            <div className="rs4-back">
              <div className="rs4-back-w">{w.en}</div>
              <div className="rs4-back-meta">
                <span>{w.pos}</span>
                <span style={{ opacity: 0.4 }}>·</span>
                <span>{w.ipa}</span>
              </div>
              <div className="rs4-back-tr">{w.tr}</div>
              <div className="rs4-back-ex" dangerouslySetInnerHTML={{ __html: w.ex }} />
              <div className="rs4-back-ctx" dangerouslySetInnerHTML={{ __html: w.ctx }} />
            </div>
          )}

          {/* Peek overlay — only in unlocked mode */}
          {reviewMode === 'unlocked' && (
            <div className="rs4-peek-overlay">
              <div className="label">Translation peek</div>
              <div className="peek-tr">{w.tr}</div>
              <div className="hint">Release to hide</div>
            </div>
          )}
        </div>
      </div>

      {flipped ? (
        <>
          <div className="rs4-grades">
            <button className="rs4-grade again" onClick={() => commit('again')}>
              <div className="label">Again</div>
              <div className="interval">{intervalForGrade('again')}</div>
            </button>
            <button className="rs4-grade hard" onClick={() => commit('hard')}>
              <div className="label">Hard</div>
              <div className="interval">{intervalForGrade('hard')}</div>
            </button>
            <button className="rs4-grade good" onClick={() => commit('good')}>
              <div className="label">Good</div>
              <div className="interval">{intervalForGrade('good')}</div>
            </button>
            <button className="rs4-grade easy" onClick={() => commit('easy')}>
              <div className="label">Easy</div>
              <div className="interval">{intervalForGrade('easy')}</div>
            </button>
          </div>

          {reviewMode === 'unlocked' && (
            <div className="rs4-gesture-hints">
              <span><span className="key arrow-l">←</span> Again</span>
              <span><span className="key arrow-r">→</span> Good</span>
              <span><span className="key arrow-u">↑</span> Easy</span>
            </div>
          )}
        </>
      ) : (
        <div style={{
          textAlign: 'center', padding: '12px 0',
          fontSize: 12, color: 'var(--text-soft)', letterSpacing: '0.04em',
        }}>
          {reviewMode === 'starter' ? (
            <>
              <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>Tap card · or </span>
              <button onClick={() => setFlipped(true)}
                style={{ background: 'transparent', border: 'none',
                  color: 'var(--tint)', cursor: 'pointer',
                  font: '600 13px Inter, system-ui',
                  padding: '0 4px', letterSpacing: '-0.005em' }}>
                Reveal answer
              </button>
            </>
          ) : (
            <>
              <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>Tap · </span>
              <button onClick={() => setFlipped(true)}
                style={{ background: 'transparent', border: 'none',
                  color: 'var(--tint)', cursor: 'pointer',
                  font: '600 13px Inter, system-ui',
                  padding: '0 4px', letterSpacing: '-0.005em' }}>
                Reveal answer
              </button>
              <span style={{ fontFamily: '"JetBrains Mono", monospace' }}> · or hold to peek</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}

Object.assign(window, { CoreWords, CoreRSession, intervalForGrade, RS_DONE_LINES });
