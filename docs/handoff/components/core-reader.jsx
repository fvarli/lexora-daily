// Lexora Daily — Phase 3 · Reader, Word sheet (v3), Completion.

function CoreReader({ go, set, state, dark, openWord, openTx }) {
  const [progress, setProgress] = React.useState(0.12);
  const [playing, setPlaying] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [tapped, setTapped] = React.useState(
    openWord ? { id: openWord, ...SAMPLE_WORDS[openWord] } : null
  );
  const [txMode, setTxMode] = React.useState(!!openTx);
  const [txSentence, setTxSentence] = React.useState(openTx || null);
  const [moreOpen, setMoreOpen] = React.useState(false);

  const Word = ({ id }) => {
    const w = SAMPLE_WORDS[id];
    if (!w) return null;
    return (
      <span className={`tap-word ${tapped?.id === id ? 'active' : ''} ${w.status === 'mastered' ? 'saved' : ''}`}
        onClick={(e) => { e.stopPropagation(); setTapped({ id, ...w }); }}>
        {w.en}
      </span>
    );
  };

  const S = ({ id, children }) => (
    <span className={`sentence ${txSentence === id ? 'tx-active' : ''} ${txMode ? 'tx-on' : ''}`}
      onClick={() => txMode && setTxSentence(txSentence === id ? null : id)}>
      {children}
    </span>
  );

  const sentenceTx = {
    s1: 'Eski mahallenin pazarı her sabah tek bir çan sesiyle açılır.',
    s2: 'Satıcılar tezgâhlarını uzun, sessiz sıralar hâlinde düzenler.',
    s3: 'Saatlerce boş kalan sokaklar, sohbetin yumuşak mırıltısıyla dolmaya başlar.',
    s4: 'Onlarca yıl boyunca kasaba, gençlerini tutmakta zorlandı.',
    s5: 'Sonra yeni bir belediye başkanı alışılmadık bir şey önerdi:',
    s6: 'Bir yıl boyunca, sakinlerin sözünü tek tek mahalle mahalle dinlemekti planı.',
  };
  const SentenceTx = ({ id }) =>
    txMode && txSentence === id ? (
      <span className="tx-inline">
        <span className="tx-inline-l">Translation · Turkish</span>
        {sentenceTx[id]}
      </span>
    ) : null;

  return (
    <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="reader-chrome">
        <button className="icbtn" onClick={() => go('home')} aria-label="Back">
          <Chevron dir="left" />
        </button>
        <div className="center">
          <div className="ttl">The small city that learned to listen</div>
          <div className="sub">Issue 142 · ~5 min left</div>
        </div>
        <button className={`icbtn ${playing ? 'tinted' : ''}`} aria-label="Listen along"
          onClick={() => setPlaying(p => !p)}>
          {playing ? CoreIcons.pause : CoreIcons.play}
        </button>
      </div>
      <div className="reader-progress">
        <div style={{ width: `${progress * 100}%` }} />
      </div>

      <div className={`reader-body ${txMode ? 'tx-mode' : ''}`}
        onScroll={(e) => {
          const el = e.currentTarget;
          const p = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
          setProgress(Math.min(0.95, Math.max(0.12, p)));
        }}>
        <div className="article-eyebrow">Culture · 6 min · A2</div>
        <h1>The small city that learned to <em>listen</em></h1>
        <p className="byline">By Mira Aydın · May 14</p>

        <p>
          <S id="s1">
            <span className="first-letter">E</span>very morning, the <Word id="market" /> in the old quarter opens to the sound of a single bell.
          </S>{' '}
          <S id="s2">
            <Word id="vendors" /> arrange their stalls in long, quiet rows.
          </S>{' '}
          <S id="s3">
            The streets, which had been empty for hours, begin to fill with the soft <Word id="murmur" /> of conversation.
          </S>
          <SentenceTx id="s1" />
          <SentenceTx id="s2" />
          <SentenceTx id="s3" />
        </p>

        <p>
          <S id="s4">
            For decades, the town struggled to keep its young people.
          </S>{' '}
          <S id="s5">
            Then a new mayor proposed something unusual:
          </S>{' '}
          <S id="s6">
            to spend a year simply <Word id="listening" /> to residents, one <Word id="neighborhood" /> at a time.
          </S>
          <SentenceTx id="s4" />
          <SentenceTx id="s5" />
          <SentenceTx id="s6" />
        </p>

        <p style={{ color: 'var(--text-mute)' }}>
          No promises. No campaigns. Just questions, written carefully and patiently
          delivered. Within months, residents had stopped saying <em>they</em> when they
          spoke about their council.
        </p>

        <div style={{ paddingTop: 18, paddingBottom: 24, textAlign: 'center' }}>
          <button onClick={() => go('completion')}
            style={{
              fontFamily: 'Inter, system-ui',
              fontSize: 13, fontWeight: 600,
              color: 'var(--tint)', background: 'transparent',
              border: '1px solid var(--tint-line)', borderRadius: 100,
              padding: '8px 16px', cursor: 'pointer',
              letterSpacing: '-0.005em',
            }}>
            Mark as finished →
          </button>
        </div>
      </div>

      {/* Trimmed toolbar — 3 actions */}
      <div className="reader-tools reader-tools-trim">
        <button className={`rtool ${txMode ? 'on' : ''}`}
          onClick={() => { setTxMode(v => !v); setTxSentence(null); }}>
          {CoreIcons.translate}
          <span className="rtool-l">Translate</span>
        </button>
        <button className={`rtool ${saved ? 'on' : ''}`}
          onClick={() => setSaved(s => !s)}>
          {saved ? CoreIcons.bookmarkFilled : CoreIcons.bookmark}
          <span className="rtool-l">{saved ? 'Saved' : 'Save'}</span>
        </button>
        <button className={`rtool ${moreOpen ? 'on' : ''}`}
          onClick={() => setMoreOpen(v => !v)}>
          {CoreIcons.more}
          <span className="rtool-l">More</span>
        </button>
      </div>

      {moreOpen && (
        <div className="reader-more" onClick={() => setMoreOpen(false)}>
          <button>{CoreIcons.type}<span>Reading options</span></button>
          <button>{CoreIcons.speaker}<span>Voice & speed</span></button>
          <button>{CoreIcons.bookmark}<span>Save for offline</span></button>
          <button>{CoreIcons.translate}<span>Explain a phrase</span></button>
          <div className="reader-more-sep" />
          <button>{CoreIcons.close}<span>Report this article</span></button>
        </div>
      )}

      {tapped && (
        <>
          <div className="sheet-backdrop" onClick={() => setTapped(null)} />
          <WordSheet word={tapped} native={state.native || 'tr'}
            onClose={() => setTapped(null)} />
        </>
      )}
    </div>
  );
}

