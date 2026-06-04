// RoleRevealScreen.jsx — pass-and-play role reveal (hi-fi match to RoleRevealScreen.kt)

function RoleRevealScreen({ state, dispatch }) {
  const { players, currentReveal, secret, decoy, stealth, category } = state;
  const idx = currentReveal;
  const player = players[idx];
  const colors = stealth ? STEALTH_COLORS : PLAYER_COLORS;
  const color = colors[idx % colors.length];

  const [flipped, setFlipped] = React.useState(false);
  const [transitioning, setTransitioning] = React.useState(false);

  // Reset flip on player change
  React.useEffect(() => { setFlipped(false); setTransitioning(false); }, [idx]);

  const isLast = idx === players.length - 1;
  const isImposter = player.isImposter;
  const progress = (idx + 1) / players.length;

  // Next player name (for smooth text transition)
  const nextName = players[idx + 1]?.name || '';
  const displayName = transitioning ? nextName : player.name;

  // Gradient: red only if imposter AND not stealth
  const showRed = isImposter && !stealth;
  const gradient = showRed
    ? 'linear-gradient(180deg, #450a0a 0%, #000 100%)'
    : 'linear-gradient(180deg, #1e1b4b 0%, #0f172a 100%)';

  // Card content (back face) — matches RoleRevealScreen.kt logic exactly
  let cardLabel, cardWord, cardWordColor;
  if (isImposter && !stealth) {
    cardLabel = 'YOU ARE THE';
    cardWord = 'IMPOSTER';
    cardWordColor = 'var(--imposter-red)';
  } else if (isImposter && stealth) {
    cardLabel = 'THE SECRET WORD IS';
    cardWord = decoy;
    cardWordColor = '#fff';
  } else {
    cardLabel = 'THE SECRET WORD IS';
    cardWord = secret;
    cardWordColor = '#fff';
  }

  // Button text — matches Kotlin: "Reveal Role" → "Next Player" / "Start Discussion"
  let btnText;
  if (!flipped) btnText = 'Reveal Role';
  else if (isLast) btnText = 'Start Discussion';
  else btnText = 'Next Player';

  const handleButton = () => {
    if (!flipped) {
      setFlipped(true);
    } else if (isLast) {
      dispatch({ type: 'toDiscussion' });
    } else {
      // Flip back first, then advance
      setFlipped(false);
      setTransitioning(true);
      setTimeout(() => {
        dispatch({ type: 'nextReveal' });
      }, 420);
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '0 24px', boxSizing: 'border-box' }}>

      {/* ── Top bar: Back | PLAYER X/N | Info ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 48, marginTop: 4 }}>
        <button onClick={() => dispatch({ type: 'backToLobby' })} style={{
          width: 40, height: 40, borderRadius: '50%', border: 'none', background: 'transparent', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="arrow_back" size={24} color="var(--on-background)" />
        </button>
        <span style={{ font: 'var(--type-title-medium)', fontWeight: 700, color: 'var(--on-background)' }}>
          PLAYER {idx + 1}/{players.length}
        </span>
        <button style={{
          width: 40, height: 40, borderRadius: '50%', border: 'none', background: 'transparent', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="info" size={24} color="var(--on-background)" />
        </button>
      </div>

      {/* ── Progress bar ── */}
      <div style={{ marginTop: 16 }}>
        <LinearProgress value={progress} />
      </div>

      {/* ── Instruction text (fixed 140dp height to prevent layout shift) ── */}
      <div style={{ height: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: 32 }}>
        <div style={{ font: 'var(--type-headline-small)', fontWeight: 700, color: 'var(--on-background)', textAlign: 'center' }}>
          {flipped ? 'Memorize your secret' : 'Pass the phone to'}
        </div>
        <div style={{ marginTop: 8, height: 36, display: 'flex', alignItems: 'center' }}>
          {!flipped && (
            <div style={{ font: 'var(--type-headline-medium)', fontWeight: 900, color: 'var(--primary)', textAlign: 'center' }}>
              {displayName}
            </div>
          )}
        </div>
      </div>

      {/* ── 3D Flip Card ── */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 16px', marginTop: 16 }}>
        <div onClick={() => !flipped && setFlipped(true)} style={{
          width: '100%', maxWidth: 320, aspectRatio: '3/4',
          perspective: 1400, cursor: flipped ? 'default' : 'pointer',
        }}>
          <div style={{
            position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d',
            transition: 'transform .4s cubic-bezier(0.4,0,0.2,1)',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}>
            {/* Front (locked / face-down) */}
            <div style={{
              position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 28,
              background: gradient, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 24, padding: 24,
            }}>
              <div style={{
                width: 96, height: 96, borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name="lock" size={48} color="rgba(255,255,255,0.7)" />
              </div>
              <div style={{
                font: 'var(--type-label-medium)', fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: 2, color: 'rgba(255,255,255,0.6)',
              }}>Tap to reveal</div>
            </div>

            {/* Back (revealed) */}
            <div style={{
              position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)',
              borderRadius: 28, background: gradient,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: 16, padding: 24, textAlign: 'center',
            }}>
              <div style={{
                font: 'var(--type-label-small)', fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: 2, color: 'rgba(255,255,255,0.5)',
              }}>{cardLabel}</div>
              <div style={{
                font: 'var(--type-display-medium)', fontWeight: 900, color: cardWordColor,
                textWrap: 'balance',
              }}>{cardWord}</div>
              <div style={{ marginTop: 16 }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8, borderRadius: 8,
                  background: 'rgba(255,255,255,0.1)', padding: '8px 16px',
                }}>
                  <Icon name="lock" size={16} color="rgba(255,255,255,0.6)" />
                  <span style={{
                    font: 'var(--type-label-small)', fontWeight: 700, textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.6)',
                  }}>{category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Action button (tonal, matches Kotlin: primaryContainer) ── */}
      <div style={{ paddingTop: 24, paddingBottom: 16 }}>
        <Button variant="tonal" onClick={handleButton} style={{ width: '100%' }}>
          {btnText} <Icon name="check" size={20} />
        </Button>
      </div>
    </div>
  );
}

Object.assign(window, { RoleRevealScreen });
