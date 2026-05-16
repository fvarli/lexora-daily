// Lexora Daily — Phase 4D · Implementation handoff doc.
// Rendered as a wide canvas artboard.

function CoreHandoff() {
  return (
    <div className="lex lex-light handoff">
      <div className="handoff-brand">
        <div className="handoff-mark"><em>Lexora</em></div>
        <div className="handoff-id">Implementation handoff · v1.0</div>
      </div>

      <div className="handoff-id">Final pass · May 2026</div>
      <h1 className="handoff-h">From design <em>to Flutter</em>.</h1>
      <p className="handoff-deck">
        This page summarises the production-realistic contracts the Phase 4 prototype
        depends on: components, state machines, conversion triggers, the insight signal
        layer, and the Flutter primitives this maps to. It is the seam between this design
        artefact and the actual codebase.
      </p>

      {/* ── A. Core components ── */}
      <div className="handoff-section">
        <div className="handoff-section-l">A · Core components</div>
        <h2 className="handoff-section-h">Nine components, four tabs</h2>
        <p className="handoff-section-p">
          Each is a Flutter widget. State and routing flow through the parent <span className="handoff-card-code">LexoraApp</span> shell.
        </p>
        <table className="handoff-table">
          <thead>
            <tr><th>Widget</th><th>Owns</th><th>Reads</th><th>Mounted by</th></tr>
          </thead>
          <tbody>
            <tr><td className="mono">HomeScreen</td><td>Today, Continue, Cue, Picks</td><td>session, streak, recs</td><td>TabShell</td></tr>
            <tr><td className="mono">LibraryScreen</td><td>Collections, picks, topics</td><td>articles, level, interests</td><td>TabShell</td></tr>
            <tr><td className="mono">ReaderScreen</td><td>Article body, tap, audio</td><td>article rich text</td><td>route push</td></tr>
            <tr><td className="mono">WordSheet</td><td>Definition, mastery, save</td><td>word, mastery, signals</td><td>Reader · BottomSheet</td></tr>
            <tr><td className="mono">WordsScreen</td><td>Due queue, library, tabs</td><td>savedWords, due</td><td>TabShell</td></tr>
            <tr><td className="mono">ReviewSession</td><td>Card stack, gestures, grades</td><td>queue, reviewMode</td><td>route push</td></tr>
            <tr><td className="mono">ProgressScreen</td><td>Letter, archetype, DNA</td><td>insights, signals, stage</td><td>route push</td></tr>
            <tr><td className="mono">ProfileScreen</td><td>Identity, journey, prefs</td><td>account, stage, settings</td><td>TabShell</td></tr>
            <tr><td className="mono">ConversionSurface</td><td>5 surfaces by trigger</td><td>trigger ctx, account</td><td>app-level overlay</td></tr>
          </tbody>
        </table>
      </div>

      {/* ── B. Review state machine ── */}
      <div className="handoff-section">
        <div className="handoff-section-l">B · Review state machine</div>
        <h2 className="handoff-section-h">Front → revealed → graded → completed</h2>
        <p className="handoff-section-p">
          The card itself has three states; the session loops until the queue is empty.
        </p>
        <div className="handoff-fsm">
          <div className="handoff-fsm-node">
            <div className="handoff-fsm-node-l">01</div>
            <div className="handoff-fsm-node-h">front</div>
            <div className="handoff-fsm-node-s">word · POS · IPA · speaker</div>
          </div>
          <div className="handoff-fsm-arrow">tap / hold</div>
          <div className="handoff-fsm-node">
            <div className="handoff-fsm-node-l">02</div>
            <div className="handoff-fsm-node-h">revealed</div>
            <div className="handoff-fsm-node-s">translation · example · grades</div>
          </div>
          <div className="handoff-fsm-arrow">grade</div>
          <div className="handoff-fsm-node">
            <div className="handoff-fsm-node-l">03</div>
            <div className="handoff-fsm-node-h">graded</div>
            <div className="handoff-fsm-node-s">card flies · next or done</div>
          </div>
        </div>
      </div>

      {/* ── C. Review grade mapping ── */}
      <div className="handoff-section">
        <div className="handoff-section-l">C · Review grade mapping</div>
        <h2 className="handoff-section-h">SM-2 lite, four buttons</h2>
        <p className="handoff-section-p">
          Mastery requires both an <span className="handoff-card-code">easy</span> grade and at
          least 5 prior successful reviews. Otherwise an <span className="handoff-card-code">easy</span>
          merely lengthens the next interval.
        </p>
        <table className="handoff-table">
          <thead>
            <tr><th>Grade</th><th>Interval</th><th>Gesture</th><th>Mastery candidate</th><th>Analytics</th></tr>
          </thead>
          <tbody>
            <tr><td className="mono">again</td><td>&lt;1m · same session</td><td>swipe ←</td><td>no</td><td className="mono">review_grade · again</td></tr>
            <tr><td className="mono">hard</td><td>1 day</td><td>(button)</td><td>no</td><td className="mono">review_grade · hard</td></tr>
            <tr><td className="mono">good</td><td>3 days</td><td>swipe →</td><td>no</td><td className="mono">review_grade · good</td></tr>
            <tr><td className="mono">easy</td><td>7 days</td><td>swipe ↑</td><td>yes if reviewsBefore ≥ 5</td><td className="mono">review_grade · easy</td></tr>
          </tbody>
        </table>
      </div>

      {/* ── D. Conversion trigger matrix ── */}
      <div className="handoff-section">
        <div className="handoff-section-l">D · Conversion trigger matrix</div>
        <h2 className="handoff-section-h">Five surfaces, sized to the moment</h2>
        <p className="handoff-section-p">
          Premium restraint: the interruption level matches the user's intent. Only the
          library cap was a hard wall in earlier passes — Phase 4D demotes it to a soft
          sync warning.
        </p>
        <table className="handoff-table">
          <thead>
            <tr><th>Trigger</th><th>Surface</th><th>Component</th><th>Block?</th></tr>
          </thead>
          <tbody>
            <tr><td>First saved word</td><td className="mono">inline chip</td><td><span className="mono">ConvInlineChip</span></td><td>no</td></tr>
            <tr><td>Three-day streak</td><td className="mono">light sheet</td><td><span className="mono">ConvLightSheet</span></td><td>no</td></tr>
            <tr><td>Streak at risk (PM, unread)</td><td className="mono">banner</td><td><span className="mono">ConvBanner</span></td><td>no · dismissible</td></tr>
            <tr><td>Device continuity</td><td className="mono">interstitial</td><td><span className="mono">ConvInterstitial</span></td><td>no</td></tr>
            <tr><td>Word sync risk (was: cap)</td><td className="mono">soft sync warning</td><td><span className="mono">ConvSoftCap</span></td><td>no · saves continue</td></tr>
          </tbody>
        </table>
      </div>

      {/* ── E. Insight signal requirements ── */}
      <div className="handoff-section">
        <div className="handoff-section-l">E · Insight signal requirements</div>
        <h2 className="handoff-section-h">Every insight cites a measurable signal</h2>
        <p className="handoff-section-p">
          Insights are generated by <span className="handoff-card-code">makeInsights(signals)</span>.
          Each insight has a minimum data threshold; insufficient data emits an "emerging"
          placeholder or nothing at all.
        </p>
        <table className="handoff-table">
          <thead>
            <tr><th>Insight</th><th>Signal</th><th>Minimum</th><th>Source label</th></tr>
          </thead>
          <tbody>
            <tr><td>Strongest day</td><td><span className="mono">sessions[ts, minutes]</span></td><td>14 days</td><td>Sessions, last 14 days</td></tr>
            <tr><td>Retention by topic</td><td><span className="mono">reviews[grade] × topic</span></td><td>30 reviews</td><td>Review grades · 7-day window</td></tr>
            <tr><td>Reading pace</td><td><span className="mono">sessions[words, sec]</span></td><td>10 sessions</td><td>Pace, this week vs last</td></tr>
            <tr><td>Evening reading</td><td><span className="mono">sessions × time-of-day</span></td><td>12 sessions</td><td>Sessions × saves, 14 days</td></tr>
            <tr><td>Return rhythm</td><td><span className="mono">session timestamps</span></td><td>streak ≥ 7</td><td>Session timestamps · 14 days</td></tr>
            <tr><td>Difficulty progression</td><td><span className="mono">sessions × level</span></td><td>1 B1 read</td><td>Pace × level, 30 days</td></tr>
          </tbody>
        </table>
      </div>

      {/* ── F. Identity stages ── */}
      <div className="handoff-section">
        <div className="handoff-section-l">F · Identity stages</div>
        <h2 className="handoff-section-h">Named archetypes are earned</h2>
        <table className="handoff-table">
          <thead><tr><th>Stage</th><th>Trigger</th><th>Profile banner</th><th>DNA card</th><th>Review mode</th></tr></thead>
          <tbody>
            <tr><td className="mono">day1</td><td>installed today</td><td>"Welcome to Lexora Daily."</td><td>hidden</td><td>starter</td></tr>
            <tr><td className="mono">day3</td><td>3 consecutive days</td><td>"A shape is starting to show."</td><td>hidden</td><td>starter</td></tr>
            <tr><td className="mono">day7</td><td>≥ 7 day streak</td><td>"A morning reader, mostly Culture."</td><td>shown · 7-day window</td><td>starter (unlocks at 5 sessions)</td></tr>
            <tr><td className="mono">mature</td><td>≥ 14 day streak</td><td>"The Quiet Builder." + traits</td><td>shown · 14-day window</td><td>unlocked</td></tr>
          </tbody>
        </table>
      </div>

      {/* ── G. Structured rich text ── */}
      <div className="handoff-section">
        <div className="handoff-section-l">G · Structured rich text</div>
        <h2 className="handoff-section-h">Articles travel as tokens, not HTML</h2>
        <p className="handoff-section-p">
          The prototype uses <span className="handoff-card-code">dangerouslySetInnerHTML</span> for
          speed. Production renders an Article from a structured token tree —
          editable in CMS, safe to serialise, and trivially mappable to Flutter's
          <span className="handoff-card-code"> RichText</span> / <span className="handoff-card-code">TextSpan</span>.
        </p>
        <div className="handoff-code">
{`{
  `}<span className="k">type</span>{`: "paragraph",
  `}<span className="k">children</span>{`: [
    { `}<span className="k">text</span>{`: "A soft " },
    {
      `}<span className="k">text</span>{`: `}<span className="s">"murmur"</span>{`,
      `}<span className="k">tokenId</span>{`: `}<span className="s">"word:murmur"</span>{`,
      `}<span className="k">emphasis</span>{`: true,
      `}<span className="k">tappable</span>{`: true
    },
    { `}<span className="k">text</span>{`: " filled the room." }
  ]
}

`}<span className="c">// Flutter mapping:</span>{`
RichText(
  text: TextSpan(children: paragraph.children.map((node) {
    if (node.tokenId != null) {
      return WordSpan(
        text: node.text,
        recognizer: TapGestureRecognizer()..onTap = () => openWordSheet(node.tokenId),
        style: TextStyle(decoration: TextDecoration.underline),
      );
    }
    return TextSpan(text: node.text);
  }).toList()),
)`}
        </div>
      </div>

      {/* ── H. Accessibility + responsive ── */}
      <div className="handoff-section">
        <div className="handoff-section-l">H · Accessibility &amp; QA</div>
        <h2 className="handoff-section-h">Premium has a floor</h2>
        <div className="handoff-grid">
          <div className="handoff-card">
            <div className="handoff-card-l">Touch targets</div>
            <div className="handoff-card-h">≥ 44 × 44 pt</div>
            <p className="handoff-card-p">Tap-words have 4px vertical padding; bottom-nav icons are 44px squares with the 22px glyph centred.</p>
          </div>
          <div className="handoff-card">
            <div className="handoff-card-l">Contrast</div>
            <div className="handoff-card-h">AA · light + dark</div>
            <p className="handoff-card-p">Body text 4.7:1 on Paper. Dark-mode <span className="handoff-card-code">--text-mute</span> bumped to <span className="handoff-card-code">#B2ADBC</span> for 4.5:1 on Night.</p>
          </div>
          <div className="handoff-card">
            <div className="handoff-card-l">Reduce motion</div>
            <div className="handoff-card-h">@media prefers-reduced-motion</div>
            <p className="handoff-card-p">Strip the home-stage stagger and the breathing-ring on the cue. Card stack flying-out goes from spring to instant.</p>
          </div>
          <div className="handoff-card">
            <div className="handoff-card-l">Screen readers</div>
            <div className="handoff-card-h">Semantic labels</div>
            <p className="handoff-card-p">Tap-words announce as "word — tap to define". Streak number reads as "12 day streak". Grade buttons read with their interval.</p>
          </div>
          <div className="handoff-card">
            <div className="handoff-card-l">Text scaling</div>
            <div className="handoff-card-h">Up to 130%</div>
            <p className="handoff-card-p">Reader body uses rem-relative line height. Hero / archetype titles cap at 130% before truncating gracefully.</p>
          </div>
          <div className="handoff-card">
            <div className="handoff-card-l">Android back</div>
            <div className="handoff-card-h">Pops route</div>
            <p className="handoff-card-p">Modal routes pop the stack; tab switches go through TabShell. Conversion surfaces dismiss on system back.</p>
          </div>
        </div>
      </div>

      {/* ── I. Backend implications ── */}
      <div className="handoff-section">
        <div className="handoff-section-l">I · Backend implications</div>
        <h2 className="handoff-section-h">What the API must expose</h2>
        <table className="handoff-table">
          <thead><tr><th>Endpoint</th><th>Returns</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td className="mono">GET /editions/today</td><td>Article + audio URL</td><td>One per day, curated</td></tr>
            <tr><td className="mono">GET /library</td><td>{`{ collections, picks, topics, level }`}</td><td>Editor-curated</td></tr>
            <tr><td className="mono">GET /article/:id</td><td>Structured rich-text tree</td><td>See section G</td></tr>
            <tr><td className="mono">POST /word/save</td><td>SavedWord ack</td><td>Idempotent</td></tr>
            <tr><td className="mono">POST /review/grade</td><td>Next due date</td><td>Server computes SM-2 interval</td></tr>
            <tr><td className="mono">GET /signals/insights</td><td>List&lt;Insight&gt;</td><td>Server-side <span className="handoff-card-code">makeInsights</span></td></tr>
            <tr><td className="mono">GET /me/stage</td><td>day1 / day3 / day7 / mature</td><td>Derived from session count + streak</td></tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 56, paddingTop: 24,
        borderTop: '1px solid rgba(22, 19, 24, 0.10)',
        display: 'flex', justifyContent: 'space-between',
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: 11.5, color: '#6B6770',
        letterSpacing: '0.06em',
      }}>
        <span>Lexora Daily · v1.0 handoff</span>
        <span>Design ↔ Flutter · Next.js SSR · Postgres</span>
      </div>
    </div>
  );
}

Object.assign(window, { CoreHandoff });
