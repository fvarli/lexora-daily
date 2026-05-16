// Lexora Daily — Phase 4C · Home + Library.
//
// Phase 4C changes:
// - Habit cue copy now short + human ("Before coffee?" / "Quick reset?")
// - "Selected by Lexora editors" trust mark above picks
// - "Because you chose Culture in onboarding" continuity tag
// - Privacy reassurance line under guest banner
// - Stage-aware Home (day1 mode supported in addition to mature)
// - Onboarding context passed in via `interests` and `goal` props

function greetingFor(hour) {
  if (hour < 5)  return { l: 'A late hour', g: 'Still up' };
  if (hour < 12) return { l: 'This morning', g: 'Good morning' };
  if (hour < 17) return { l: 'This afternoon', g: 'Good afternoon' };
  if (hour < 21) return { l: 'This evening', g: 'Good evening' };
  return            { l: 'Tonight', g: 'Good night' };
}

// Short, human, non-preachy retention cues (Phase 4C copy rewrite).
function cueFor(hour) {
  if (hour < 12) return {
    label: 'Before coffee?',
    copy: <>Five words. Ninety seconds. <em>That&apos;s all.</em></>,
  };
  if (hour < 17) return {
    label: 'Quick reset?',
    copy: <>Two minutes between meetings.</>,
  };
  if (hour < 21) return {
    label: 'On your way out?',
    copy: <>Five words, then call it a day.</>,
  };
  return {
    label: 'One last revisit?',
    copy: <>Quieter than a podcast.</>,
  };
}

