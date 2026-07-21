# Handoff: 오늘의 할일 (Today's To-Do) — Neon Sign Themes

## Overview
A daily to-do web app: view the day's tasks at a glance, complete them with one tap,
and get a rewarding "화려한" completion effect. This handoff documents the **two neon-sign
themes** the user selected:

- **Neon (Dark)** — pure-black background, saturated fluorescent accents, glow flash on complete.
- **Neon (Pastel)** — deep-plum background, softer pastel-neon accents.

Both themes share the exact same layout, components, and interactions as the base app —
only the color/glow tokens differ.

## About the Design Files
The files in this bundle are **design references created in HTML** (streaming "Design Component"
prototypes). They demonstrate the intended look, motion, and behavior — they are **not production
code to copy verbatim**. The task is to **recreate these designs in your target codebase**
(React, Vue, SwiftUI, native, etc.) using its established patterns, component library, and
styling approach. If no front-end environment exists yet, pick the framework most appropriate
for the project and implement there.

`TodoApp.dc.html` is the app itself; the styling lives entirely in inline style objects computed
in the logic class's `renderVals()` / `theme()` / `cardGrad()` methods — read those to lift exact
values. `Today's To-Do.dc.html` is only a showcase that frames the app in device mockups.

## Fidelity
**High-fidelity (hifi).** Final colors, typography, spacing, radii, shadows, and interaction
timing are all specified below and in the source. Recreate pixel-for-pixel using your codebase's
libraries.

## Screens / Views

### 1. Main list screen
- **Purpose**: See today's tasks, check them off, add/edit tasks, jump to other dates.
- **Layout**: single vertical column. Root padding `34px` desktop / `20px` mobile, with
  `40–44px` bottom padding. `position: relative` (all popovers/modal/effects are absolute children).
  - **Header** (`flex`, `space-between`, `align-items: flex-start`, `gap: 16px`, `margin-bottom: 26/20px`):
    - Left column (`flex-column`, `gap: 6px`): eyebrow "오늘의 할일" · date button · weekday.
    - Right cluster (`flex`, `align-items: center`, `gap: 16px`): **progress ring → count text → + button** (left→right).
  - **Task list** (`flex-column`, `gap: 13/11px`).
- **Responsive**: `compact` (mobile) shrinks the date to 23px, card padding to `15px 16px`,
  check to 26px, and turns the modal into a bottom sheet.

### Components

**Eyebrow label** — text "오늘의 할일", 12.5px / 700, letter-spacing .04em, uppercase, color = theme accent.
In neon themes add `text-shadow: 0 0 10px {accent}70`.

**Date button** — clickable; opens the calendar popover.
- Date text: 28px (mobile 23px) / 800, letter-spacing −.02em, color = text token.
- Trailing calendar glyph (20px SVG), color = sub token.
- Weekday below: 14px / 600, color = sub.

**Progress ring** — 60×60 SVG, two concentric circles r=24, stroke-width 6.5.
- Track stroke = ringTrack token; progress stroke = accent token, `stroke-linecap: round`,
  rotated −90°, animated `stroke-dashoffset` (circumference `2π·24 ≈ 150.8`),
  transition `.6s cubic-bezier(.22,1,.36,1)`.
- Neon: add `filter: drop-shadow(0 0 5px {accent})` to the progress arc.
- Center: percent label, 12.5px / 800, color = text.

**Count text** — "`{done}`/`{total}` 완료"; the number is 22px / 800, the rest 14px / 600 sub.
Sub line beneath: 11.5px / 500 ("잘 하고 있어요 👏" / "전부 완료! 🎉" at 100%).

**Add (+) button** — 52×52, border-radius 17px, background = accent, white "+" icon (24px, stroke 2.4).
- Light/dark/diary shadow: `0 10px 22px {accent}66`.
- **Neon shadow (glow): `0 0 22px {accent}`.**

