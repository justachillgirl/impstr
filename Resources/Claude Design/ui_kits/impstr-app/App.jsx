// App.jsx — IMPSTR game flow orchestration (hi-fi)
const { useReducer, useRef, useEffect, useState } = React;

let _pid = 0;
const mkPlayer = name => ({ id: ++_pid, name, isImposter: false, isEliminated: false });

function initLobby() {
  _pid = 0;
  return {
    screen: 'lobby',
    players: DEFAULT_NAMES.slice(0, 5).map(mkPlayer),
    category: 'Animals',
    imposterCount: 1,
    stealth: false,
    secret: '', decoy: '', currentReveal: 0,
    totalTime: 0, roundNumber: 1,
    lastEjected: [], winner: null,
  };
}

function evaluateWinner(players) {
  const alive = players.filter(p => !p.isEliminated);
  const impAlive = alive.filter(p => p.isImposter).length;
  const crewAlive = alive.length - impAlive;
  if (impAlive === 0) return 'Crewmates';
  if (impAlive >= crewAlive) return 'Imposter';
  return null;
}

function reducer(s, a) {
  switch (a.type) {
    case 'setStealth': return { ...s, stealth: a.v };
    case 'setCategory': return { ...s, category: a.v };
    case 'setCount': {
      let players = s.players.slice();
      if (a.v > players.length) {
        for (let i = players.length; i < a.v; i++) players.push(mkPlayer(DEFAULT_NAMES[i] || `Player ${i + 1}`));
      } else {
        players = players.slice(0, a.v);
      }
      return { ...s, players, imposterCount: Math.min(s.imposterCount, a.v - 1) };
    }
    case 'setImposters': return { ...s, imposterCount: a.v };
    case 'addPlayer': return s.players.length >= 10 ? s : {
      ...s, players: [...s.players, mkPlayer(DEFAULT_NAMES[s.players.length] || `Player ${s.players.length + 1}`)],
    };
    case 'removePlayer': return s.players.length <= 3 ? s : {
      ...s, players: s.players.slice(0, -1),
      imposterCount: Math.min(s.imposterCount, s.players.length - 2),
    };
    case 'rename': {
      const players = s.players.slice();
      players[a.i] = { ...players[a.i], name: a.name };
      return { ...s, players };
    }
    case 'shuffle': {
      const players = s.players.slice();
      for (let i = players.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [players[i], players[j]] = [players[j], players[i]];
      }
      return { ...s, players };
    }
    case 'start': {
      const r = assignRoles(s.players, s.category, s.imposterCount, s.stealth);
      return {
        ...s, screen: 'reveal', players: r.players,
        secret: r.secret, decoy: r.decoy, currentReveal: 0,
        totalTime: 0, roundNumber: 1, lastEjected: [], winner: null,
      };
    }
    case 'nextReveal': return { ...s, currentReveal: s.currentReveal + 1 };
    case 'toDiscussion': return { ...s, screen: 'discussion' };
    case 'toVoting': return { ...s, screen: 'voting', totalTime: s.totalTime + (a.elapsed || 0) };
    case 'submitVotes': {
      const idxSet = new Set(a.ids);
      const updated = s.players.map((p, i) => idxSet.has(i) ? { ...p, isEliminated: true } : p);
      const ejected = s.players.filter((_, i) => idxSet.has(i));
      const winner = evaluateWinner(updated);
      return { ...s, screen: 'votingResults', players: updated, lastEjected: ejected, winner };
    }
    case 'nextVoteRound': return { ...s, screen: 'voting', roundNumber: s.roundNumber + 1, lastEjected: [] };
    case 'endGame': {
      const winner = s.winner || evaluateWinner(s.players) || 'Crewmates';
      return { ...s, screen: 'results', winner };
    }
    case 'toResults': return { ...s, screen: 'results' };
    case 'backToLobby': return {
      ...initLobby(),
      players: s.players.map(p => ({ ...p, isImposter: false, isEliminated: false })),
      category: s.category, imposterCount: s.imposterCount, stealth: s.stealth,
    };
    case 'playAgain': return {
      ...initLobby(),
      players: s.players.map(p => ({ ...p, isImposter: false, isEliminated: false })),
      category: s.category, imposterCount: s.imposterCount, stealth: s.stealth,
    };
    default: return s;
  }
}

// Screen transition wrapper
function ScreenTransition({ screenKey, children }) {
  const [anim, setAnim] = useState(false);
  useEffect(() => {
    setAnim(false);
    const t = requestAnimationFrame(() => setAnim(true));
    return () => cancelAnimationFrame(t);
  }, [screenKey]);
  return (
    <div style={{
      width: '100%', height: '100%',
      opacity: anim ? 1 : 0, transform: anim ? 'translateY(0)' : 'translateY(8px)',
      transition: 'opacity .25s cubic-bezier(0,0,0.2,1), transform .25s cubic-bezier(0,0,0.2,1)',
    }}>{children}</div>
  );
}

function App() {
  const [state, dispatch] = useReducer(reducer, undefined, initLobby);

  const screens = {
    lobby:         <LobbyScreen state={state} dispatch={dispatch} />,
    reveal:        <RoleRevealScreen state={state} dispatch={dispatch} />,
    discussion:    <DiscussionScreen state={state} dispatch={dispatch} />,
    voting:        <VotingScreen state={state} dispatch={dispatch} />,
    votingResults: <VotingResultsScreen state={state} dispatch={dispatch} />,
    results:       <GameResultsScreen state={state} dispatch={dispatch} />,
  };

  return (
    <AndroidDevice dark width={400} height={860}>
      <div
        data-theme={state.stealth ? 'stealth' : 'normal'}
        style={{
          width: '100%', height: '100%',
          background: 'var(--background)', color: 'var(--on-background)',
          fontFamily: 'var(--font-body)', overflow: 'hidden',
          position: 'relative',
        }}
      >
        <ScreenTransition screenKey={state.screen}>
          {screens[state.screen] || screens.lobby}
        </ScreenTransition>
      </div>
    </AndroidDevice>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
