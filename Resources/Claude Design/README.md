# IMPSTR — Design System

> A modern, offline-first social-deduction party game for Android, built with
> Jetpack Compose and **Material Design 3 "Expressive."** This folder is a
> design system distilled from the IMPSTR codebase: foundations (color, type,
> spacing, motion), brand assets, and a high-fidelity UI kit you can use to
> design new IMPSTR screens, marketing, and prototypes.

<div align="center">
  <img src="assets/IMPSTR.svg" width="80%" alt="IMPSTR logo">
</div>

---

## What is IMPSTR?

IMPSTR is a **pass-and-play** social-deduction game (think Mafia / Among Us) for
**3–10 players on a single device**. Everyone is shown a secret word — except the
**IMPSTR**. Crewmates must describe the word without giving it away while
sniffing out who doesn't know it; the IMPSTR has to bluff convincingly enough to
survive the vote.

The wordmark itself encodes the concept: the **"O" has been eliminated** from
"IMPOSTER," and the **"M" is highlighted** (the imposter hiding among the
players) by a blinking blue text-cursor.

**Two game modes drive the entire design:**

| Mode | What the imposter sees | Visual identity |
| :--- | :--- | :--- |
| **Normal** | An explicit `"IMPOSTER"` reveal on a red card | MD3 Expressive dark — calm friendly **blue** |
| **Stealth** | A plausible **decoy word** from the same category (no red hint) | **Neon cyberpunk** — lime / cyan / neon-purple on pure black |

The Stealth toggle in the lobby header swaps the **entire color scheme** of the
app. Designing for IMPSTR means designing both palettes.

### The product
- **One product, one surface:** a native Android app (no web app, no marketing
  site in the repo). The UI kit therefore recreates the in-app screens.
- **Fully offline:** no network, no accounts, no ads. State is persisted locally
  via Android `EncryptedSharedPreferences`.
- **Always dark.** A light MD3 scheme exists in code for completeness but is
  never rendered.

### Game flow (every screen in the kit maps to a phase)
`Lobby → Role Reveal (pass-and-play flip cards) → Discussion (timer) → Voting → Voting Results → Game Results → Play Again`

---

## Sources

This system was reverse-engineered from a single attached repository. Anyone
extending it should read the original for ground truth:

- **GitHub:** `knownassurajit/impstr` — <https://github.com/knownassurajit/impstr>
  - Design tokens: `app/src/main/java/com/game/impstr/ui/theme/` →
    `Color.kt`, `DesignSystem.kt`, `Type.kt`, `Shapes.kt`, `Theme.kt`
  - Screens: `…/ui/screens/` (Home, RoleReveal, Discussion, Voting, VotingResults, Result)
  - Components: `…/ui/components/` (FlipCard, SplitButton, ImposterCard, TimerDisplay, ImpstrLogo, Dialogs)
  - Brand assets: `Resources/` (`IMPSTR.svg`, `icon.svg`, `icon_master.svg`) and `app/src/main/res/`
  - Design notes: `Resources/DESIGN.md`
- **Google Play listing:** <https://play.google.com/store/apps/details?id=com.game.impstr>
  — store copy reinforces the voice: *"Stop scrolling. Start playing. Find the
  Imposter!"*
