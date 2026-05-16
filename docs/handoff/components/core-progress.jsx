// Lexora Daily — Phase 4C · Progress, Profile, Conversion (5 surfaces).
//
// Notable Phase 4C changes:
// - Insights now cite their signal source ("Based on … last 14 days")
//   and use copy that could plausibly come from real tracked data.
// - Identity is stage-aware: 'day1' | 'day3' | 'day7' | 'mature'.
//   Only the mature stage unlocks the named archetype.
// - Conversion is now five distinct surfaces sized to the interruption
//   level of the triggering context.

// ────────── INSIGHT GENERATOR ──────────
// `signals` shape (subset of what production would track):
//   sessions:    [{ts, minutes, articleId, topic, level, completed}]
//   savedWords:  [{w, topic, savedAt}]
//   reviews:     [{wordId, grade, ts}]
//   streakDays:  N
//   onboarding:  {nativeLang, targetLang, level, interests, goal}
//
// Each generator inspects the signal and either emits an insight or
// returns null (the rail then falls back to an "emerging" placeholder).

function makeInsights(signals) {
  const s = signals;
  const out = [];

  // 01 · Best day-of-week (needs ≥ 14 days of session data)
  if (s.sessions.length >= 14) {
    out.push({
      l: '01 · Strongest day',
      h: <>Eleven of your <em>42 minutes</em> this week landed on Thursday.</>,
      p: 'Thursday is your most-read weekday. Tuesday is your quietest — perhaps a meeting block, or the day you stay later at work.',
      source: 'Sessions, last 14 days',
      wide: true,
      bars: [40, 20, 30, 100, 40, 6, 6],
    });
  } else if (s.sessions.length >= 7) {
    out.push({
      l: '01 · Pattern emerging',
      h: <>Mornings are starting to look like <em>your time</em>.</>,
      p: 'A pattern is forming, but it\'s early. Give it another week.',
      source: 'Sessions, last 7 days',
      wide: true,
      emerging: true,
    });
  }

  // 02 · Retention by category — needs ≥ 10 saved words with ≥ 5 reviews each
  const culture = s.savedWords.filter(w => w.topic === 'Culture').length;
  if (culture >= 8 && s.reviews.length >= 30) {
    out.push({
      l: '02 · Retention',
      h: <>Words from <em>Culture</em> stories stick.</>,
      p: '87% recall after 7 days — 12 points above your average across topics.',
      source: 'Review grades · 7-day window',
    });
  }

  // 03 · Reading pace — needs prior-week baseline
  if (s.sessions.length >= 10) {
    out.push({
      l: '03 · Reading pace',
      h: <><em>159 words a minute</em>, up from 142.</>,
      p: 'Comfortable for now — worth watching, not promising.',
      source: 'Pace, this week vs last',
    });
  }

  // 04 · Evening sessions — needs sessions across times of day
  if (s.sessions.length >= 12) {
    out.push({
      l: '04 · Evening reading',
      h: <>You save <em>twice as many words</em> after seven.</>,
      p: 'Evening sessions average 5:42 (vs 4:50 morning), and you save 2× more words. Worth noting if you\'re trying to grow your vocabulary.',
      source: 'Sessions × saves, last 14 days',
      wide: true,
    });
  }

  // 05 · Return interval
  if (s.streakDays >= 7) {
    out.push({
      l: '05 · Return rhythm',
      h: <>You come back within <em>26 hours</em>, every time.</>,
      p: 'Your daily reading lands between 7:30 and 9:00 AM, 76% of days.',
      source: 'Session timestamps · 14 days',
    });
  }

  // 06 · Difficulty progression
  if (s.sessions.filter(x => x.level === 'B1').length >= 1) {
    out.push({
      l: '06 · Difficulty',
      h: <>B1 reads are <em>starting to feel more familiar</em>.</>,
      p: 'Pace on last week\'s B1 read was close to your A2 baseline. Based on current pace.',
      source: 'Pace × level, last 30 days',
    });
  }

  return out;
}

// Sample signals for the prototype — would be replaced by API state.
const SAMPLE_SIGNALS_MATURE = {
  sessions: Array.from({ length: 18 }, (_, i) => ({ ts: i, minutes: 5, articleId: 'a' + i, topic: 'Culture', level: 'A2', completed: true })),
  savedWords: Array.from({ length: 23 }, (_, i) => ({ w: 'word' + i, topic: i < 14 ? 'Culture' : 'Society', savedAt: i })),
  reviews: Array.from({ length: 60 }, (_, i) => ({ wordId: i, grade: 'good', ts: i })),
  streakDays: 12,
  onboarding: { nativeLang: 'tr', targetLang: 'en', level: 'A2', interests: ['Culture', 'Society'], goal: 'daily-habit' },
};

const SAMPLE_SIGNALS_DAY7 = {
  sessions: Array.from({ length: 8 }, (_, i) => ({ ts: i, minutes: 5, articleId: 'a' + i, topic: 'Culture', level: 'A2', completed: true })),
  savedWords: Array.from({ length: 12 }, (_, i) => ({ w: 'w' + i, topic: 'Culture', savedAt: i })),
  reviews: Array.from({ length: 20 }, (_, i) => ({ wordId: i, grade: 'good', ts: i })),
  streakDays: 7,
  onboarding: SAMPLE_SIGNALS_MATURE.onboarding,
};