**Task card (banner)** — `flex`, `align-items: center`, `gap: 15/13px`, `overflow: visible`
(effects must spill out), padding `18px 22px` (mobile `15px 16px`), border-radius 18px.
- **Background = a single-color gradient of the task's priority** (see Priority tokens).
- Border: incomplete = `1px solid {accent}55` in neon (transparent otherwise);
  completed = `1px solid {border}`.
- Shadow: incomplete neon = `0 0 20px {accent}26, {theme.shadow}`; otherwise `{theme.shadow}`.
- **Completed state**: `opacity: .5`, background → surface token (color drains),
  title gets `line-through`, transitions `.45s`.
- Children left→right: check circle · (title + repeat row) · (priority badge + edit button).

**Check circle** — 28×28 (mobile 26), border-radius 50%, border 2.4px.
- Incomplete: border `rgba(255,255,255,.30)` (neon) / white .9 (light), bg `rgba(255,255,255,.06)`
  (neon) / white .55 (light); neon adds `box-shadow: 0 0 8px {accent}55`.
- Complete: border + bg = priority accent, white check SVG; **neon glow: `box-shadow: 0 0 16px {accent}, 0 0 5px {accent}`.**
- On toggle: `animation: pop .55s ease` (keyframe below).

**Title** — 17px (mobile 15.5) / 600, letter-spacing −.01em, line-height 1.35.
Incomplete color: neon/dark = text token, light/diary = `#3A2E28`.
Neon incomplete adds `text-shadow: 0 0 10px {accent}40`. Completed color = sub, strikethrough 1.5px.

**Repeat row** — 13px refresh SVG + text 12.5px / 600 (sub-ish). Text values:
`매일` · `매주 월·수·금` · `매월 22일` · `7일마다` · `반복 없음`.

**Priority badge** — pill, 12px / 800, padding `5px 11px`, border-radius 999px.
- Incomplete: bg = priority accent, text = `#0B0A14` in neon (else `#fff`);
  **neon glow: `box-shadow: 0 0 12px {accent}80`.**
- Completed: bg = field token, text = sub.

**Edit button** — 32×32, radius 9px, transparent bg, pencil SVG (sub color).

**Empty state** (date with no tasks) — centered, 🗓️ 40px, title 16/700, sub 13.5/500.

### 2. Calendar popover (tap the date)
- Absolute, `top: 112px` (mobile 92), `left: {pad}`, width 296px, z-index 25;
  background = pop token, `1px solid {border}`, radius 18px, padding 16px,
  shadow `0 18px 44px rgba(20,25,45,.28)`, `animation: popIn .18s ease`.
  A transparent full-screen backdrop (z 20) closes it on outside click.
- Header: `‹` / `›` nav buttons (32×32, radius 9, field bg) + "2026년 7월" month label (15.5/800).
- Weekday row: 일~토, 11px/700; 일 = `#EF5A63`, 토 = `#6C8BFF`, others = sub.
- Day grid: 7 cols, gap 3px. Each day 36px, radius 10px, 13.5px.
  - Today (not selected): `1.5px solid {accent}` border.
  - Selected: bg = accent, text = `#0B0A14` (neon) / `#fff`; **neon: `box-shadow: 0 0 14px {accent}`.**
  - Days that have tasks show a 4px dot at the bottom (accent color; contrast color if selected).
- Selecting a day switches the whole list + progress to that date's tasks.

### 3. Add / Edit modal
- Overlay: absolute inset 0, `rgba(12,10,24,.5)` + `backdrop-filter: blur(3px)`, z 30,
  centered (desktop) / bottom-aligned (mobile), `animation: fadeIn .2s`.
- Panel: max-width 440px (desktop) / full-width bottom sheet (mobile), bg = surface,
  radius 24px (mobile `26px 26px 0 0`), padding 30px (mobile `26px 22px 30px`),
  `animation: slideUp .3s cubic-bezier(.22,1,.36,1)`.
- Fields: title text input; **반복 설정** = 2×2 grid of mode chips (`매일 반복` / `특정 요일` /
  `특정 날짜` / `주기 반복`); conditional weekday toggles (월화수목금토일), day-of-month number,
  or interval number; **중요도** = 3 buttons (높음/보통/낮음) each with a colored dot;
  **저장하기** primary button.
