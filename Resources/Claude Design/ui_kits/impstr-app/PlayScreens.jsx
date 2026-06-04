// PlayScreens.jsx — Discussion, Voting, VotingResults, GameResults
// Hi-fi match to DiscussionScreen.kt, VotingScreen.kt, VotingResultsScreen.kt, ResultScreen.kt

const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

// ─── TimerCircle — ElevatedCard circle, 280dp outer / 240dp inner ──────────
function TimerCircle({ seconds }) {
  return (
    <div style={{ width: 280, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: 240, height: 240, borderRadius: '50%', background: 'var(--surface)',
        boxShadow: '0 3px 12px rgba(0,0,0,0.35)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 52,
          color: 'var(--on-surface)', fontVariantNumeric: 'tabular-nums', lineHeight: 1,
        }}>{fmt(seconds)}</span>
        <span style={{
          font: 'var(--type-label-small)', fontWeight: 700, textTransform: 'uppercase',
          letterSpacing: 2, color: 'var(--on-surface-variant)',
        }}>Total Time</span>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// DISCUSSION
// ════════════════════════════════════════════════════════════════════════════
function DiscussionScreen({ state, dispatch }) {
  const [elapsed, setElapsed] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: 24, boxSizing: 'border-box' }}>
      {/* Header */}
      <Eyebrow color="var(--on-surface-variant)" tracking={1.5}>Discussion Phase</Eyebrow>
      <p style={{ font: 'var(--type-body-medium)', color: 'var(--on-surface-variant)', marginTop: 8, textAlign: 'center' }}>
        Talk with your friends to find the imposter.<br />Keep it civil!
      </p>

      {/* Timer */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <TimerCircle seconds={elapsed} />
      </div>

      {/* Action */}
      <div style={{ paddingBottom: 16 }}>
        <Button onClick={() => dispatch({ type: 'toVoting', elapsed })} style={{ width: '100%' }}>
          Proceed to Voting
        </Button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// VOTING — 2-column grid, ImposterCard, bottom bar with 28dp top radius
// ════════════════════════════════════════════════════════════════════════════
function VotingScreen({ state, dispatch }) {
  const [selected, setSelected] = React.useState(new Set());
  const allPlayers = state.players.map((p, i) => ({ ...p, i }));
  const colors = state.stealth ? STEALTH_COLORS : PLAYER_COLORS;
  const maxSel = Math.max(1, state.players.filter(p => !p.isEliminated && p.isImposter).length);

  const toggle = id => {
    const next = new Set(selected);
    if (next.has(id)) { next.delete(id); }
    else if (next.size < maxSel) { next.add(id); }
    else if (maxSel === 1) { next.clear(); next.add(id); }
    setSelected(next);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '24px 24px 8px' }}>
        <Eyebrow color="var(--primary)" tracking={1}>Voting Phase</Eyebrow>
        <div style={{
          font: 'var(--type-display-medium)', fontWeight: 700, color: 'var(--on-background)',
          marginTop: 4, lineHeight: 1.1,
        }}>
          {maxSel > 1 ? <>Select {maxSel}<br />to Eliminate</> : <>Who is the<br />Imposter?</>}
        </div>
      </div>

      {/* 2-col grid — matches LazyVerticalGrid(GridCells.Fixed(2)) */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '8px 24px',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16,
        alignContent: 'start',
      }}>
        {allPlayers.map(p => {
          const sel = selected.has(p.i);
          const elim = p.isEliminated;
          return (
            <ImposterCard key={p.i} selected={sel} eliminated={elim} onClick={() => toggle(p.i)}>
              <div style={{ height: 180, padding: 16, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                {/* Selection checkmark */}
                {sel && (
                  <div style={{
                    position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: '50%',
                    background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon name="check" size={20} color="var(--on-primary)" />
                  </div>
                )}
                {/* Eliminated badge */}
                {elim && (
                  <div style={{
                    position: 'absolute', top: 12, left: 12,
                    font: 'var(--type-label-small)', fontWeight: 700,
                    background: 'var(--error-container)', color: 'var(--on-error-container)',
                    borderRadius: 4, padding: '2px 6px',
                  }}>ELIMINATED</div>
                )}
                {/* Avatar + name */}
                <Avatar name={p.name} color={colors[p.i % colors.length]} size={72} />
                <div style={{
                  font: 'var(--type-title-medium)', fontWeight: 700,
                  color: sel ? 'var(--on-primary-container)' : 'var(--on-surface)',
                  marginTop: 16, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%',
                }}>{p.name}</div>
              </div>
            </ImposterCard>
          );
        })}
      </div>

      {/* Bottom bar — surfaceVariant, 28dp top radius, 56dp buttons */}
      <div style={{
        background: 'var(--surface-variant)', borderRadius: '28px 28px 0 0', padding: 24,
        display: 'flex', gap: 16,
      }}>
        <Button variant="outlined" height={56} onClick={() => dispatch({ type: 'submitVotes', ids: [] })} style={{ flex: 1 }}>
          Skip Vote
        </Button>
        <Button height={56} onClick={() => dispatch({ type: 'submitVotes', ids: [...selected] })}
          disabled={selected.size === 0} style={{ flex: 1 }}>
          Submit Vote
        </Button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// VOTING RESULTS
// ════════════════════════════════════════════════════════════════════════════
function VotingResultsScreen({ state, dispatch }) {
  const ejected = state.lastEjected;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: 24 }}>
        <Eyebrow>Voting Results</Eyebrow>
        <div style={{
          font: 'var(--type-display-small)', fontWeight: 700, color: 'var(--on-background)',
          marginTop: 4, lineHeight: 0.95,
        }}>
          {ejected.length === 0 ? <>Nobody got<br />kicked out</> : <>{ejected.length} Player(s)<br />Ejected</>}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32 }}>
        <TimerCircle seconds={state.totalTime} />

        {ejected.length === 0 ? (
          <div style={{ font: 'var(--type-headline-medium)', fontWeight: 700, color: 'var(--on-surface-variant)' }}>Skipped vote</div>
        ) : (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {ejected.map(p => {
              const good = p.isImposter;
              return (
                <div key={p.id} style={{
                  height: 100, borderRadius: 16, padding: 16, boxSizing: 'border-box',
                  display: 'flex', flexDirection: 'column', justifyContent: 'center',
                  background: good ? 'var(--crewmate-green)' : 'var(--error-container)',
                  color: good ? '#fff' : 'var(--on-error-container)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
                }}>
                  <div style={{ font: 'var(--type-title-large)', fontWeight: 700 }}>{p.name}</div>
                  <div style={{ font: 'var(--type-body-medium)', fontWeight: 500, opacity: 0.9, marginTop: 2 }}>
                    {good ? 'Imposter identified' : 'Was not an Imposter'}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <div style={{ background: 'var(--surface)', padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {state.winner ? (
          <Button height={56} onClick={() => dispatch({ type: 'toResults' })} style={{ width: '100%' }}>See Game Results</Button>
        ) : (
          <div style={{ display: 'flex', gap: 12 }}>
            <Button variant="tonal" height={56} onClick={() => dispatch({ type: 'nextVoteRound' })} style={{ flex: 1 }}>Next Round</Button>
            <Button variant="outlined" height={56} onClick={() => dispatch({ type: 'endGame' })} style={{ flex: 1 }}>End Game</Button>
          </div>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// GAME RESULTS — bouncy scale-in, gradient wash, result card
// ════════════════════════════════════════════════════════════════════════════
function GameResultsScreen({ state, dispatch }) {
  const [vis, setVis] = React.useState(false);
  React.useEffect(() => { const t = setTimeout(() => setVis(true), 100); return () => clearTimeout(t); }, []);

  const crewWin = state.winner === 'Crewmates';
  const cardColor = crewWin ? '#22c55e' : '#ef4444';
  const imposters = state.players.filter(p => p.isImposter);
  const bg = crewWin
    ? 'linear-gradient(180deg, rgba(6,78,59,0.3) 0%, var(--background) 60%)'
    : 'linear-gradient(180deg, rgba(127,29,29,0.3) 0%, var(--background) 60%)';

  const mins = Math.floor(state.totalTime / 60);
  const secs = state.totalTime % 60;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: bg }}>
      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Duration pill */}
        <div style={{
          background: 'color-mix(in srgb, var(--surface-variant) 80%, transparent)',
          borderRadius: 12, padding: '8px 16px',
        }}>
          <span style={{ font: 'var(--type-label-large)', fontWeight: 600, color: 'var(--on-surface-variant)' }}>
            Duration: {mins}m {secs}s • Rounds: {state.roundNumber}
          </span>
        </div>

        {/* Result card — bouncy scale from 0.8 → 1.0 */}
        <div style={{
          width: '100%', marginTop: 32, background: 'var(--surface)', borderRadius: 28,
          padding: 32, boxSizing: 'border-box',
          boxShadow: '0 8px 28px rgba(0,0,0,0.45)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          transform: vis ? 'scale(1)' : 'scale(0.8)',
          transition: 'transform .5s cubic-bezier(0.2,1.3,0.4,1)',
        }}>
          {/* Emoji circle */}
          <div style={{
            width: 96, height: 96, borderRadius: '50%',
            background: `color-mix(in srgb, ${cardColor} 20%, transparent)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56,
          }}>😈</div>

          <div style={{ font: 'var(--type-title-large)', color: 'var(--on-surface-variant)', fontWeight: 500, marginTop: 24, textAlign: 'center' }}>
            {imposters.length > 1 ? 'The Imposters were' : 'The Imposter was'}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginTop: 16 }}>
            {imposters.map(p => (
              <div key={p.id} style={{ font: 'var(--type-display-small)', fontWeight: 900, color: cardColor, textAlign: 'center' }}>{p.name}</div>
            ))}
          </div>

          {/* Winner badge */}
          <div style={{
            marginTop: 24, borderRadius: 12, padding: '12px 20px',
            background: `color-mix(in srgb, ${cardColor} 15%, transparent)`,
            font: 'var(--type-title-medium)', fontWeight: 700, color: cardColor,
          }}>
            {crewWin ? '🎉 Crewmates Win!' : '😈 Imposter Wins!'}
          </div>

          {/* Secret word reveal */}
          <div style={{
            marginTop: 24, width: '100%', borderRadius: 8, padding: 16, boxSizing: 'border-box',
            background: 'color-mix(in srgb, var(--surface-variant) 50%, transparent)',
            textAlign: 'center',
          }}>
            <Eyebrow>The Secret Word Was</Eyebrow>
            <div style={{ font: 'var(--type-headline-small)', fontWeight: 700, color: 'var(--on-surface)', marginTop: 4 }}>{state.secret}</div>
            {state.stealth && (
              <div style={{ marginTop: 12 }}>
                <Eyebrow color="var(--imposter-red-dim)">Imposter's Word Was</Eyebrow>
                <div style={{ font: 'var(--type-headline-small)', fontWeight: 700, color: 'var(--imposter-red)', marginTop: 4 }}>{state.decoy}</div>
              </div>
            )}
            <div style={{ font: 'var(--type-body-small)', color: 'var(--on-surface-variant)', marginTop: 8 }}>Category: {state.category}</div>
          </div>
        </div>
      </div>

      {/* Bottom bar — Play Again */}
      <div style={{
        background: 'color-mix(in srgb, var(--surface) 95%, transparent)',
        borderRadius: '28px 28px 0 0', padding: 24,
      }}>
        <Button onClick={() => dispatch({ type: 'playAgain' })} style={{ width: '100%' }}>
          Play Again
        </Button>
      </div>
    </div>
  );
}

Object.assign(window, { DiscussionScreen, VotingScreen, VotingResultsScreen, GameResultsScreen, TimerCircle });