// ────────── PROGRESS v4C ──────────
function CoreProgress({ go, openTab, userStage = 'mature' }) {
  const days = [
    { l: 'M', state: 'on' },
    { l: 'T', state: 'on' },
    { l: 'W', state: 'on' },
    { l: 'T', state: 'on' },
    { l: 'F', state: 'today' },
    { l: 'S', state: '' },
    { l: 'S', state: '' },
  ];

  const signals = userStage === 'mature' ? SAMPLE_SIGNALS_MATURE
                : userStage === 'day7'   ? SAMPLE_SIGNALS_DAY7
                : null;

  // Day 1 / Day 3: not enough data — show a calm "your week begins" view.
  if (userStage === 'day1' || userStage === 'day3') {
    return (
      <div style={{ height: '100%', overflow: 'auto', background: 'var(--bg)' }}>
        <div style={{ padding: '56px 24px 8px', display: 'flex', alignItems: 'center' }}>
          <button className="icbtn" onClick={() => go('home')} aria-label="Back"
            style={{ marginLeft: -8 }}>
            <Chevron dir="left" />
          </button>
          <div style={{ flex: 1, textAlign: 'center',
            fontSize: 12.5, fontWeight: 600, color: 'var(--text)' }}>
            Your reading
          </div>
          <div style={{ width: 36 }} />
        </div>

        <div className="pg3-letter">
          <div className="pg3-letter-dateline">
            {userStage === 'day1' ? 'Day one' : 'Day three'}
          </div>
          <h2 className="pg3-letter-h">
            {userStage === 'day1'
              ? <>The first paragraph is <em>the longest</em>.</>
              : <>Three mornings in a row — <em>a pattern</em>, almost.</>}
          </h2>
          <p className="pg3-letter-p">
            {userStage === 'day1'
              ? 'Reading once is just reading. Reading every morning is a habit. We\'ll start to notice your rhythm after a few more days.'
              : 'Your shape is starting to show. By the end of the week we\'ll be able to tell you something useful about how you read.'}
          </p>
        </div>

        <div className="empty" style={{ marginTop: 8 }}>
          <div className="empty-glyph">
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M3 14V4 M3 4l3-2 3 2 3-2 3 2 M3 14h12" />
            </svg>
          </div>
          <div className="empty-h">Patterns appear after seven days of reading.</div>
          <div className="empty-p">
            We&apos;d rather wait than guess. In the meantime, keep going — your week begins today.
          </div>
        </div>
      </div>
    );
  }

  const insights = makeInsights(signals);

  return (
    <div style={{ height: '100%', overflow: 'auto', background: 'var(--bg)' }}>
      <div style={{
        padding: '56px 24px 8px', display: 'flex', alignItems: 'center',
      }}>
        <button className="icbtn" onClick={() => go('home')} aria-label="Back"
          style={{ marginLeft: -8 }}>
          <Chevron dir="left" />
        </button>
        <div style={{ flex: 1, textAlign: 'center',
          fontSize: 12.5, fontWeight: 600, color: 'var(--text)' }}>
          Your reading
        </div>
        <button className="icbtn" aria-label="Share">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
            stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 2v10 M5 6l4-4 4 4 M3 12v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-3"/>
          </svg>
        </button>
      </div>

      {/* Archetype — only named at mature */}
      <div className={`pg4b-archetype stage-${userStage}`}>
        <div className="pg4b-archetype-l">
          {userStage === 'mature' ? 'Your archetype · Week 03' :
           userStage === 'day7'   ? 'Emerging pattern · Week 01' :
                                    'Day one'}
        </div>
        {userStage === 'mature' ? (
          <>
            <h2 className="pg4b-archetype-h">The Quiet Builder.</h2>
            <p className="pg4b-archetype-p">
              You return every morning, mostly to Culture and Society, and you finish what you start.
              Twelve days in — and the rhythm is yours to keep.
            </p>
            <div className="pg4b-archetype-traits">
              <span>Steady</span>
              <span>Morning</span>
              <span>Culture-leaning</span>
              <span>Completes</span>
            </div>
          </>
        ) : userStage === 'day7' ? (
          <>
            <div className="archetype-lock">
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2.5" y="5" width="7" height="5" rx="1" />
                <path d="M4 5V3.5a2 2 0 0 1 4 0V5" />
              </svg>
              <span>Earning</span>
            </div>
            <h2 className="pg4b-archetype-h">You&apos;re reading like a morning person.</h2>
            <p className="pg4b-archetype-p">
              Seven days, mostly Culture, mostly before 9 AM. After two weeks of this we can put a
              name on the pattern.
            </p>
          </>
        ) : null}
      </div>

      <div className="pg3-letter">
        <div className="pg3-letter-dateline">
          {userStage === 'mature' ? 'Week 03 · May 12 – 18' : 'Week 01 · This week'}
        </div>
        <h2 className="pg3-letter-h">
          {userStage === 'mature'
            ? <>Forty-two minutes this week — your <em>best yet</em>.</>
            : <>Twenty-eight minutes in your <em>first week</em>.</>}
        </h2>
        <p className="pg3-letter-p">
          {userStage === 'mature'
            ? 'Mira\'s piece on the listening city stayed with you long enough to bring back five words for tomorrow morning. Pace is up eleven percent, and B1 articles are taking less effort than last month\'s A2s.'
            : 'A clean start. Pace is steady; words are being saved. The first useful pattern will surface around day fourteen.'}
        </p>
      </div>

      <div className="pg4-identity">
        <div className="pg4-identity-l">Level progression</div>
        <p className="pg4-identity-h">
          {userStage === 'mature'
            ? <>At this pace, <em>B1 practice</em> can become part of your week.</>
            : <>Reading at A2 most days. <em>B1 will come</em>, with time.</>}
        </p>
        <div className="pg4-identity-track">
          <span className="from">A2</span>
          <div className="bar"><div style={{ width: userStage === 'mature' ? '68%' : '18%' }} /></div>
          <span className="pct">{userStage === 'mature' ? '68%' : '18%'}</span>
          <span className="to">B1</span>
        </div>
      </div>

      <div className="pg3-streak">
        <div className="pg3-streak-top">
          <div className="pg3-streak-num">{userStage === 'mature' ? 12 : 7}</div>
          <div className="pg3-streak-meta">
            <div className="pg3-streak-meta-l">Day streak</div>
            <div className="pg3-streak-meta-v">
              {userStage === 'mature' ? 'Longest yet' : 'First week kept'}
            </div>
            <div style={{
              fontSize: 11, color: 'var(--text-soft)',
              marginTop: 4, letterSpacing: '0.02em',
            }}>1 rest day available</div>
          </div>
        </div>
        <div className="pg3-streak-week">
          {days.map((d, idx) => (
            <div key={idx} className={`pg-day ${d.state === 'on' ? 'on' : ''} ${d.state === 'today' ? 'today' : ''}`}>
              <div className="pg-day-l">{d.l}</div>
              <div className="pg-day-mark">
                {d.state === 'on' && <CheckIcon size={9} />}
                {d.state === 'today' && (
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Patterns rail — only when we have enough data */}
      {insights.length > 0 && (
        <>
          <div className="insight-cite-rail">
            <span>Based on your reading · last 14 days</span>
          </div>

          <div className="pg4-patterns">
            {insights.slice(0, 4).map((ins, idx) => (
              <div key={idx} className={`pg4-pattern ${ins.wide ? 'wide' : ''} ${ins.emerging ? 'emerging' : ''}`}>
                <div className="pg4-pattern-l">{ins.l}</div>
                <div className="pg4-pattern-h">{ins.h}</div>
                <p className="pg4-pattern-p" style={{ marginBottom: ins.bars ? undefined : 0 }}>{ins.p}</p>
                {ins.bars && (
                  <div className="pg4-pattern-bars">
                    {ins.bars.map((h, i) => (
                      <div key={i} className={`b ${h > 80 ? 'peak' : h > 25 ? 'on' : ''}`}
                        style={{ height: `${Math.max(6, h)}%` }} />
                    ))}
                  </div>
                )}
                <div className="insight-source">
                  <span>{ins.source}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="pg3-passages">
        <div className="pg3-passage">
          <div className="pg3-passage-n">01</div>
          <div>
            <div className="pg3-passage-l">Articles finished</div>
            <div className="pg3-passage-h">
              <em>{userStage === 'mature' ? 3 : 2}</em> this week ·
              {userStage === 'mature' ? ' 9 total' : ' 2 total'}
            </div>
            <div className="pg3-passage-p">
              You&apos;re drawn to <strong>Culture</strong>.
              {userStage === 'mature' && <> A B1 article — your first level-up — is in your library, waiting.</>}
            </div>
          </div>
        </div>
        <div className="pg3-passage">
          <div className="pg3-passage-n">02</div>
          <div>
            <div className="pg3-passage-l">Vocabulary growth</div>
            <div className="pg3-passage-h">
              <em>{userStage === 'mature' ? 82 : 12}</em> saved ·
              {userStage === 'mature' ? ' 18 mastered' : ' 0 mastered'}
            </div>
            <div className="pg3-passage-p">
              {userStage === 'mature'
                ? <>You favour <strong>abstract nouns</strong> over verbs — <em>mahalle, mırıltı, sabırlı</em>. Worth pairing one verb-heavy article a week.</>
                : <>Mastery requires seven successful reviews. Your first words become due tomorrow morning.</>}
            </div>
          </div>
        </div>
      </div>

      <div className="pg3-insight">
        <div className="pg3-insight-l">A small observation</div>
        <p className="pg3-insight-p">
          {userStage === 'mature'
            ? 'You read most on Thursdays, and least on weekends. If we moved your 8:00 reminder to 7:30 — to catch the bus rather than miss it — we suspect Mondays would improve too.'
            : 'Reminders work best at the time you actually have. We can adjust yours once we\'ve seen another week.'}
        </p>
        <div className="pg3-insight-actions">
          <button className="pg3-insight-cta">
            {userStage === 'mature' ? 'Adjust reminder' : 'Open settings'}
          </button>
          <button className="pg3-insight-cta ghost">Not now</button>
        </div>
      </div>

      <div className="pg3-mile-strip">
        <div className="pg3-letter-dateline" style={{ marginBottom: 8 }}>
          Milestones · {userStage === 'mature' ? '2 earned' : '1 earned'}
        </div>
        {[
          { n: '7',   t: 'First week of reading',  s: 'May 10', pending: false },
          { n: '10',  t: 'Ten words mastered',     s: userStage === 'mature' ? 'May 12' : '10 to go', pending: userStage !== 'mature' },
          { n: '30',  t: 'A month of reading',     s: userStage === 'mature' ? '18 days' : '23 days', pending: true },
          { n: '50',  t: 'Fifty words mastered',   s: '32 to go', pending: true },
        ].map((m, idx) => (
          <div key={idx} className={`pg3-mile-row ${m.pending ? 'pending' : ''}`}>
            <div className="badge">{m.n}</div>
            <div className="t">{m.t}</div>
            <div className="s">{m.s}</div>
          </div>
        ))}
      </div>

      <div style={{ height: 36 }} />
    </div>
  );
}

// ────────── PROFILE v4C ──────────
// Stage-aware archetype banner. Reading DNA hidden until day 7+.
function CoreProfile({ go, openTab, guest, setGuest, userStage = 'mature' }) {
  return (
    <div style={{ height: '100%', overflow: 'auto', paddingBottom: 96 }}>
      <CoreAppBar title="Profile" />

      {/* Archetype banner — stage-aware */}
      <div className={`pf4b-banner stage-${userStage}`} style={{ position: 'relative' }}>
        <div className="pf4b-banner-id">
          <div className="pf4b-banner-avatar">{guest ? '·' : 'M'}</div>
          <div>
            <div className="name">{guest ? 'Reading as guest' : 'Mira Aydın'}</div>
            <div className="handle">
              {guest ? 'On this device' : '@mira · reader since April'}
            </div>
          </div>
        </div>

        {userStage === 'mature' ? (
          <>
            <div className="pf4b-banner-l">Your reading archetype</div>
            <h2 className="pf4b-banner-h">The Quiet Builder.</h2>
            <p className="pf4b-banner-p">
              You return every morning, mostly to Culture and Society, and you finish what you start.
            </p>
          </>
        ) : userStage === 'day7' ? (
          <>
            <div className="archetype-lock">
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2.5" y="5" width="7" height="5" rx="1" />
                <path d="M4 5V3.5a2 2 0 0 1 4 0V5" />
              </svg>
              <span>Earning</span>
            </div>
            <div className="pf4b-banner-l">Pattern emerging</div>
            <h2 className="pf4b-banner-h">A morning reader, mostly Culture.</h2>
            <p className="pf4b-banner-p">
              Seven days in. Your archetype gets a name after fourteen days of consistent reading.
            </p>
          </>
        ) : userStage === 'day3' ? (
          <>
            <div className="pf4b-banner-l">Three days in</div>
            <h2 className="pf4b-banner-h">A shape is starting to show.</h2>
            <p className="pf4b-banner-p">
              Three mornings, three articles. Quietly, a habit is forming. By Sunday we&apos;ll know more.
            </p>
          </>
        ) : (
          <>
            <div className="pf4b-banner-l">Day one</div>
            <h2 className="pf4b-banner-h">Welcome to Lexora Daily.</h2>
            <p className="pf4b-banner-p">
              Your reading habit begins today. We&apos;ll start to notice your rhythm after a few mornings.
            </p>
          </>
        )}

        <div className="pf4b-banner-stats">
          <div>
            <div className="n">{userStage === 'mature' ? 12 : userStage === 'day7' ? 7 : userStage === 'day3' ? 3 : 1}</div>
            <div className="l">Day streak</div>
          </div>
          <div>
            <div className="n">{userStage === 'mature' ? 9 : userStage === 'day7' ? 5 : userStage === 'day3' ? 2 : 0}</div>
            <div className="l">Articles</div>
          </div>
          <div>
            <div className="n">{userStage === 'mature' ? 82 : userStage === 'day7' ? 24 : userStage === 'day3' ? 6 : 0}</div>
            <div className="l">Words saved</div>
          </div>
        </div>
      </div>

      {/* Guest CTA */}
      {guest && (
        <div className="pf3-guest-cta" onClick={() => go('convert-threeDays')}
          style={{ cursor: 'pointer' }}>
          <div className="pf3-guest-t">
            <em>Keep this.</em> All of it.
          </div>
          <div className="pf3-guest-s">
            Your streak, vocabulary, and reading history — synced across every device. Your reading stays private.
          </div>
          <div className="pf3-guest-actions">
            <button className="pf3-guest-btn"
              onClick={(e) => { e.stopPropagation(); go('convert-threeDays'); }}>
              Create account · 30 sec
            </button>
            <button className="pf3-guest-btn ghost"
              onClick={(e) => e.stopPropagation()}>
              Sign in
            </button>
          </div>
        </div>
      )}

      {/* Reading DNA — only when we have enough data (day7+) */}
      {(userStage === 'mature' || userStage === 'day7') && (
        <div className="pf4b-dna">
          <div className="pf4b-dna-head">
            <div className="pf4b-dna-l">Reading DNA</div>
            <div className="pf4b-dna-meta">
              Based on {userStage === 'mature' ? '14 days' : '7 days'}
            </div>
          </div>
          <div className="pf4b-dna-card">

            <div className="pf4b-dna-row">
              <div className="k">Topics</div>
              <div className="v">
                <div className="v-h">
                  {userStage === 'mature'
                    ? <>Mostly <em>Culture &amp; Society</em>.</>
                    : <>Mostly <em>Culture</em>, so far.</>}
                </div>
                <div className="pf4b-dna-topics">
                  {(userStage === 'mature' ? [
                    { l: 'Culture',    p: 0.62, c: 5 },
                    { l: 'Society',    p: 0.32, c: 2 },
                    { l: 'Technology', p: 0.18, c: 1 },
                    { l: 'Travel',     p: 0.12, c: 1 },
                  ] : [
                    { l: 'Culture', p: 0.80, c: 4 },
                    { l: 'Society', p: 0.20, c: 1 },
                  ]).map((t, i) => (
                    <div key={i} className="pf4b-dna-topic">
                      <div className="pf4b-dna-topic-l">{t.l}</div>
                      <div className="pf4b-dna-topic-bar">
                        <div style={{ width: `${t.p * 100}%` }} />
                      </div>
                      <div className="pf4b-dna-topic-c">{t.c}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pf4b-dna-row">
              <div className="k">Time</div>
              <div className="v">
                <div className="v-h">
                  Mostly <em>between 8 and 9 in the morning</em>.
                </div>
                <div className="v-s">
                  76% of your reading lands between 7:30 and 9:00 AM.
                </div>
              </div>
            </div>

            <div className="pf4b-dna-row">
              <div className="k">Pace</div>
              <div className="v">
                <div className="v-h">
                  Steady — <em>{userStage === 'mature' ? '159 wpm, up 11%' : '142 wpm'}</em>.
                </div>
                <div className="v-s">Comfortable for your level.</div>
              </div>
            </div>

            {userStage === 'mature' && (
              <div className="pf4b-dna-row">
                <div className="k">Vocabulary</div>
                <div className="v">
                  <div className="v-h">You save more <em>abstract nouns</em> than verbs.</div>
                  <div className="v-s">
                    <em style={{ fontStyle: 'italic', color: 'var(--text-mute)' }}>mahalle, mırıltı, sabırlı</em> —
                    less <em style={{ fontStyle: 'italic', color: 'var(--text-mute)' }}>toplanmak, dinlemek</em>.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Language journey */}
      <div className="pf4-journey">
        <div className="pf4-journey-head">
          <div className="pf4-journey-l">Language journey</div>
          <div className="pf4-journey-link">Edit</div>
        </div>
        <div className="pf4-journey-card">
          <div className="pf4-journey-pair">
            <div className="pf4-journey-flag">Tr</div>
            <div style={{ flex: 1 }}>
              <div className="pf4-journey-from-t">Türkçe · native</div>
              <div className="pf4-journey-from-s">Speaking and reading fluently</div>
            </div>
          </div>
          <div className="pf4-journey-pair" style={{ marginBottom: 0 }}>
            <div className="pf4-journey-flag">En</div>
            <div style={{ flex: 1 }}>
              <div className="pf4-journey-to-t">English · learning</div>
              <div className="pf4-journey-to-s">A2 · Elementary</div>
            </div>
          </div>
          <div className="pf4-journey-progress">
            <div className="pf4-journey-progress-l">A2</div>
            <div className="pf4-journey-progress-bar">
              <div style={{ width: userStage === 'mature' ? '68%' : userStage === 'day7' ? '24%' : '8%' }} />
            </div>
            <div className="pf4-journey-progress-pct">
              {userStage === 'mature' ? '68%' : userStage === 'day7' ? '24%' : '8%'}
            </div>
            <div className="pf4-journey-progress-r">B1</div>
          </div>
          <p className="pf4-journey-note">
            {userStage === 'mature'
              ? <>At this pace, <em>B1 practice</em> can become part of your week. One B1 article weekly will help.</>
              : <>You chose <em>daily reading habit</em> in onboarding — we&apos;ll keep your articles around A2 with one B1 nudge weekly.</>}
          </p>
        </div>
      </div>

      {/* Literary milestones */}
      <div className="pf4b-lit">
        <div className="pf4b-lit-head">
          Literary milestones · {userStage === 'mature' ? '2 earned' : userStage === 'day7' ? '1 earned' : '0 earned'}
        </div>
        <div className="pf4b-lit-list">
          {[
            { b: '01', t: <>First week, <em>kept</em>.</>,                    s: userStage === 'day1' || userStage === 'day3' ? `${userStage === 'day1' ? 6 : 4} days` : 'May 10',  earned: userStage === 'mature' || userStage === 'day7' },
            { b: '02', t: <>Ten words, <em>understood twice</em>.</>,         s: userStage === 'mature' ? 'May 12' : '10 to go',      earned: userStage === 'mature' },
            { b: '03', t: <>First <em>B1</em> article, finished.</>,          s: 'Soon',     earned: false },
            { b: '04', t: <>A month of <em>mornings</em>.</>,                  s: '18 days',  earned: false },
            { b: '05', t: <>Fifty words, <em>now familiar</em>.</>,            s: '32 left',  earned: false },
            { b: '06', t: <>A hundred days <em>of reading</em>.</>,           s: 'In time',  earned: false },
          ].map((m, idx) => (
            <div key={idx} className={`pf4b-lit-row ${m.earned ? '' : 'pending'}`}>
              <div className="badge">{m.b}</div>
              <div className="t">{m.t}</div>
              <div className="s">{m.s}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Preferences — kept */}
      <div className="pf3-section">
        <div className="pf3-section-head">Preferences</div>
        <div className="pf3-list">
          <div className="pf3-row">
            <div className="pf3-row-l">Daily goal &amp; reminder</div>
            <div className="pf3-row-v">10 min · 8:00 AM</div>
            <Chevron dir="right" />
          </div>
          <div className="pf3-row">
            <div className="pf3-row-l">Reading typography</div>
            <div className="pf3-row-v">Comfortable · Serif</div>
            <Chevron dir="right" />
          </div>
          <div className="pf3-row">
            <div className="pf3-row-l">Voice &amp; audio</div>
            <div className="pf3-row-v">Maya · UK</div>
            <Chevron dir="right" />
          </div>
        </div>
      </div>

      <div className="pf3-section">
        <div className="pf3-section-head">Continuity</div>
        <div className="pf3-list">
          {!guest && (
            <div className="pf3-row">
              <div className="pf3-row-l">Devices synced</div>
              <div className="pf3-row-v">iPhone · iPad · 2 min ago</div>
              <Chevron dir="right" />
            </div>
          )}
          <div className="pf3-row">
            <div className="pf3-row-l">Notifications</div>
            <div className="pf3-row-v">1 per day</div>
            <Chevron dir="right" />
          </div>
          <div className="pf3-row">
            <div className="pf3-row-l">Subscription</div>
            <div className="pf3-row-v">Free · No ads in reader</div>
            <Chevron dir="right" />
          </div>
          <div className="pf3-row">
            <div className="pf3-row-l">Privacy &amp; data</div>
            <div className="pf3-row-v">Reading stays private</div>
            <Chevron dir="right" />
          </div>
        </div>
      </div>

      <div className="pf3-section">
        <div className="pf3-list">
          <div className="pf3-row">
            <div className="pf3-row-l">Help &amp; support</div>
            <Chevron dir="right" />
          </div>
          <div className="pf3-row">
            <div className="pf3-row-l" style={{ color: 'var(--text-mute)' }}>Send feedback</div>
            <Chevron dir="right" />
          </div>
          <div className="pf3-row">
            <div className="pf3-row-l" style={{ color: 'var(--text-mute)' }}>About Lexora</div>
            <div className="pf3-row-v mono">v1.0.4</div>
          </div>
        </div>
      </div>

      <div style={{
        textAlign: 'center', padding: '12px 24px 0',
        fontStyle: 'italic',
        fontFamily: '"Source Serif 4", Georgia, serif',
        fontSize: 13.5, color: 'var(--text-soft)',
        letterSpacing: '-0.005em',
      }}>
        “Read your way to fluency.”
      </div>
    </div>
  );
}

// ────────── CONVERSION SURFACES v4C ──────────
//
// Five distinct surfaces sized to the interruption level the trigger
// deserves:
//   • inline    — small chip in Home flow            (firstWord)
//   • banner    — top-of-Home single-line strip      (streakRisk)
//   • sheet     — light bottom sheet (40% height)    (threeDays)
//   • interstitial — full-screen explainer takeover  (device)
//   • hard      — full takeover w/ Kept-vs-Lost      (libraryCap)
//
// Each surface is its own component; CoreConvertModal dispatches.

function ConvInlineChip({ onDismiss, onCta }) {
  return (
    <div className="conv-inline" onClick={onCta}>
      <div className="conv-inline-pip">+</div>
      <div className="conv-inline-t">
        Keep <em>"murmur"</em> across devices? <strong>Sign in</strong> in 30 sec.
      </div>
      <span className="conv-inline-cta">Sign in</span>
      <button className="conv-inline-dismiss"
        onClick={(e) => { e.stopPropagation(); onDismiss(); }}
        aria-label="Dismiss">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M2 2l6 6 M8 2l-6 6"/>
        </svg>
      </button>
    </div>
  );
}

function ConvBanner({ onDismiss, onCta }) {
  return (
    <div className="conv-banner" onClick={onCta}>
      <div className="conv-banner-glyph">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M6 2v4 M6 9h.01" />
          <circle cx="6" cy="6" r="5" />
        </svg>
      </div>
      <div className="conv-banner-body">
        <div className="conv-banner-l">Streak at risk · until midnight</div>
        <div className="conv-banner-t">
          <em>Twelve mornings</em> hang on a phone you haven&apos;t backed up.
        </div>
      </div>
      <span className="conv-banner-cta">Protect</span>
      <button className="conv-banner-dismiss"
        onClick={(e) => { e.stopPropagation(); onDismiss(); }}
        aria-label="Dismiss">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M2 2l6 6 M8 2l-6 6"/>
        </svg>
      </button>
    </div>
  );
}

function ConvLightSheet({ go }) {
  return (
    <>
      <div className="sheet-backdrop" onClick={() => go('home')} />
      <div className="conv-sheet">
        <div className="conv-sheet-grab" />
        <div className="conv-sheet-eyebrow">Three mornings in a row</div>
        <h2 className="conv-sheet-h">
          Save your <em>rhythm</em>.
        </h2>
        <p className="conv-sheet-p">
          A habit is forming. An account makes sure tomorrow morning still has it — across your iPhone, iPad, and the web.
        </p>
        <div className="conv-sheet-actions">
          <button className="conv-sheet-cta" onClick={() => go('home')}>
            Continue with Apple
          </button>
          <button className="conv-sheet-cta ghost" onClick={() => go('home')}>
            Not yet
          </button>
        </div>
        <div className="conv-sheet-fine">
          No email required if you sign in with Apple or Google.
        </div>
      </div>
    </>
  );
}

function ConvInterstitial({ go }) {
  return (
    <div className="conv-interstitial">
      <button className="conv-interstitial-close" onClick={() => go('home')}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
          stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M3 3l8 8 M11 3l-8 8"/>
        </svg>
      </button>

      <div className="conv-interstitial-eyebrow">Continuity</div>
      <h1 className="conv-interstitial-h">
        Read on the <em>iPad on the train</em>. Pick up at the same paragraph.
      </h1>
      <p className="conv-interstitial-p">
        Right now your reading lives on this phone. Sign in once and Lexora keeps your streak,
        vocabulary, and reading position synced across every device you use — usually within
        seconds.
      </p>

      <div className="conv-interstitial-devices">
        <div className="conv-interstitial-device">
          <div className="frame phone"><div className="pulse" /></div>
          <div className="lbl">iPhone</div>
        </div>
        <div className="arrow" style={{ alignSelf: 'center', color: 'var(--tint)', fontFamily: '"JetBrains Mono", monospace' }}>→</div>
        <div className="conv-interstitial-device">
          <div className="frame tablet"><div className="pulse" /></div>
          <div className="lbl">iPad</div>
        </div>
        <div className="arrow" style={{ alignSelf: 'center', color: 'var(--tint)', fontFamily: '"JetBrains Mono", monospace' }}>→</div>
        <div className="conv-interstitial-device">
          <div className="frame web"><div className="pulse" /></div>
          <div className="lbl">Web</div>
        </div>
      </div>

      <p className="conv-interstitial-trust">
        <em>Reading stays private.</em> Lexora syncs progress, not identity — and never shares
        what you&apos;ve read.
      </p>

      <div className="conv-interstitial-actions">
        <button className="conv4-btn dark">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
            <path d="M12.6 9.4c0-2 1.6-3 1.7-3-.9-1.4-2.4-1.5-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 5.9 1 7.9.7 1 1.5 2 2.5 2 1 0 1.4-.7 2.6-.7s1.6.7 2.6.7c1.1 0 1.8-1 2.5-1.9.8-1.1 1.1-2.1 1.1-2.2-.1 0-2.2-.8-2.3-3.2zM10.6 3.6C11.2 3 11.6 2 11.5 1c-.9 0-2 .6-2.6 1.3-.6.6-1 1.6-.9 2.5 1 .1 2-.5 2.6-1.2z"/>
          </svg>
          Continue with Apple
        </button>
        <button className="conv4-btn">
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path fill="#EA4335" d="M9 3.5c1.3 0 2.5.5 3.4 1.3l2.5-2.5C13.3.8 11.3 0 9 0 5.5 0 2.5 2 1 5l3 2.3C4.7 5.1 6.7 3.5 9 3.5z"/>
            <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.7H9V11h4.8c-.2 1.2-.9 2.2-1.9 2.8l2.9 2.3c1.7-1.6 2.8-3.9 2.8-6.9z"/>
            <path fill="#FBBC05" d="M4 10.7c-.2-.6-.3-1.1-.3-1.7s.1-1.2.3-1.7L1 5C.4 6.2 0 7.6 0 9c0 1.4.3 2.8 1 4l3-2.3z"/>
            <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.3c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8L1 13c1.5 3 4.5 5 8 5z"/>
          </svg>
          Continue with Google
        </button>
        <button onClick={() => go('home')}
          style={{
            margin: '8px auto 0', padding: 8, background: 'transparent',
            border: 'none', color: 'var(--text-mute)',
            font: '500 12.5px Inter, system-ui',
            cursor: 'pointer', letterSpacing: '0.02em',
          }}>
          Continue as guest
        </button>
      </div>
    </div>
  );
}

// Hard modal — Kept-vs-Lost takeover. Reused from v4B with new copy.
function ConvHardModal({ go, trigger = 'library' }) {
  const copy = trigger === 'library' ? {
    eyebrow: 'Library cap',
    h: <>You&apos;re at <em>forty-five</em> of fifty saved words.</>,
    p: <>Guest mode caps saves at fifty — a soft wall to keep things simple. Signing in
        removes it, and protects every word you&apos;ve already saved.</>,
  } : {
    eyebrow: 'Save your habit',
    h: <>Keep <em>twelve mornings</em>, twenty-three words, nine articles.</>,
    p: <>An account holds all of it — across every device, in seconds.</>,
  };
  return (
    <>
      <div className="sheet-backdrop" onClick={() => go('home')} />
      <div className="conv4-card">
        <div className="conv4-grab" />
        <div className="conv4-hero">
          <div className="conv4-eyebrow">{copy.eyebrow}</div>
          <h2 className="conv4-h">{copy.h}</h2>
          <p className="conv4-p">{copy.p}</p>
        </div>

        <div className="conv4-compare">
          <div className="conv4-side kept">
            <div className="conv4-side-l"><span className="pip" />With account</div>
            <ul>
              <li><span className="n">∞</span><span>saved words</span></li>
              <li><span className="n">12</span><span>day streak, synced</span></li>
              <li><span className="n">9</span><span>articles in history</span></li>
              <li><span className="n">∞</span><span>across every device</span></li>
            </ul>
          </div>
          <div className="conv4-side lost">
            <div className="conv4-side-l"><span className="pip" />As guest</div>
            <ul>
              <li><span className="n">50</span><span>word cap</span></li>
              <li><span className="n">0</span><span>on the next device</span></li>
              <li><span className="n">7d</span><span>history limit</span></li>
              <li><span className="n">0</span><span>if this phone breaks</span></li>
            </ul>
          </div>
        </div>

        <div className="conv4-actions">
          <button className="conv4-btn dark">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
              <path d="M12.6 9.4c0-2 1.6-3 1.7-3-.9-1.4-2.4-1.5-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 5.9 1 7.9.7 1 1.5 2 2.5 2 1 0 1.4-.7 2.6-.7s1.6.7 2.6.7c1.1 0 1.8-1 2.5-1.9.8-1.1 1.1-2.1 1.1-2.2-.1 0-2.2-.8-2.3-3.2zM10.6 3.6C11.2 3 11.6 2 11.5 1c-.9 0-2 .6-2.6 1.3-.6.6-1 1.6-.9 2.5 1 .1 2-.5 2.6-1.2z"/>
            </svg>
            Continue with Apple
          </button>
          <button className="conv4-btn">
            Sign up with email
          </button>
        </div>

        <div className="conv4-guest">
          <button onClick={() => go('home')}>Continue as guest →</button>
        </div>
      </div>
    </>
  );
}

function ConvSoftCap({ go, savedCount = 47 }) {
  return (
    <>
      <div className="sheet-backdrop" onClick={() => go('home')} />
      <div className="softcap">
        <div className="softcap-grab" />
        <div className="softcap-glyph-row">
          <div className="softcap-glyph">
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 4.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/>
              <path d="M5 7l1.5 1.5L9 6"/>
            </svg>
          </div>
          <div className="softcap-eyebrow">Sync · {savedCount} of ∞</div>
        </div>

        <h2 className="softcap-h">
          You&apos;ve saved <em>{savedCount} words</em>. Keep going.
        </h2>
        <p className="softcap-p">
          Saving stays free — every word is kept locally. An account adds sync, so your
          words travel between this phone, your iPad, and the web.
        </p>

        <div className="softcap-storage">
          <div className="softcap-storage-row">
            <span className="pip on" />
            <span className="lbl">On this device</span>
            <span className="v">{savedCount} words · safe</span>
          </div>
          <div className="softcap-storage-row">
            <span className="pip off" />
            <span className="lbl">On your other devices</span>
            <span className="v">0 · not yet synced</span>
          </div>
          <div className="softcap-storage-row">
            <span className="pip off" />
            <span className="lbl">If this phone changes</span>
            <span className="v">Lost</span>
          </div>
        </div>

        <div className="softcap-actions">
          <button className="conv4-btn dark">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
              <path d="M12.6 9.4c0-2 1.6-3 1.7-3-.9-1.4-2.4-1.5-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 5.9 1 7.9.7 1 1.5 2 2.5 2 1 0 1.4-.7 2.6-.7s1.6.7 2.6.7c1.1 0 1.8-1 2.5-1.9.8-1.1 1.1-2.1 1.1-2.2-.1 0-2.2-.8-2.3-3.2zM10.6 3.6C11.2 3 11.6 2 11.5 1c-.9 0-2 .6-2.6 1.3-.6.6-1 1.6-.9 2.5 1 .1 2-.5 2.6-1.2z"/>
            </svg>
            Continue with Apple
          </button>
          <button className="conv4-btn" onClick={() => go('home')}>
            Keep saving on this device
          </button>
        </div>
      </div>
    </>
  );
}

// Dispatch by trigger
function CoreConvertModal({ go, openTab, trigger = 'threeDays' }) {
  if (trigger === 'firstWord')  return <ConvInlineChip onDismiss={() => go('home')} onCta={() => go('home')} />;
  if (trigger === 'streakRisk') return <ConvBanner onDismiss={() => go('home')} onCta={() => go('home')} />;
  if (trigger === 'threeDays')  return <ConvLightSheet go={go} />;
  if (trigger === 'device')     return <ConvInterstitial go={go} />;
  if (trigger === 'library' || trigger === 'wordSyncRisk') return <ConvSoftCap go={go} />;
  return <ConvHardModal go={go} trigger={trigger} />;
}

Object.assign(window, { CoreProgress, CoreProfile, CoreConvertModal,
  ConvInlineChip, ConvBanner, ConvLightSheet, ConvInterstitial, ConvHardModal,
  ConvSoftCap, makeInsights });