- Selected chip/button: bg = accent, text = `#0B0A14` (neon) / `#fff`. Inputs use field/fieldBorder tokens.
- Save button: bg = accent, `box-shadow: 0 0 24px {accent}` (neon) / `0 8px 20px {accent}59`.

## Interactions & Behavior
- **Complete a task** (tap check circle):
  1. Item flips to done → re-sorts to the bottom of the list (stable: incomplete keep order, then completed).
  2. Check runs `pop` (scale 1→1.32→.88→1, .55s).
  3. **Completion burst** spawns at the check center (see below).
  4. Neon themes ALSO run a full-card `neonFlash` (box-shadow pulse) for .78s.
  5. Toggling a completed item back clears its done state (no burst).
- **Completion burst** (the "화려한 이펙트"): absolute-positioned children of the check wrapper.
  - **Shockwave ring(s)**: a 30px circle, `2.5px solid {accent}`, `animation: ringPulse .72s ease-out forwards`
    (scale .2→3.8, opacity .95→0). Neon adds a second, fainter ring at `.95s .1s` and `box-shadow: 0 0 18px {accent}`.
  - **Particles**: 16 (light/dark/diary) or **26 (neon)** spans, size 4–10px, mixed square/circle,
    colors from the theme palette, fly outward `confettiFly {0.75–1.15s} cubic-bezier(.2,.7,.3,1)` with
    per-particle `--dx/--dy/--rot` and small random delay. Neon particles add `box-shadow: 0 0 8px {color}`.
  - **Sparkle stars (neon only)**: 7 "✦" glyphs, 15px, colored + `text-shadow: 0 0 9px {color}`,
    `animation: sparkle .82s ease-out forwards` (scale 0→1.5, rotate 200°, fly out via --dx/--dy).
  - Burst state is cleared ~1.15s after the click.
- **Open calendar**: tap the date; pick a day to navigate; outside-click closes.
- **Add/Edit**: + opens an empty draft; the edit pencil opens the task's draft. Save writes to the
  currently selected date's list. Modal date chip shows the target date.

## State Management
- `selectedKey` — currently viewed date, string `"YYYY-M-D"`.
- `todosByDate` — `{ [dateKey]: Todo[] }`. `Todo = {id, title, repeat, priority, done}`.
  `repeat = {mode: 'daily'|'weekdays'|'date'|'interval', days?, date?, n?}`. `priority: 'high'|'medium'|'low'`.
- `viewY`, `viewM` — calendar's displayed month.
- `showModal`, `draft` — modal open + working copy.
- `showCal` — calendar popover open.
- `bursts` — `{ [todoId]: {parts, stars} }`, transient; cleared ~1.15s after set.
- `justToggled` — id of the last-toggled item, cleared after .7s (drives pop/flash).
- Derived per-render: sorted list (done last), done count, percent, calendar cells.
- **Note for implementers**: read the item's `done` value **before** flipping it to decide whether
  to fire the burst — reading after the state update misfires the effect.

## Design Tokens

### Theme: Neon (Dark)
| token | value |
|---|---|
| accent (primary) | `#16F5C7` |
| bg | `#08070F` |
| surface | `#12101C` |
| text | `#F3EEFF` |
| sub | `#7E7699` |
| border | `#241E38` |
| field / fieldBorder | `#1A1728` / `#2E2745` |
| ringTrack | `#241E38` |
| shadow | `0 10px 34px rgba(0,0,0,.6)` |
| popover bg | `#12101C` |

### Theme: Neon (Pastel)
| token | value |
|---|---|
| accent (primary) | `#9EF5D5` |
| bg | `#1A1530` |
| surface | `#251E40` |
| text | `#F4EFFF` |
| sub | `#A296C4` |
| border | `#352C57` |
| field / fieldBorder | `#2B2350` / `#3D3468` |
| ringTrack | `#352C57` |
| shadow | `0 10px 34px rgba(20,10,45,.5)` |
| popover bg | `#251E40` |