function CoreHome({ go, guest, openTab, mode = 'active', userStage = 'mature',
                    interests = ['Culture', 'Society'], goal = 'daily-habit' }) {
  const name = guest ? null : 'Mira';
  const hour = new Date().getHours();
  const gr = greetingFor(hour);
  const cue = cueFor(hour);
  const todayStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const weekdayStr = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  // Cue glyph — same set as v4B
  const cueIcon = hour < 12 ? (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="9" r="3.5" />
      <path d="M9 1.5v2 M9 14.5v2 M1.5 9h2 M14.5 9h2 M3.6 3.6l1.4 1.4 M13 13l1.4 1.4 M3.6 14.4l1.4-1.4 M13 5l1.4-1.4"/>
    </svg>
  ) : hour < 18 ? (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="9" r="3" /><path d="M3 14h12"/>
    </svg>
  ) : (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 10a5.5 5.5 0 1 1-6-7 4 4 0 0 0 6 7z"/>
    </svg>
  );

  if (mode === 'active') return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 96 }}>
      <div className="home-stage">

      <div className="appbar-greet">
        <div>
          <div className="appbar-greet-l">{gr.l}</div>
          <div className="appbar-greet-h">
            {gr.g}{name ? <>, <em>{name}</em></> : null}<span className="h-dot">.</span>
          </div>
        </div>
        {guest ? (
          <button onClick={() => openTab('profile')}
            style={{ alignSelf: 'flex-end', border: 'none', background: 'transparent',
              padding: 0, cursor: 'pointer' }}>
            <span className="guest-pill">
              <span className="guest-pill-glyph">
                <svg viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6.5" cy="4.5" r="2.5"/>
                  <path d="M2 11.5c.8-2 2.5-3 4.5-3s3.7 1 4.5 3"/>
                </svg>
              </span>
              Guest
            </span>
          </button>
        ) : (
          <button className="icbtn" aria-label="Profile" onClick={() => openTab('profile')}
            style={{ alignSelf: 'flex-end' }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'var(--tint-soft)', color: 'var(--tint)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: '"Source Serif 4", Georgia, serif',
              fontStyle: 'italic', fontSize: 16, fontWeight: 500,
              border: '1px solid var(--tint-line)',
            }}>M</div>
          </button>
        )}
      </div>
      <div className="appbar-greet-meta">
        <span>{weekdayStr} · {todayStr}</span>
        <span>Issue 142</span>
      </div>

      <div className="momentum" onClick={() => go('progress')}>
        <div className="momentum-num">12</div>
        <div className="momentum-divider" />
        <div className="momentum-body">
          <div className="momentum-t">Twelve days, kept.</div>
          <div className="momentum-s">42 min this week · 18 words mastered</div>
        </div>
        <div className="momentum-arrow">{CoreIcons.arrow}</div>
      </div>

      {/* Continue hero */}
      <div className="ch-hero" onClick={() => go('reader')}>
        <div className="ch-hero-cover">
          <div className="ch-hero-eyebrow">
            <span className="badge">
              <span className="pulse" />
              <span>Continue</span>
            </span>
            <span>4:08 left</span>
          </div>
          <div className="ch-hero-title">An evening in the <em>spice quarter</em></div>
          <div className="ch-hero-resume">{CoreIcons.play}</div>
        </div>
        <div className="ch-hero-foot">
          <div className="ch-hero-foot-meta">
            <span>Stories</span><span className="dot" />
            <span>B1</span><span className="dot" />
            <span>Last opened 14:32</span>
          </div>
          <div className="ch-hero-progress">
            <div className="ch-hero-progress-bar">
              <div style={{ width: '60%' }} />
            </div>
            <div className="ch-hero-progress-l">60%</div>
          </div>
        </div>
      </div>

      {/* Today slim */}
      <div>
        <div className="today-card" onClick={() => go('reader')}>
          <div className="today-card-band" />
          <div className="today-card-body">
            <div className="today-card-l">Today's edition · Issue 142</div>
            <div className="today-card-t">The small city that <em>learned to listen</em></div>
            <div className="today-card-s">Culture · 6 min · A2</div>
          </div>
          <div className="today-card-arrow">{CoreIcons.arrow}</div>
        </div>
        <div className="why-tag">
          <div className="why-pip" />
          <div>Because you chose <em>Culture</em> in onboarding · 6 minutes fits your <em>daily 10-min goal</em>.</div>
        </div>
      </div>

      {/* Time-of-day cue — Phase 4C shorter copy */}
      <div className="home-cue" onClick={() => go('rsession')}>
        <div className="home-cue-glyph">{cueIcon}</div>
        <div className="home-cue-body">
          <div className="home-cue-l">{cue.label}</div>
          <div className="home-cue-t">{cue.copy}</div>
        </div>
        <div className="home-cue-arrow">{CoreIcons.arrow}</div>
      </div>

      {/* Picks — with editor trust mark */}
      <div className="sechead-editorial">
        <div className="sechead-editorial-rule" />
        <div className="sechead-editorial-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'space-between' }}>
          <span>Picked for you</span>
          <span className="trust-mark"><span className="trust-pip" />Lexora editors</span>
        </div>
        <div className="sechead-editorial-t">Three more, if you have the time</div>
      </div>
      {[
        { topic: 'Society',    minutes: 4, level: 'A2', title: 'A quiet rebellion in <em>typewriter</em> repair shops', hue: 'linear-gradient(135deg,#5B21B6,#9333EA)' },
        { topic: 'Technology', minutes: 7, level: 'B1', title: 'How a small team rebuilt the city\'s clocks',           hue: 'linear-gradient(135deg,#0E7490,#06B6D4)' },
        { topic: 'Travel',     minutes: 6, level: 'A2', title: 'The Sunday <em>train</em> nobody told you about',        hue: 'linear-gradient(135deg,#7C2D12,#EA580C)' },
      ].map((a, i) => (
        <div key={i} className="acard" onClick={() => go('reader')}>
          <div className="acard-thumb" style={{ background: a.hue }}>
            <div className="thumb-l">{a.level}</div>
          </div>
          <div className="acard-body">
            <div className="acard-eyebrow">{a.topic} · {a.minutes} min</div>
            <div className="acard-title" dangerouslySetInnerHTML={{ __html: a.title }} />
            <div className="acard-meta">
              <span className="lvl">{a.level}</span>
              <span>·</span>
              <span>English</span>
            </div>
          </div>
        </div>
      ))}

      <div className="tomorrow" onClick={() => go('reader')}>
        <div className="tomorrow-glyph">→</div>
        <div className="tomorrow-body">
          <div className="tomorrow-l">Tomorrow's edition · 5 min</div>
          <div className="tomorrow-t">
            A baker, an alleyway, and a <em>stubborn cat</em>.
          </div>
        </div>
      </div>

      {guest && (
        <div className="privacy-line">
          <svg viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <rect x="2" y="5" width="7" height="5" rx="0.8" />
            <path d="M3.5 5V3.5a2 2 0 0 1 4 0V5" />
          </svg>
          Reading stays on this device · private
        </div>
      )}

      </div>
    </div>
  );

  // ──────── NEW USER (Day 1) ────────
  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 96 }}>
      <div className="home-stage">

      <div className="appbar-greet">
        <div>
          <div className="appbar-greet-l">{gr.l}</div>
          <div className="appbar-greet-h">
            {gr.g}<span className="h-dot">.</span>
          </div>
        </div>
      </div>
      <div className="appbar-greet-meta">
        <span>Day one</span>
        <span>Welcome to Lexora</span>
      </div>

      {/* Day-1 hero — Today is the act */}
      <div className="ch-hero" onClick={() => go('reader')}>
        <div className="ch-hero-cover">
          <div className="ch-hero-eyebrow">
            <span className="badge">
              <span className="pulse" />
              <span>Today</span>
            </span>
            <span>6 min · A2</span>
          </div>
          <div className="ch-hero-title">The small city that <em>learned to listen</em></div>
          <div className="ch-hero-resume">{CoreIcons.play}</div>
        </div>
        <div className="ch-hero-foot">
          <div className="ch-hero-foot-meta">
            <span>Issue 142</span><span className="dot" />
            <span>Culture</span><span className="dot" />
            <span>By Mira Aydın</span>
          </div>
          <div style={{
            fontSize: 13.5, color: 'var(--text-mute)', lineHeight: 1.5,
            marginTop: 4,
            fontFamily: '"Source Serif 4", Georgia, serif',
            fontStyle: 'italic', letterSpacing: '-0.005em',
          }}>
            A new mayor proposed spending a year simply listening to residents, one neighbourhood at a time.
          </div>
        </div>
      </div>

      <div className="why-tag">
        <div className="why-pip" />
        <div>Because you chose <em>Culture</em> in onboarding · a gentle place to start.</div>
      </div>

      {/* Starter rails */}
      <div className="sechead-editorial">
        <div className="sechead-editorial-rule" />
        <div className="sechead-editorial-eyebrow">Start here</div>
        <div className="sechead-editorial-t">Three ways into the library</div>
      </div>

      <div className="lib-quick">
        {[
          { t: 'Quick reads', meta: '12 articles · under five min', hue: 'linear-gradient(135deg,#0E7490,#06B6D4)' },
          { t: 'Weekend stories', meta: '18 long reads · fiction', hue: 'linear-gradient(135deg,#7F1D1D,#E11D48)' },
          { t: 'Travel conversations', meta: '16 real-world situations', hue: 'linear-gradient(135deg,#92400E,#F59E0B)' },
        ].map((c, i) => (
          <div key={i} className="lib-quick-tile"
            style={{ flex: '0 0 200px', padding: 0, overflow: 'hidden' }}
            onClick={() => openTab('library')}>
            <div style={{ height: 80, background: c.hue }} />
            <div style={{ padding: '12px 14px 14px' }}>
              <div className="lib-quick-tile-t" style={{ marginTop: 0 }}>{c.t}</div>
              <div className="lib-quick-tile-meta">{c.meta}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty vocab cue */}
      <div className="empty" style={{ marginTop: 12 }}>
        <div className="empty-glyph">
          <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 4h6a3 3 0 0 1 3 3v9a3 3 0 0 0-3-3H3z M15 4H9a3 3 0 0 0-3 3v9a3 3 0 0 1 3-3h6z" />
          </svg>
        </div>
        <div className="empty-h">Tap a word while reading — that&apos;s how vocabulary <em>grows</em>.</div>
        <div className="empty-p">
          Once you&apos;ve saved a few words, this is where they&apos;ll come back to you — spaced out, gently.
        </div>
      </div>

      </div>
    </div>
  );
}