- Created & maintained by **[Surajit Das](https://www.linkedin.com/in/knownassurajit/)**; licensed GPL-3.0.

> 💡 Explore the repo directly to design more faithfully — the Kotlin theme
> files are the canonical token definitions and the Compose screens show exact
> layouts, spacing, and interaction behavior.

---

## Content Fundamentals

How IMPSTR writes copy. The voice is **playful, punchy, and conspiratorial** —
a party host hyping a tense round, never a corporate UI.

- **Tone:** light, social, a little mischievous. Tagline: *"Trust no one. Have
  fun! 🎭"*. Game-show energy ("battle of wits", "play it cool to survive").
- **Person:** speaks **to the player as "you"** ("Memorize your secret",
  "Pass the phone to…"). Players are addressed as a group ("Talk with your
  friends to find the imposter. Keep it civil!").
- **Casing — this is the system's signature:**
  - **UPPERCASE, letter-tracked** for phase headers, status, and overlines:
    `DISCUSSION PHASE`, `VOTING PHASE`, `TAP TO REVEAL`, `THE SECRET WORD IS`,
    `PLAYER 3/6`, `ELIMINATED`, `HOST`, `TOTAL TIME`.
  - **Title Case** for buttons & titles: `Start Game`, `Reveal Role`,
    `Next Player`, `Proceed to Voting`, `Configure Players`, `How to Play`.
  - **Sentence case** for body/instructions: "Everyone gets a secret word,
    except the Imposter."
- **Short and active.** Buttons are 1–3 words and verb-led (`Start Game`,
  `Submit Vote`, `Skip Vote`, `Play Again`, `Next Round`, `End Game`).
  Headlines stack on two short lines: *"Who is the / Imposter?"*,
  *"Nobody got / kicked out"*, *"2 Player(s) / Ejected"*.
- **Brand spelling:** the app/brand is always **IMPSTR** (no vowel-O). In running
  game copy the role is usually written "Imposter" / "the Imposter".
- **Numbers & ratios** are shown compactly: `1/6` imposters, `02:59` timer,
  `Duration: 3m 12s • Rounds: 2`.
- **Emoji:** used **sparingly and only for celebration/personality**, never as
  functional icons. Seen: 😈 (imposter reveal), 🎉 (crewmates win), 🎭 (brand),
  💜/💙 (credits "Made with 💜 by Surajit Das."). Functional iconography is
  always Material Symbols, never emoji.
- **Microcopy is warm, not stern:** "Keep it civil!", "Imposter identified",
  "Was not an Imposter", "Skipped vote".

---

## Visual Foundations

The look is **"The Modern Party Classic"** — tense, responsive, premium. Built on
three pillars from `DESIGN.md`: **Expressive Motion**, **Tension through
Contrast**, and **Micro-Consistency** (identical radii & spacing everywhere).

### Color
- **Two full themes, always dark.** Normal = MD3 Expressive built around a soft
  **sky-blue primary `#93CDF6`** on a deep navy-black `#101417`. Stealth = neon
  cyberpunk built around **lime `#39FF14`** (and cyan `#00E5FF`, neon-purple
  `#C77DFF`) on **pure black `#000000`**.
- **Tonal elevation, not shadows.** Depth comes from a 5-step
  `surfaceContainer` family (lowest → highest) that gets progressively lighter.
  Cards/sheets/bars sit on distinct tonal surfaces; drop-shadows are reserved
  for genuine lift (dragged list items, the results card).
- **Semantic signal colors are theme-independent:** `ImposterRed #ef4444` and
  `CrewmateGreen #4CAF50` mean the same thing in both modes — tactical clarity.
- **Vibrant player accents** (8-color round-robin) for avatars. Rule: avatar
  initials are drawn in **black @ 70% opacity** on the color, never white.
- **Imagery / color vibe:** there is essentially **no photography**. The brand
  is flat, high-contrast, screen-native digital color. The only "imagery" is the
  geometric logo and gradient role-reveal cards (deep indigo→navy for the safe
  card, blood-red→black for the imposter reveal).

### Typography
- **Poppins everywhere** — geometric, friendly, "Google-Sans-like." (The original
  spec wanted Inter for body + Roboto for the logo, but those font files crashed
  and were consolidated to Poppins. See *Font substitution* below.)
- **JetBrains Mono** ships for monospaced/numeric moments (timers, codes).
- **Material 3 type scale**: Display (57/45/36, **Bold**), Headline (32/28/24,
  SemiBold), Title (22/16/14, SemiBold), Body (16/14/12, Regular), Label
  (14/12/11, SemiBold). Big numbers (timer, counts) use Display Bold/Black.
- Eyebrow/overline labels are **uppercase, SemiBold, ~1.5px tracked**.

### Spacing & layout
- **4dp base grid.** Tokens: 4 / 8 / 12 / 16 / 24 / 32.
- **24dp screen padding** on every primary screen (horizontal & vertical).
- **48dp** primary button height; **56dp** for split buttons & bottom-bar
  actions; **48dp** minimum touch target.
- **Anchored bottom bars.** Every high-tension action screen (Voting, Results)
  pins its primary action in a bottom bar with a **28dp top-only corner radius**
  (`RoundedCornerShape(topStart/topEnd = 28dp)`) so it reads as a grounded,
  physical surface rising from the bottom edge.
- **Fixed-height layout reservations** to prevent jitter — e.g. the role-reveal
  instruction block holds a fixed 140dp height so flipping the card doesn't shift
  the layout.

### Shape & corners
- Standardized radii: **4** (badges) · **8** (small) · **12** (buttons & most
  cards, MD3 `.medium`) · **16** (prominent cards, `.large`) · **28** (dialogs,
  bottom sheets, bottom bars, `.extraLarge`).
- **Circles** for avatars, the discussion timer (240dp inner / 280dp outer ring),
  and reveal-card lock badges.

### Motion
- **Fast & physical.** Standard transitions are **200ms** with custom
  `FastOutSlowInEasing` `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Spring physics for reveals.** The role card uses a 3D `rotationY` flip
  (~400ms) with camera-distance perspective; the results card scales in from
  0.8→1 with `DampingRatioMediumBouncy` (a visible overshoot/bounce).
- **The logo blinks.** A 1200ms infinite cursor blink behind the "M" (visible
  0–588ms, hidden 600–1200ms); the "M" fill toggles black↔white in sync.
- **No idle/decorative loops** beyond the logo cursor. Animation is tied to user
  action and screen entrance.

### Interaction states
- **Selection** (vote cards, category radio): container animates to
  `primaryContainer`, border to `primary`, and a circular `primary` checkmark
  appears top-right. Color is animated (`animateColorAsState`), not instant.
- **Pressed:** Material ripple by default; ripple is intentionally **disabled on
  the flip card** to avoid a bounds artifact.
- **Disabled:** content drops to **38% opacity** (`Alpha.Disabled`); eliminated
  players render at **60% opacity** with an `ELIMINATED` error-container badge.
- **Haptics** fire on vote tick (`CLOCK_TICK`) and confirm (`CONFIRM`).

### Borders, dividers, transparency
- **1dp** borders. Outlined cards use `outlineVariant`; selected use `primary`.
- Dividers/separators are content color at **~12–20% opacity** (the split-button
  separator is `onSurface @ 20%`).
- **Overlay tints** are common: scrims at 50–85% black; inner highlights like
  `white @ 5%` circles behind reveal-card lock icons; surface tints at 30–50%
  for inset info panels. **No blur/glassmorphism** — the "glass-effect" header is
  achieved with tonal `Surface` elevation, not backdrop blur.

### Cards
- Three flavors: **ElevatedCard** (tonal surface + soft shadow — info cards,
  timer, eliminated players), **OutlinedCard** (`ImposterCard`, 1dp outline,
  16dp radius — vote cards, default state), and full-bleed **gradient cards**
  (role reveal). Info cards (Players / Category) are filled with a **vibrant
  player-accent color** and use black text.

---

## Iconography

- **System:** **Material Symbols / Material Icons — Rounded** style, exclusively.
  In Compose these are `Icons.Rounded.*` / `Icons.AutoMirrored.Rounded.*`.
- **Icons observed in the app** (use these names from the Rounded set):
  `person`, `category`, `shuffle`, `add`, `remove`, `edit`, `check`, `close`,
  `info`, `lock`, `warning`, `arrow_forward`, `arrow_back`.
- **Weight/fill:** default Material Symbols Rounded — outlined (not filled),
  ~24dp, tinted to `onSurface` / `primary` / `onSurfaceVariant` as context
  dictates. Standard icon size **24dp** (18–20dp inside text buttons).
- **No custom icon font, no SVG icon sprite** ships in the repo. The only custom
  vector art is the **brand mark itself** (`IMPSTR.svg`, `icon.svg`).
- **Web usage:** load Material Symbols Rounded from Google Fonts and use
  `<span class="material-symbols-rounded">person</span>`. This is what the UI kit
  does. **Do not** hand-draw icons or substitute emoji for them.
- **Emoji are decorative only** (😈 🎉 🎭 💜), never functional UI affordances.

### Brand marks (in `assets/`)
- `IMPSTR.svg` — full horizontal wordmark with the blue cursor behind "M".
- `icon.svg` — minimal app icon: a white "I" bar + blue cursor bar on `#0B0B0F`.
- `icon_master.svg` — master/adaptive launcher icon source.
- `splash_logo.png` — splash-screen logo raster.

#### Font note — all repo fonts now self-hosted
The shipped app uses **Poppins** for all text (display, body, and the logo
wordmark): `Type.kt` originally intended **Inter** (body) and **Roboto** (logo),
but those `.ttf` files crashed at runtime, so the code falls back with
`BodyFont = DisplayFont` and `LogoFont = DisplayFont` (both Poppins). All four
families from the repo's `res/font` — **Poppins, JetBrains Mono, Inter, and
Roboto** — are now self-hosted in `fonts/`. **No Google-Fonts substitution was
needed.** The active mapping keeps Poppins to match shipped reality; Inter and
Roboto are wired and available via the `--font-body-intended` /
`--font-logo-intended` CSS vars if you want to restore the original design
intent.

---

## Index — what's in this folder

| Path | What it is |
| :--- | :--- |
| `README.md` | This file — context, content & visual foundations, iconography. |
| `colors_and_type.css` | All design tokens as CSS vars: both themes (Normal + Stealth), type scale, spacing, radii, motion, player palettes. **Import this in any IMPSTR design.** |
| `SKILL.md` | Agent-Skill manifest so this system works as a downloadable Claude skill. |
| `fonts/` | Poppins (400/500/600/700) + JetBrains Mono (400/500/700), plus original-intent Inter (400/500/600/700) & Roboto (400/500/700) `.ttf`. |
| `assets/` | Brand marks: `IMPSTR.svg`, `icon.svg`, `icon_master.svg`, `splash_logo.png`. |
| `preview/` | Small HTML spec cards (color, type, components) that populate the Design System tab. |
| `ui_kits/impstr-app/` | High-fidelity, interactive recreation of the Android app. Start at `index.html`. Components in `*.jsx`. |

---

*Trust no one. Have fun.* 🎭
