# IMPSTR — App UI Kit

A high-fidelity, interactive recreation of the **IMPSTR** Android app, built as a
React click-through prototype. It mirrors the real Jetpack Compose screens
(layouts, Material 3 components, motion, both themes) but is cosmetic-only — no
real persistence or game-rules engine beyond what's needed to walk the flow.

> Source of truth: `knownassurajit/impstr` →
> `app/src/main/java/com/game/impstr/ui/{screens,components,theme}`.

## Run it
Open `index.html`. It boots into the **Lobby** inside an Android device frame.
Full playable loop:

`Lobby → Role Reveal (flip each card, pass the phone) → Discussion (timer) →
Voting (pick suspects) → Voting Results → (Next Round ↺ or End Game) → Game Results → Play Again`

Toggle the **Stealth** switch in the lobby header to swap the entire palette to
neon cyberpunk — and to change what imposters see at reveal (a decoy word
instead of the red "IMPOSTER" card).

## Files
| File | What it is |
| :--- | :--- |
| `index.html` | Entry point — loads React + Babel, the CSS tokens, Material Symbols, and all components. |
| `android-frame.jsx` | Material 3 Android device bezel (status bar, gesture nav). Starter component. |
| `data.jsx` | Word categories (subset of `WordRepository.kt`), player palettes, role assignment. |
| `ui.jsx` | Shared primitives: `Icon`, `Avatar`, `Button`, `Eyebrow`, `InfoCard`, `Toggle`, `LinearProgress`. |
| `LobbyScreen.jsx` | Home/lobby: logo (blinking cursor), info cards, player list, bottom-sheet config + category + rename. |
| `RoleRevealScreen.jsx` | Pass-and-play 3D flip card; progress bar; per-mode/per-role faces. |
| `PlayScreens.jsx` | `DiscussionScreen`, `VotingScreen`, `VotingResultsScreen`, `GameResultsScreen`. |
| `App.jsx` | `useReducer` game-state machine wiring the flow + theme switching. |

## Components worth reusing
- **`Button`** — `filled` / `tonal` / `outlined` / `text`, 48dp (56dp for action
  bars), 12dp radius, press-scale.
- **`InfoCard`** — vibrant player-accent fill with black content + Material icon.
- **Bottom sheets** (`LobbyScreen.jsx`) — 28dp top radius, scrim, slide-up.
- **Flip card** (`RoleRevealScreen.jsx`) — `rotateY` 3D flip with perspective.
- **Vote card** (`PlayScreens.jsx`) — outlined → `primaryContainer` + checkmark on select.
- **Timer circle** — 240dp elevated circle, JetBrains Mono countdown.

## Fidelity notes / shortcuts
- Win evaluation, voting, and timers are simplified but follow the app's rules
  (imposters caught → Crewmates win; imposters ≥ crewmates → Imposter wins).
- The device frame's chrome (`#1d1b20`) is the starter's; the app content paints
  its own `--background`. Real app draws edge-to-edge under the system bars.
- Haptics, encrypted persistence, and the full 24-category word library are out
  of scope for the prototype.