// ────────── WORD SHEET v3 ──────────
function WordSheet({ word, native, onClose }) {
  const [saved, setSaved] = React.useState(word.status !== 'new');
  const tr = native === 'tr' ? word.tr : word.es;

  const masteryStages = 7;
  const stageNow = word.status === 'mastered' ? 7
    : word.status === 'reviewing' ? 5
    : word.status === 'learning' ? 3
    : 0;
  const statusLabel =
    word.status === 'mastered' ? 'Mastered'
    : word.status === 'reviewing' ? 'Reviewing'
    : word.status === 'learning' ? 'Learning'
    : 'New word';
  const statusColor =
    word.status === 'mastered' ? 'var(--text-mute)'
    : word.status === 'reviewing' ? 'var(--tint)'
    : word.status === 'learning' ? 'var(--accent)'
    : 'var(--text-soft)';

  const exRendered = word.ex.split(new RegExp(`\\b(${word.en})\\b`, 'i')).map((part, i) =>
    part.toLowerCase() === word.en.toLowerCase()
      ? <strong key={i}>{part}</strong>
      : <React.Fragment key={i}>{part}</React.Fragment>
  );

  return (
    <div className="sheet ws-card">
      <div className="sheet-grab" />
      <div className="sheet-body">

        {/* Headline row — word + ipa/pos on the right */}
        <div className="ws-headline">
          <div className="ws-w">{word.en}</div>
          <div className="ws-headline-trail">
            <div className="ws-headline-pos">{word.pos}</div>
            <div className="ws-headline-ipa">{word.ipa}</div>
          </div>
        </div>

        {/* Primary speaker + status */}
        <div className="ws-row">
          <button className="ws-speaker-prime">
            {CoreIcons.speaker}
            <span>Hear pronunciation</span>
          </button>
          <div className="ws-status-inline" style={{ color: statusColor }}>
            <span className="pip" style={{ background: statusColor }} />
            {statusLabel}
          </div>
        </div>

        {/* Translation — prominent, no card chrome */}
        <div className="ws-tr">
          <div className="ws-tr-label">In {native === 'tr' ? 'Turkish' : 'Spanish'}</div>
          <div className="ws-tr-value">{tr}</div>
        </div>

        {/* Mastery — coin-track */}
        {word.status !== 'new' && (
          <div className="ws-mastery-v3">
            <div className="row">
              <div className="label">Mastery</div>
              <div className="stage"><strong>{stageNow}</strong>of {masteryStages}</div>
            </div>
            <div className="track">
              {Array.from({ length: masteryStages }).map((_, i) => (
                <span key={i} className={`stone ${i < stageNow - 1 ? 'done' : i === stageNow - 1 ? 'now' : ''}`} />
              ))}
            </div>
          </div>
        )}

        {/* Familiarity context */}
        <div className="ws-context-v3">
          <div className="row">
            <div className="k">Seen</div>
            <div className="v"><strong>3 times</strong> in 2 articles this week</div>
          </div>
          <div className="row">
            <div className="k">First met</div>
            <div className="v">2 days ago, in <em>An evening in the spice quarter</em></div>
          </div>
          <div className="row">
            <div className="k">Next due</div>
            <div className="v">{word.status === 'mastered' ? 'In 16 days' : 'Tomorrow morning'}</div>
          </div>
        </div>

        {/* Example pulled from article — quote style */}
        <div className="ws-example-v3">
          <div className="body">{exRendered}</div>
          <div className="cite">From “The small city that learned to listen”</div>
        </div>

        {/* Actions — full-width primary */}
        <div className="ws-actions">
          <button className={`ws-action primary ${saved ? 'saved' : ''}`}
            onClick={() => setSaved(s => !s)}>
            {saved ? CoreIcons.bookmarkFilled : CoreIcons.bookmark}
            {saved ? 'Saved to learning' : 'Save to vocabulary'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ────────── COMPLETION (unchanged from phase 2) ──────────
function CoreCompletion({ go, openTab }) {
  return (
    <div className="completion">
      <button className="icbtn" onClick={() => go('home')}
        style={{ position: 'absolute', top: 56, right: 18 }}>
        {CoreIcons.close}
      </button>

      <div className="completion-eyebrow">You finished today's edition</div>
      <h1>A steady week, <em>twelve</em> days strong.</h1>
      <div className="completion-body">
        Six minutes today. Three words saved. The streak holds. Quiet, useful work — see you tomorrow.
      </div>

      <div className="completion-stats">
        <div className="completion-stat">
          <div className="completion-stat-n">6:24</div>
          <div className="completion-stat-l">Read today</div>
        </div>
        <div className="completion-stat">
          <div className="completion-stat-n">3</div>
          <div className="completion-stat-l">Words saved</div>
        </div>
        <div className="completion-stat">
          <div className="completion-stat-n">12</div>
          <div className="completion-stat-l">Day streak</div>
        </div>
      </div>

      <div className="completion-savedwords-l">Saved from this article</div>
      <div className="completion-savedwords">
        <span className="word-chip">market <span className="word-chip-tr">pazar</span></span>
        <span className="word-chip">murmur <span className="word-chip-tr">mırıltı</span></span>
        <span className="word-chip">listening <span className="word-chip-tr">dinleyerek</span></span>
      </div>

      <button className="btn btn-primary" onClick={() => go('rsession')}
        style={{ width: '100%' }}>
        Review now · 5 cards
      </button>

      <div className="completion-tomorrow" onClick={() => go('home')}
        style={{ marginTop: 14 }}>
        <div className="completion-tomorrow-l">Tomorrow's edition · 5 min</div>
        <div className="completion-tomorrow-t">
          A baker, an alleyway, and a stubborn cat.
        </div>
      </div>

      <button className="btn btn-link" style={{ marginTop: 4 }}
        onClick={() => go('home')}>
        Back to today
      </button>
    </div>
  );
}

Object.assign(window, { CoreReader, WordSheet, CoreCompletion });
