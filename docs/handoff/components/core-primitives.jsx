// Lexora Daily — Core product · shared primitives + bottom nav.

const CoreIcons = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z" />
    </svg>
  ),
  homeFilled: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 11.2L12 4.2l9 7v9a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z" />
    </svg>
  ),
  book: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h6a3 3 0 0 1 3 3v12a3 3 0 0 0-3-3H4z M20 5h-6a3 3 0 0 0-3 3v12a3 3 0 0 1 3-3h6z" />
    </svg>
  ),
  bookFilled: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M11 8a3 3 0 0 0-3-3H4v12h7zM13 8a3 3 0 0 1 3-3h4v12h-7z" />
    </svg>
  ),
  shelf: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="3" width="3.5" height="18" rx="0.8"/>
      <rect x="9" y="6" width="3.5" height="15" rx="0.8"/>
      <rect x="14" y="3" width="3.5" height="18" rx="0.8"/>
      <path d="M19 11l2.5-.4 1.5 8-2.5.4z"/>
    </svg>
  ),
  shelfFilled: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <rect x="4" y="3" width="3.5" height="18" rx="0.8"/>
      <rect x="9" y="6" width="3.5" height="15" rx="0.8"/>
      <rect x="14" y="3" width="3.5" height="18" rx="0.8"/>
      <path d="M19.2 11l2.4-.4 1.4 7.8-2.4.4z"/>
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20V10 M10 20V4 M16 20V14 M22 20H2" />
    </svg>
  ),
  chartFilled: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <rect x="3" y="10" width="3" height="10" rx="1"/>
      <rect x="9" y="4" width="3" height="16" rx="1"/>
      <rect x="15" y="14" width="3" height="6" rx="1"/>
    </svg>
  ),
  person: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 21c1-4 5-6 8-6s7 2 8 6"/>
    </svg>
  ),
  personFilled: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 21c1-4 5-6 8-6s7 2 8 6z"/>
    </svg>
  ),
  search: (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <circle cx="8" cy="8" r="5"/><path d="M12 12l4 4"/>
    </svg>
  ),
  play: (
    <svg viewBox="0 0 18 18" fill="currentColor"><path d="M5 3.5l9 5.5-9 5.5z"/></svg>
  ),
  pause: (
    <svg viewBox="0 0 18 18" fill="currentColor"><rect x="5" y="4" width="3" height="10" rx="1"/><rect x="10" y="4" width="3" height="10" rx="1"/></svg>
  ),
  type: (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h6 M3 11h8"/><text x="11" y="13" fontFamily="Source Serif 4" fontSize="9" fill="currentColor" stroke="none">Aa</text>
    </svg>
  ),
  more: (
    <svg viewBox="0 0 18 18" fill="currentColor"><circle cx="4" cy="9" r="1.5"/><circle cx="9" cy="9" r="1.5"/><circle cx="14" cy="9" r="1.5"/></svg>
  ),
  bookmark: (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 2.5h10v13l-5-3.5-5 3.5z"/>
    </svg>
  ),
  bookmarkFilled: (
    <svg viewBox="0 0 18 18" fill="currentColor"><path d="M4 2.5h10v13l-5-3.5-5 3.5z"/></svg>
  ),
  translate: (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4h7 M5.5 3v1 M3 8s1 2 2.5 2 3-2 4-4 M8 4s.5 3 2 5 3.5 3 4.5 3"/>
      <path d="M10 15l3-7 3 7 M11.5 13h3"/>
    </svg>
  ),
  close: (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M3 3l8 8 M11 3l-8 8"/>
    </svg>
  ),
  speaker: (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7v4h2l3 3V4L5 7z M11 6c1 .5 1.6 1.6 1.6 3s-.6 2.5-1.6 3 M13 4c2 .8 3 2.7 3 5s-1 4.2-3 5"/>
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h10 M9 4l4 4-4 4"/>
    </svg>
  ),
};

function CoreTabBar({ tab, setTab }) {
  // Home / Library / Words / Profile. Progress is *not* a tab any more —
  // discovery earns the permanent spot, progress moves into Home's streak
  // strip and Profile's "Your reading" row.
  const tabs = [
    { k: 'home',    label: 'Home',    icon: CoreIcons.home,   active: CoreIcons.homeFilled },
    { k: 'library', label: 'Library', icon: CoreIcons.shelf,  active: CoreIcons.shelfFilled },
    { k: 'vocab',   label: 'Words',   icon: CoreIcons.book,   active: CoreIcons.bookFilled },
    { k: 'profile', label: 'Profile', icon: CoreIcons.person, active: CoreIcons.personFilled },
  ];
  return (
    <div className="tabbar">
      {tabs.map(t => (
        <button key={t.k} className={`tab ${tab === t.k ? 'active' : ''}`}
          onClick={() => setTab(t.k)}>
          {tab === t.k ? t.active : t.icon}
          {t.label}
        </button>
      ))}
    </div>
  );
}

function CoreAppBar({ left, title, right }) {
  return (
    <div className="appbar">
      <div>
        {left && <div className="appbar-l">{left}</div>}
        {title && <div className="appbar-title">{title}</div>}
      </div>
      {right && <div className="appbar-r">{right}</div>}
    </div>
  );
}

// Sample saved-words used across Reader, Completion, and Vocab — keeps the
// prototype's narrative consistent.
const SAMPLE_WORDS = {
  market:     { en: 'market',     ipa: '/ˈmɑːkɪt/',    pos: 'noun',  tr: 'pazar',         es: 'mercado',   ex: 'The market opened at sunrise.', status: 'learning' },
  murmur:     { en: 'murmur',     ipa: '/ˈmɜː.mə/',    pos: 'noun',  tr: 'mırıltı',       es: 'murmullo',  ex: 'A soft murmur filled the room.', status: 'learning' },
  listening:  { en: 'listening',  ipa: '/ˈlɪs.ən.ɪŋ/', pos: 'verb',  tr: 'dinleyerek',    es: 'escuchando',ex: 'They were listening quietly.',  status: 'reviewing' },
  vendors:    { en: 'vendors',    ipa: '/ˈvendəz/',    pos: 'noun',  tr: 'satıcılar',     es: 'vendedores',ex: 'The vendors arranged stalls.', status: 'new' },
  neighborhood: { en: 'neighbourhood', ipa: '/ˈneɪbəhʊd/', pos: 'noun', tr: 'mahalle',  es: 'barrio',     ex: 'A quiet neighbourhood in the south.', status: 'mastered' },
};

Object.assign(window, { CoreIcons, CoreTabBar, CoreAppBar, SAMPLE_WORDS });