### Priority accents (per theme)
| priority | Neon Dark | Neon Pastel |
|---|---|---|
| 높음 (high) | `#FF2D95` | `#FF9EC4` |
| 보통 (medium) | `#FFD23F` | `#FFE59E` |
| 낮음 (low) | `#16F5C7` | `#9EF5D5` |

### Card gradients (incomplete card background)
135° linear gradient of the priority color fading to near-transparent, layered over `surface`:
- Neon Dark: `linear-gradient(135deg, {accent}26, {accent}05), #12101C` — e.g. high =
  `linear-gradient(135deg, rgba(255,45,149,.26), rgba(255,45,149,.02)), #12101C`.
- Neon Pastel: same pattern over `#251E40`, top stop `~.26` alpha, e.g. low =
  `linear-gradient(135deg, rgba(158,245,213,.26), rgba(158,245,213,.05)), #251E40`.

### Burst particle palettes
- Neon Dark: `#FF2D95 #16F5C7 #FFD23F #4DE1FF #B14DFF`
- Neon Pastel: `#FF9EC4 #9EF5D5 #A9B8FF #FFE59E #D5A9FF`

### Scale
- Radii: card 18px, check 50%, badge/pill 999px, buttons 17px (+), 14px (save), inputs 11–13px, popover 18px, modal 24px.
- Type: 28/23 (date), 22 (count number), 17/15.5 (title), 14 (chips), 13.5 (calendar), 12.5 (eyebrow/repeat), 12 (badge), 11.5 (sub).
- Weights: 800 (headings/badges/save), 700 (labels/nav), 600 (title/body), 500 (sub).
- Font: **Pretendard** (Korean sans), fallback `system-ui, sans-serif`.
  CDN used: `https://fastly.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css`.

### Keyframes (copy verbatim)
```css
@keyframes pop { 0%{transform:scale(1)} 40%{transform:scale(1.32)} 70%{transform:scale(.88)} 100%{transform:scale(1)} }
@keyframes confettiFly { 0%{transform:translate(-50%,-50%) rotate(0); opacity:1} 100%{transform:translate(var(--dx),var(--dy)) rotate(var(--rot)); opacity:0} }
@keyframes ringPulse { 0%{transform:translate(-50%,-50%) scale(.2); opacity:.95} 100%{transform:translate(-50%,-50%) scale(3.8); opacity:0} }
@keyframes sparkle { 0%{transform:translate(-50%,-50%) scale(0) rotate(0); opacity:1} 100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.5) rotate(200deg); opacity:0} }
@keyframes neonFlash { 0%{box-shadow:0 0 0 rgba(0,0,0,0)} 28%{box-shadow:0 0 30px var(--gl), inset 0 0 22px var(--gl)} 100%{box-shadow:0 0 0 rgba(0,0,0,0)} }
@keyframes slideUp { from{transform:translateY(24px); opacity:0} to{transform:translateY(0); opacity:1} }
@keyframes fadeIn { from{opacity:0} to{opacity:1} }
@keyframes popIn { from{transform:translateY(-8px) scale(.96); opacity:0} to{transform:translateY(0) scale(1); opacity:1} }
```

## Assets
- No image assets. All icons are inline SVG (calendar, refresh/repeat, pencil, checkmark, plus, close, ‹ ›).
- Sparkle uses the "✦" text glyph. Cheer copy uses emoji 👏 / 🎉 / 🗓️ / 📅.
- Font is loaded from a CDN (see above); swap for your bundled Pretendard or a comparable Korean sans.

## Files
- `TodoApp.dc.html` — the app (template + logic). All theme/token/effect values live here.
- `Today's To-Do.dc.html` — showcase page (frames all five themes in device mockups). Reference only.

> The two neon themes are `mode="neon"` and `mode="neonPastel"`. The same file also contains
> `light`, `dark`, and `diary` themes if you want the full set; the tokens above cover the neon two.