// ────────── LIBRARY ──────────
// Phase 4C: trust mark above editor's picks, onboarding continuity line.
function CoreLibrary({ go }) {
  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 96 }}>
      <CoreAppBar
        left="May 2026 · Issue 142"
        title={<><span style={{ fontStyle: 'normal' }}>The</span> <em>Library</em></>} />

      <div className="search">
        {CoreIcons.search}
        <input placeholder="Search articles, topics, words…" />
      </div>

      <div className="lib-note">
        <div className="lib-note-l">Editor's note · May</div>
        <p className="lib-note-p">
          This week, the special issue is small towns. Five reads about places that
          outlived their own decline — quietly, mostly, with patience.
        </p>
        <div className="lib-note-sig">— The Lexora editors</div>
      </div>

      <div className="lib-spread" onClick={() => go('reader')}>
        <div className="lib-spread-cover">
          <div className="lib-spread-eyebrow"><span>Special issue</span></div>
          <div className="lib-spread-title">
            How <em>small towns</em> are quietly outliving their cities.
          </div>
          <div className="lib-spread-meta">
            <strong>5 articles</strong> · Culture &amp; Society
          </div>
          <div className="lib-spread-cta">Open spread {CoreIcons.arrow}</div>
        </div>
      </div>

      <div className="lib-because">
        <div className="lib-because-l">Because you read it</div>
        <div className="lib-because-h">
          You finished <em>"The small city that learned to listen"</em>. These three pick up where it left off.
        </div>
        <div className="lib-because-grid">
          {[
            { t: 'The bus driver who learned every name on his route', m: 'Culture · 3 min · A2' },
            { t: 'Why mayors are writing letters again',                m: 'Society · 5 min · A2' },
            { t: 'Notes from a slow-living festival in Trabzon',        m: 'Culture · 6 min · B1' },
          ].map((p, i) => (
            <div key={i} className="lib-because-row" onClick={() => go('reader')}>
              <div className="n">0{i + 1}</div>
              <div className="b">
                <div className="t">{p.t}</div>
                <div className="m">{p.m}</div>
              </div>
              <div style={{ alignSelf: 'center', color: 'var(--text-soft)' }}>
                {CoreIcons.arrow}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lib-levelup" onClick={() => go('reader')}>
        <div className="lib-levelup-grade">B1</div>
        <div className="lib-levelup-l">When you're ready</div>
        <div className="lib-levelup-h">
          Try a <em>B1</em> read this week. Just one.
        </div>
        <p className="lib-levelup-p">
          You're 68% through A2. A single B1 article a week will pull the rest forward without straining.
        </p>
        <button className="lib-levelup-cta">
          Open a B1 article {CoreIcons.arrow}
        </button>
      </div>

      {/* Editor's picks with trust mark */}
      <div className="sechead-editorial">
        <div className="sechead-editorial-rule" />
        <div className="sechead-editorial-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'space-between' }}>
          <span>Editor's picks · this week</span>
          <span className="trust-mark"><span className="trust-pip" />Curated by humans</span>
        </div>
      </div>
      <div className="lib-picks">
        {[
          { t: 'The small city that learned to listen',          topic: 'Culture',    minutes: 6, level: 'A2' },
          { t: 'A quiet rebellion in typewriter repair shops',   topic: 'Society',    minutes: 4, level: 'A2' },
          { t: 'How a small team rebuilt the city\'s clocks',    topic: 'Technology', minutes: 7, level: 'B1' },
        ].map((p, i) => (
          <div key={i} className="lib-pick" onClick={() => go('reader')}>
            <div className="lib-pick-n">0{i + 1}</div>
            <div className="lib-pick-body">
              <div className="lib-pick-t">{p.t}</div>
              <div className="lib-pick-meta">
                <span>{p.topic}</span><span className="dot" />
                <span>{p.minutes} min</span><span className="dot" />
                <span>{p.level}</span>
              </div>
            </div>
            <div style={{ color: 'var(--text-soft)', alignSelf: 'center', flexShrink: 0 }}>
              {CoreIcons.arrow}
            </div>
          </div>
        ))}
      </div>

      <div className="sechead-editorial">
        <div className="sechead-editorial-rule" />
        <div className="sechead-editorial-eyebrow">Under five minutes</div>
        <div className="sechead-editorial-d">Coffee-break length.</div>
      </div>
      <div className="lib-quick">
        {[
          { time: 3, t: 'The bus driver who learned every name on his route' },
          { time: 4, t: 'Why your morning light matters more than coffee' },
          { time: 4, t: 'A baker, an alleyway, and a stubborn cat' },
          { time: 5, t: 'The Sunday train nobody told you about' },
        ].map((q, i) => (
          <div key={i} className="lib-quick-tile" onClick={() => go('reader')}>
            <div className="lib-quick-tile-time">{q.time}</div>
            <div className="lib-quick-tile-t">{q.t}</div>
            <div className="lib-quick-tile-meta">A2 · English</div>
          </div>
        ))}
      </div>

      <div className="sechead-editorial">
        <div className="sechead-editorial-rule" />
        <div className="sechead-editorial-eyebrow">By the subject</div>
      </div>
      <div className="lib-topics">
        {[
          { g: 'C', t: 'Culture & food',       s: '19 reads · cities, kitchens, customs', hue: 'linear-gradient(135deg,#166534,#22C55E)' },
          { g: 'B', t: 'Business English',     s: '24 reads · meetings, idioms, email',   hue: 'linear-gradient(135deg,#1E3A8A,#3B82F6)' },
          { g: 'T', t: 'Travel conversations', s: '16 reads · real-world situations',     hue: 'linear-gradient(135deg,#92400E,#F59E0B)' },
          { g: 'W', t: 'Weekend long reads',   s: '18 reads · short fiction',             hue: 'linear-gradient(135deg,#7F1D1D,#E11D48)' },
          { g: 'S', t: 'Science & nature',     s: '14 reads · curious explainers',        hue: 'linear-gradient(135deg,#0E7490,#06B6D4)' },
        ].map((t, i) => (
          <div key={i} className="lib-topic" onClick={() => go('reader')}>
            <div className="lib-topic-glyph" style={{ background: t.hue }}>{t.g}</div>
            <div className="lib-topic-body">
              <div className="lib-topic-t">{t.t}</div>
              <div className="lib-topic-s">{t.s}</div>
            </div>
            <div className="lib-topic-count">→</div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { CoreHome, CoreLibrary });
