// LobbyScreen.jsx — IMPSTR home / lobby (hi-fi match to HomeScreen.kt)

// ─── ImpstrLogo — 1200ms blink cycle matching ImpstrLogo.kt keyframes ──────
function Logo({ size = 28, onClick }) {
  const [alpha, setAlpha] = React.useState(1);
  React.useEffect(() => {
    let frame = 0;
    const id = setInterval(() => {
      frame = (frame + 50) % 1200;
      setAlpha(frame <= 588 ? 1 : 0);
    }, 50);
    return () => clearInterval(id);
  }, []);
  const letterStyle = { fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--on-background)', fontSize: size, lineHeight: 1, letterSpacing: 2 };
  return (
    <div onClick={onClick} style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer', userSelect: 'none' }}>
      <span style={letterStyle}>I</span>
      <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', margin: '0 2px' }}>
        <span style={{
          position: 'absolute', inset: '-2px -4px', borderRadius: 8,
          background: '#3B82F6', opacity: alpha, transition: 'opacity .04s',
        }} />
        <span style={{ ...letterStyle, position: 'relative', color: alpha > 0.5 ? '#000' : 'var(--on-background)', padding: '0 2px' }}>M</span>
      </span>
      <span style={letterStyle}>PSTR</span>
    </div>
  );
}

