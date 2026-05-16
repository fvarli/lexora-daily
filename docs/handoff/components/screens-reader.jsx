// Lexora Daily — Reader (the destination at the end of onboarding).
// Not part of the onboarding deliverable spec, but the flow needs a landing
// pad so "Start learning now" goes somewhere real and the prototype reads
// as a complete first run.

function ReaderScreen({ state, go, dark }) {
  const [tapped, setTapped] = React.useState(null);

  // Tappable word: opens a definition pill below the paragraph.
  const W = ({ id, en, tr, es, pos, ex }) => (
    <span
      onClick={() => setTapped(tapped === id ? null : { id, en, tr, es, pos, ex })}
      style={{
        cursor: 'pointer',
        background: tapped?.id === id ? 'var(--tint-soft)' : 'transparent',
        borderBottom: '1.5px dotted var(--tint)',
        padding: '0 2px',
        borderRadius: 4,
        color: tapped?.id === id ? 'var(--tint)' : 'inherit',
        transition: 'background 120ms',
      }}>{en}</span>
  );

  const native = state.native || 'en';
  const def = tapped && (native === 'tr' ? tapped.tr : (tapped.es || tapped.en));

  return (
    <div className="screen" style={{ padding: 0, position: 'relative' }}>
      {/* sticky-ish reader chrome */}
      <div style={{
        padding: '60px 20px 14px',
        display: 'flex', alignItems: 'center', gap: 10,
        borderBottom: '1px solid var(--line)',
        background: 'var(--bg)',
      }}>
        <button className="iconbtn" onClick={() => go('entry')}>
          <Chevron dir="left" />
        </button>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div className="eyebrow" style={{ fontSize: 10, color: 'var(--tint)' }}>
            Today's edition
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>
            Day 1 · 6 min read
          </div>
        </div>
        <button className="iconbtn" aria-label="Settings">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
            stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M3 5h12M3 9h12M3 13h12"/>
          </svg>
        </button>
      </div>

      {/* progress bar */}
      <div style={{ height: 2, background: 'var(--line)' }}>
        <div style={{ width: '12%', height: '100%', background: 'var(--tint)' }} />
      </div>

      {/* article body */}
      <div style={{
        padding: '24px 22px 120px', overflow: 'auto', flex: 1,
        fontFamily: '"Source Serif 4", Georgia, serif',
        fontSize: 19, lineHeight: 1.62,
        color: 'var(--text)',
        letterSpacing: '-0.005em',
      }}>
        <div className="eyebrow" style={{
          fontFamily: 'Inter, system-ui',
          fontSize: 11, color: 'var(--text-mute)', marginBottom: 10,
        }}>Culture · 6 min</div>
        <h1 style={{
          fontFamily: '"Source Serif 4", Georgia, serif',
          fontSize: 28, fontWeight: 400, lineHeight: 1.12,
          letterSpacing: '-0.025em', margin: '0 0 6px',
        }}>
          The small <em style={{ color: 'var(--tint)' }}>city</em> that learned to listen
        </h1>
        <p style={{
          fontFamily: 'Inter, system-ui',
          fontSize: 13, color: 'var(--text-mute)', margin: '0 0 22px',
          letterSpacing: 0,
        }}>By Mira Aydın · May 14</p>

        <p style={{ margin: '0 0 16px' }}>
          Every morning, the <W id="market" en="market" tr="pazar" es="mercado" pos="n." /> in the old quarter
          opens to the sound of a single bell. Vendors arrange their stalls in long, quiet rows. The streets, which
          had been empty for hours, begin to fill with the soft <W id="murmur" en="murmur" tr="mırıltı" es="murmullo" pos="n." /> of conversation.
        </p>
        <p style={{ margin: '0 0 16px' }}>
          For decades, the town struggled to keep its young people. Then a new mayor proposed something unusual:
          to spend a year simply <W id="listening" en="listening" tr="dinleyerek" es="escuchando" pos="v." /> to residents,
          one neighborhood at a time. No promises. No campaigns. Just questions.
        </p>
      </div>

      {/* word card */}
      {tapped && (
        <div style={{
          position: 'absolute', left: 14, right: 14, bottom: 100,
          background: 'var(--bg-elev)',
          border: '1px solid var(--line)',
          borderRadius: 18,
          padding: '14px 16px 16px',
          boxShadow: '0 12px 32px rgba(22,19,24,0.10)',
          fontFamily: 'Inter, system-ui',
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{
              fontFamily: '"Source Serif 4", Georgia, serif',
              fontSize: 22, fontStyle: 'italic',
              color: 'var(--text)',
            }}>{tapped.en}</span>
            <span className="caption">{tapped.pos}</span>
            <span style={{ flex: 1 }} />
            <button className="iconbtn" style={{ width: 28, height: 28 }}
              onClick={() => setTapped(null)}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M2 2l8 8M10 2l-8 8"/>
              </svg>
            </button>
          </div>
          <div style={{
            fontSize: 15, color: 'var(--text)', marginTop: 6,
            letterSpacing: '-0.005em',
          }}>{def}</div>
          <div style={{
            display: 'flex', gap: 8, marginTop: 12, paddingTop: 12,
            borderTop: '1px solid var(--line)',
          }}>
            <button className="btn btn-ghost" style={{ height: 36, fontSize: 13 }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M2 1.5h7L11 4v7H2z M2 7h9"/>
              </svg>
              Save
            </button>
            <button className="btn btn-ghost" style={{ height: 36, fontSize: 13 }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M2 6.5 a4.5 4.5 0 1 0 9 0 a4.5 4.5 0 1 0 -9 0 M6.5 4v3l2 1"/>
              </svg>
              Hear it
            </button>
          </div>
        </div>
      )}

      {/* footer bottom-nav */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '12px 20px 28px',
        background: 'var(--bg)',
        borderTop: '1px solid var(--line)',
        display: 'flex', justifyContent: 'space-around',
      }}>
        {['Home', 'Vocabulary', 'Progress', 'Profile'].map((t, i) => (
          <div key={t} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: i === 0 ? 'var(--tint)' : 'var(--text-soft)',
            fontSize: 10, fontWeight: 500, letterSpacing: '0.04em',
          }}>
            <div style={{
              width: 18, height: 18, borderRadius: 4,
              background: 'currentColor', opacity: i === 0 ? 1 : 0.35,
            }} />
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { ReaderScreen });
