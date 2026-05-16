// Lexora Daily — primitives shared across screens.
// Each screen receives { state, set, go } from App.
// Screens are pure visual functions; navigation is the App's job.

const LexMark = ({ size = 28, monogram = false }) => (
  monogram ? (
    <div style={{
      width: size + 14, height: size + 14, borderRadius: (size + 14) / 4,
      background: 'var(--tint)', color: 'var(--on-tint)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: '"Source Serif 4", Georgia, serif',
      fontStyle: 'italic', fontWeight: 500,
      fontSize: size, lineHeight: 1,
      letterSpacing: '-0.04em',
      boxShadow: '0 6px 20px rgba(91,33,182,0.25)',
    }}>
      L
      <span style={{
        display: 'inline-block', width: size * 0.16, height: size * 0.16,
        borderRadius: '50%', background: 'var(--accent)',
        marginLeft: 1, transform: `translateY(${-size * 0.30}px)`,
      }} />
    </div>
  ) : (
    <div className="mark" style={{ fontSize: size }}>
      <span style={{ fontStyle: 'italic' }}>Lexora</span>
      <span className="mark-dot" />
    </div>
  )
);

const Chevron = ({ dir = 'left', size = 16 }) => {
  const d = dir === 'left' ? 'M11 3L5 9l6 6' :
            dir === 'right' ? 'M5 3l6 6-6 6' :
            dir === 'down' ? 'M3 5l6 6 6-6' :
            'M3 9l6-6 6 6';
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
};

const CheckIcon = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 6.5l2.5 2.5L9.5 3" />
  </svg>
);

const TopBar = ({ onBack, step, total }) => (
  <div className="topbar">
    {onBack ? (
      <button className="iconbtn" onClick={onBack} aria-label="Back">
        <Chevron dir="left" />
      </button>
    ) : <div style={{ width: 36 }} />}
    {step != null && (
      <div className="progress" style={{ flex: 1, justifyContent: 'center' }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} className={`progress-dot ${i < step - 1 ? 'done' : i === step - 1 ? 'active' : ''}`} />
        ))}
      </div>
    )}
    <div style={{ width: 36 }} />
  </div>
);

const Option = ({ selected, onClick, badge, title, subtitle, right, tabular }) => (
  <button className="opt" aria-selected={selected} onClick={onClick}>
    {badge && <div className="opt-flag">{badge}</div>}
    <div className="opt-body">
      <div className="opt-title">{title}</div>
      {subtitle && <div className="opt-sub">{subtitle}</div>}
    </div>
    {right ? right : (
      <div className="opt-check">
        {selected && <CheckIcon />}
      </div>
    )}
  </button>
);

// language labels & native names used by selection screens
const LANGS = {
  tr: { native: 'Türkçe',  english: 'Turkish',  letter: 'Tr' },
  en: { native: 'English', english: 'English',  letter: 'En' },
  es: { native: 'Español', english: 'Spanish',  letter: 'Es' },
};

Object.assign(window, { LexMark, Chevron, CheckIcon, TopBar, Option, LANGS });