// ─── PlayerRow — SplitButton layout matching Components.kt ──────────────────
function PlayerRow({ player, isHost, onEdit }) {
  return (
    <SplitButton
      onMainClick={() => {}}
      onSecondaryClick={onEdit}
      secondaryIcon="edit"
      left={<>
        <Avatar name={player.name} color={player.color} size={40} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
          <span style={{ font: 'var(--type-body-large)', fontWeight: 600, color: 'var(--on-surface)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{player.name}</span>
          {isHost && (
            <span style={{
              font: 'var(--type-label-small)', fontWeight: 700, color: 'var(--on-primary-container)',
              background: 'var(--primary-container)', borderRadius: 4, padding: '2px 4px', letterSpacing: 0.5, flexShrink: 0,
            }}>HOST</span>
          )}
        </div>
      </>}
    />
  );
}

// ─── LobbyScreen ────────────────────────────────────────────────────────────
function LobbyScreen({ state, dispatch }) {
  const [sheet, setSheet] = React.useState(null);
  const [renameVal, setRenameVal] = React.useState('');
  const { players, category, imposterCount, stealth } = state;
  const colors = stealth ? STEALTH_COLORS : PLAYER_COLORS;
  const decorated = players.map((p, i) => ({ ...p, color: colors[i % colors.length] }));

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '16px 24px', boxSizing: 'border-box', position: 'relative' }}>

      {/* ── Header: Logo + Stealth toggle ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 8 }}>
        <Logo onClick={() => dispatch({ type: 'showHelp' })} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            font: 'var(--type-label-medium)', fontWeight: 600,
            color: stealth ? 'var(--primary)' : 'var(--on-surface-variant)',
          }}>{stealth ? 'Stealth' : 'Normal'}</span>
          <Toggle checked={stealth} onChange={v => dispatch({ type: 'setStealth', v })} />
        </div>
      </div>

      {/* ── Info Cards ── */}
      <div style={{ display: 'flex', gap: 16, marginTop: 24, padding: '0 4px' }}>
        <InfoCard label="Players" value={`${imposterCount}/${players.length}`} sub="Imposters"
          icon="person" color={stealth ? 'var(--player-s-purple)' : 'var(--player-yellow)'} onClick={() => setSheet('players')} />
        <InfoCard label="Category" value={category} icon="category"
          color={stealth ? 'var(--player-s-lime)' : 'var(--player-teal)'} onClick={() => setSheet('category')} />
      </div>

      {/* ── Players header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ font: 'var(--type-title-large)', color: 'var(--on-background)' }}>Players</span>
          <button onClick={() => dispatch({ type: 'shuffle' })} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 8, display: 'flex',
            borderRadius: '50%', marginLeft: 4,
          }}>
            <Icon name="shuffle" size={22} color="var(--primary)" />
          </button>
        </div>
        <button onClick={() => dispatch({ type: 'addPlayer' })} disabled={players.length >= 10} style={{
          background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4,
          font: 'var(--type-label-large)', color: 'var(--primary)', opacity: players.length >= 10 ? 0.38 : 1,
        }}>
          <Icon name="add" size={18} color="var(--primary)" /> Add
        </button>
      </div>

      {/* ── Player list ── */}
      <div style={{ flex: 1, overflowY: 'auto', marginTop: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {decorated.map((p, i) => (
          <PlayerRow key={p.id} player={p} isHost={i === 0}
            onEdit={() => { setRenameVal(p.name); setSheet({ rename: i }); }} />
        ))}
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 4 }}>
          <button onClick={() => dispatch({ type: 'removePlayer' })} disabled={players.length <= 3} style={{
            background: 'none', border: 'none', cursor: players.length <= 3 ? 'default' : 'pointer',
            display: 'flex', alignItems: 'center', gap: 4,
            font: 'var(--type-label-large)', color: 'var(--on-surface-variant)',
            opacity: players.length <= 3 ? 0.38 : 1,
          }}>
            <Icon name="remove" size={18} /> Remove
          </button>
        </div>
      </div>

      {/* ── Start Game button ── */}
      <div style={{ paddingTop: 16, paddingBottom: 16 }}>
        <Button onClick={() => dispatch({ type: 'start' })} style={{ width: '100%' }}>
          Start Game <Icon name="arrow_forward" size={20} />
        </Button>
      </div>

      {/* ── Bottom Sheets ── */}

      {/* Configure Players */}
      <BottomSheet open={sheet === 'players'} onClose={() => setSheet(null)}>
        <h3 style={{ textAlign: 'center', font: 'var(--type-headline-small)', fontWeight: 700, color: 'var(--on-surface)', margin: '0 0 32px' }}>Configure Players</h3>
        <div style={{ font: 'var(--type-title-medium)', color: 'var(--on-surface-variant)', textAlign: 'center', marginBottom: 16 }}>Number of Players</div>
        <Stepper value={players.length} min={3} max={10} onChange={v => dispatch({ type: 'setCount', v })} />
        <div style={{ font: 'var(--type-title-medium)', color: 'var(--on-surface-variant)', textAlign: 'center', margin: '32px 0 16px' }}>Number of Imposters</div>
        <Stepper value={imposterCount} min={1} max={players.length - 1} onChange={v => dispatch({ type: 'setImposters', v })} />
        <div style={{ marginTop: 32 }}>
          <Button variant="tonal" onClick={() => setSheet(null)} style={{ width: '100%' }}>Done</Button>
        </div>
      </BottomSheet>

      {/* Category Selection */}
      <BottomSheet open={sheet === 'category'} onClose={() => setSheet(null)}>
        <h3 style={{ font: 'var(--type-headline-small)', fontWeight: 700, color: 'var(--on-surface)', margin: '0 0 16px' }}>Select Category</h3>
        <div style={{ maxHeight: 340, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {Object.keys(WORDS).map(cat => {
            const sel = cat === category;
            return (
              <div key={cat} onClick={() => { dispatch({ type: 'setCategory', v: cat }); setSheet(null); }} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px', borderRadius: 12, cursor: 'pointer',
                background: sel ? 'color-mix(in srgb, var(--primary-container) 30%, transparent)' : 'transparent',
                transition: 'background .15s',
              }}>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%', boxSizing: 'border-box', flexShrink: 0,
                  border: `2px solid ${sel ? 'var(--primary)' : 'var(--outline)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{sel && <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--primary)' }} />}</div>
                <span style={{ font: 'var(--type-body-large)', color: 'var(--on-surface)' }}>{cat}</span>
              </div>
            );
          })}
        </div>
      </BottomSheet>

      {/* Rename Player */}
      <BottomSheet open={sheet && sheet.rename !== undefined} onClose={() => setSheet(null)}>
        <h3 style={{ font: 'var(--type-headline-small)', fontWeight: 700, color: 'var(--on-surface)', margin: '0 0 24px' }}>Rename Player</h3>
        <div style={{ position: 'relative' }}>
          <input value={renameVal} onChange={e => setRenameVal(e.target.value)} autoFocus
            onKeyDown={e => e.key === 'Enter' && (dispatch({ type: 'rename', i: sheet.rename, name: renameVal || 'Player' }), setSheet(null))}
            style={{
              width: '100%', boxSizing: 'border-box', height: 56, borderRadius: 8, padding: '16px',
              background: 'transparent', border: '1px solid var(--outline)', color: 'var(--on-surface)',
              font: 'var(--type-body-large)', outline: 'none',
            }} />
          <label style={{
            position: 'absolute', top: -8, left: 12, background: 'var(--surface)', padding: '0 4px',
            font: 'var(--type-body-small)', color: 'var(--primary)',
          }}>Player Name</label>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <Button variant="outlined" onClick={() => setSheet(null)} style={{ flex: 1 }}>Cancel</Button>
          <Button variant="tonal" onClick={() => { dispatch({ type: 'rename', i: sheet.rename, name: renameVal || 'Player' }); setSheet(null); }} style={{ flex: 1 }}>Save</Button>
        </div>
      </BottomSheet>
    </div>
  );
}

Object.assign(window, { LobbyScreen, Logo });
