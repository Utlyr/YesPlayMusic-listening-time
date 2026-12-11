// Multi-page dashboard generator. Every page is a plain static HTML file that
// shares app.css / app.js / stats.js, so it keeps working from file:// with no
// local server or network access.

const ASSET_VERSION = "1.2.0";

const CSS = `:root {
  --bg: #f4f2fb;
  --ink: #17141f;
  --ink-2: #3d3850;
  --muted: #6e6880;
  --faint: #7f798c;
  --line: rgba(23, 20, 31, .09);
  --line-strong: rgba(23, 20, 31, .16);
  --surface: rgba(255, 255, 255, .68);
  --surface-2: rgba(255, 255, 255, .88);
  --accent: #6c5ce7;
  --accent-2: #ff6b9d;
  --accent-3: #22b8a8;
  --grad: linear-gradient(120deg, #6c5ce7 0%, #a855f7 42%, #ff6b9d 100%);
  --bar-grad: linear-gradient(180deg, #ff7aa8 0%, #a855f7 52%, #6c5ce7 100%);
  --grad-soft: linear-gradient(120deg, rgba(108, 92, 231, .16), rgba(255, 107, 157, .16));
  --glow: 0 24px 70px -22px rgba(108, 92, 231, .55);
  --shadow: 0 22px 55px -30px rgba(23, 20, 31, .34);
  --aurora-1: rgba(108, 92, 231, .24);
  --aurora-2: rgba(255, 107, 157, .18);
  --aurora-3: rgba(78, 205, 196, .15);
  --radius: 22px;
  --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif;
  --serif: "Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", "STSong", "SimSun", Georgia, serif;
  --mono: ui-monospace, "SF Mono", "JetBrains Mono", "DejaVu Sans Mono", Menlo, monospace;
  --ease: cubic-bezier(.22, .9, .24, 1);
}
html[data-theme="dark"] {
  color-scheme: dark;
  --bg: #0a0910;
  --ink: #f4f1fb;
  --ink-2: #cfc9e0;
  --muted: #9d97b4;
  --faint: #938da8;
  --line: rgba(244, 241, 251, .10);
  --line-strong: rgba(244, 241, 251, .18);
  --surface: rgba(255, 255, 255, .045);
  --surface-2: rgba(255, 255, 255, .075);
  --accent: #a78bfa;
  --accent-2: #ff8fb1;
  --accent-3: #5eead4;
  --grad: linear-gradient(120deg, #8b7bff 0%, #c084fc 42%, #ff8fb1 100%);
  --bar-grad: linear-gradient(180deg, #ffa3c1 0%, #c084fc 52%, #8b7bff 100%);
  --grad-soft: linear-gradient(120deg, rgba(139, 123, 255, .18), rgba(255, 143, 177, .18));
  --glow: 0 24px 80px -20px rgba(139, 123, 255, .6);
  --shadow: 0 26px 65px -34px rgba(0, 0, 0, .85);
  --aurora-1: rgba(108, 92, 231, .38);
  --aurora-2: rgba(255, 107, 157, .26);
  --aurora-3: rgba(78, 205, 196, .18);
}
* { box-sizing: border-box; }
html {
  background: var(--bg);
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}
body {
  margin: 0;
  min-height: 100vh;
  color: var(--ink);
  font-family: var(--sans);
  font-size: 15px;
  line-height: 1.55;
  letter-spacing: .01em;
  overflow-x: hidden;
  background:
    radial-gradient(1100px 760px at 102% -12%, rgba(255, 107, 157, .10), transparent 62%),
    radial-gradient(980px 780px at -12% 108%, rgba(108, 92, 231, .12), transparent 60%),
    var(--bg);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
::selection { background: var(--accent); color: #fff; }
.aurora {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}
.aurora span {
  position: absolute;
  width: 58vmax;
  height: 58vmax;
  border-radius: 50%;
  filter: blur(72px);
  will-change: transform;
}
.aurora__a {
  top: -22vmax;
  left: -14vmax;
  background: radial-gradient(circle, var(--aurora-1), transparent 66%);
  animation: drift-a 28s ease-in-out infinite alternate;
}
.aurora__b {
  top: -10vmax;
  right: -20vmax;
  background: radial-gradient(circle, var(--aurora-2), transparent 66%);
  animation: drift-b 34s ease-in-out infinite alternate;
}
.aurora__c {
  bottom: -28vmax;
  left: 22vmax;
  background: radial-gradient(circle, var(--aurora-3), transparent 66%);
  animation: drift-c 30s ease-in-out infinite alternate;
}
.shell {
  position: relative;
  z-index: 1;
  max-width: 1180px;
  margin: 0 auto;
  padding: 26px clamp(16px, 4vw, 44px) 52px;
}
.skip {
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 60;
  padding: 10px 16px;
  border-radius: 0 0 12px 0;
  background: var(--accent);
  color: #fff;
  font-weight: 600;
  text-decoration: none;
}
.skip:focus { left: 0; }
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 4px 2px 24px;
}
.brand { display: flex; align-items: center; gap: 14px; min-width: 0; }
.brand__mark {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: var(--grad);
  color: #fff;
  box-shadow: var(--glow);
}
.brand__mark svg { width: 24px; height: 24px; }
.brand__title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: .02em;
  line-height: 1.2;
  text-wrap: balance;
}
.brand__sub {
  display: block;
  margin-top: 3px;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: var(--faint);
}
.topbar__actions { display: flex; align-items: center; gap: 10px; }
.datepill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .04em;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.datepill .dot {
  position: relative;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--grad);
}
.datepill .dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--grad);
  animation: ping 2.6s cubic-bezier(0, 0, .2, 1) infinite;
}
.iconbtn {
  appearance: none;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: var(--surface);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  color: var(--ink);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color .2s, border-color .2s, transform .2s var(--ease), color .2s;
}
.iconbtn:hover { background: var(--surface-2); border-color: var(--line-strong); transform: translateY(-1px); }
.iconbtn:active { transform: translateY(0) scale(.96); }
.iconbtn svg { width: 19px; height: 19px; }
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.52fr) minmax(300px, .82fr);
  gap: clamp(18px, 2.6vw, 34px);
  align-items: stretch;
  margin-top: 8px;
}
.hero__intro {
  position: relative;
  min-width: 0;
  overflow: hidden;
  padding: clamp(22px, 3vw, 38px);
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--surface);
  -webkit-backdrop-filter: blur(18px);
  backdrop-filter: blur(18px);
  box-shadow: var(--shadow);
}
.hero__intro::after {
  content: "";
  position: absolute;
  right: -18%;
  bottom: -58%;
  width: 58%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--grad-soft);
  filter: blur(26px);
  opacity: .9;
  pointer-events: none;
}
.eyebrow {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--muted);
}
.eyebrow b { color: var(--accent); font-weight: 700; }
.hero__time {
  position: relative;
  z-index: 1;
  margin: 16px 0 0;
  font-size: clamp(62px, 9.4vw, 112px);
  font-weight: 800;
  line-height: .86;
  letter-spacing: -.055em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: var(--accent);
}
.hero__time .unit {
  margin: 0 .06em 0 .04em;
  font-family: var(--mono);
  font-size: .22em;
  font-weight: 600;
  letter-spacing: 0;
  vertical-align: .46em;
  -webkit-text-fill-color: var(--muted);
  color: var(--muted);
}
.hero__sub {
  position: relative;
  z-index: 1;
  min-height: 1.6em;
  margin: 15px 0 0;
  color: var(--muted);
  font-size: 13.5px;
}
.tabs {
  position: relative;
  z-index: 1;
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 24px;
  padding: 4px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
.tab {
  appearance: none;
  border: 0;
  border-radius: 999px;
  padding: 9px 18px;
  background: transparent;
  color: var(--muted);
  font-family: var(--sans);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: .02em;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color .2s, background-color .25s, box-shadow .25s, transform .2s var(--ease);
}
.tab:hover { color: var(--ink); transform: translateY(-1px); }
.tab.is-active {
  color: #fff;
  background: var(--grad);
  box-shadow: 0 8px 20px -8px rgba(108, 92, 231, .85);
}
.now {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 240px;
  padding: clamp(20px, 2.4vw, 26px);
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--surface);
  -webkit-backdrop-filter: blur(18px);
  backdrop-filter: blur(18px);
  box-shadow: var(--shadow);
}
.now::before {
  content: "";
  position: absolute;
  top: -44%;
  right: -26%;
  width: 72%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--grad-soft);
  filter: blur(18px);
  opacity: .95;
  pointer-events: none;
}
.now__head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 9px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .15em;
  text-transform: uppercase;
  color: var(--muted);
}
.now__state {
  margin-left: auto;
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid var(--line);
  font-size: 9px;
  letter-spacing: .1em;
  color: var(--faint);
  white-space: nowrap;
}
.now__state.is-live {
  color: var(--accent-3);
  border-color: var(--accent-3);
  border-color: color-mix(in srgb, var(--accent-3) 42%, transparent);
}
.eq {
  display: inline-flex;
  align-items: flex-end;
  gap: 2.5px;
  height: 15px;
}
.eq i {
  display: block;
  width: 3px;
  height: 100%;
  border-radius: 2px;
  background: var(--bar-grad);
  transform-origin: bottom;
  animation: eq 1.05s ease-in-out infinite alternate;
}
.eq i:nth-child(1) { height: 55%; animation-delay: -.05s; }
.eq i:nth-child(2) { height: 92%; animation-delay: -.35s; }
.eq i:nth-child(3) { height: 42%; animation-delay: -.6s; }
.eq i:nth-child(4) { height: 78%; animation-delay: -.2s; }
.eq i:nth-child(5) { height: 60%; animation-delay: -.5s; }
.eq.is-paused i { animation-play-state: paused; opacity: .45; }
.now__body {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 18px;
  margin: auto 0;
  padding-top: 18px;
}
.now__meta { flex: 1; min-width: 0; }
.now__title {
  font-size: 20px;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -.01em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-wrap: balance;
}
.now__artist {
  margin-top: 4px;
  color: var(--muted);
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.now__progress {
  position: relative;
  height: 6px;
  margin-top: 16px;
  border-radius: 999px;
  background: var(--line);
  overflow: hidden;
}
.now__progress span {
  display: block;
  height: 100%;
  width: 100%;
  border-radius: inherit;
  background: var(--grad);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform .9s linear;
}
.now__times {
  display: flex;
  justify-content: space-between;
  margin-top: 7px;
  color: var(--faint);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .04em;
  font-variant-numeric: tabular-nums;
}
.now__idle {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: auto 0;
  padding-top: 18px;
  color: var(--muted);
}
.now__idle strong { display: block; font-size: 20px; font-weight: 700; color: var(--ink-2); }
.now__idle small {
  display: block;
  margin-top: 3px;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .16em;
  color: var(--faint);
}
.now__idle p { margin: 0; font-size: 12.5px; }
.metrics {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;
}
.stat {
  min-width: 0;
  padding: 15px 15px 14px;
  border-radius: 18px;
  border: 1px solid var(--line);
  background: var(--surface);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  transition: transform .25s var(--ease), border-color .25s, background-color .25s, box-shadow .25s;
}
.stat:hover {
  transform: translateY(-3px);
  border-color: var(--line-strong);
  background: var(--surface-2);
  box-shadow: var(--shadow);
}
.stat__top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.stat__label {
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--muted);
  white-space: nowrap;
}
.stat__icon {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  flex: 0 0 auto;
  border-radius: 9px;
  background: var(--grad-soft);
  color: var(--accent);
}
.stat__icon svg { width: 14px; height: 14px; }
.stat__value {
  margin-top: 11px;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -.02em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.stat__note {
  margin-top: 4px;
  color: var(--faint);
  font-size: 10.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.panel {
  position: relative;
  margin-top: 16px;
  padding: clamp(18px, 2.4vw, 28px);
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--surface);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  box-shadow: var(--shadow);
}
.panel__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}
.panel__kicker {
  margin: 0 0 4px;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--accent);
}
.panel__head h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -.01em;
  text-wrap: balance;
}
.panel__note {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .05em;
  color: var(--faint);
  text-align: right;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.chart {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 5px;
  height: 236px;
  margin: 4px 0 28px;
  border-bottom: 1px solid var(--line-strong);
  background-image: linear-gradient(to top, var(--line) 1px, transparent 1px);
  background-size: 100% 25%;
  background-position: 0 100%;
}
.chart__avg {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 0;
  border-top: 1px dashed var(--line-strong);
  pointer-events: none;
}
.chart.is-static .bar__fill { animation: none; }
.chart.is-empty { height: 168px; border-bottom-color: var(--line); background-image: none; }
.chart__empty {
  width: 100%;
  align-self: center;
  text-align: center;
  color: var(--muted);
  font-size: 13px;
}
.bar {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
}
.bar__fill {
  display: block;
  width: 100%;
  height: var(--h);
  min-height: 3px;
  border-radius: 6px 6px 3px 3px;
  background: var(--bar-grad);
  opacity: .34;
  transform-origin: bottom;
  animation: grow .75s var(--ease) both;
  animation-delay: calc(var(--i) * 14ms);
  transition: opacity .2s, filter .2s, box-shadow .2s;
}
.bar.is-in-range .bar__fill { opacity: .72; }
.bar.is-today .bar__fill { opacity: 1; box-shadow: 0 0 22px -3px var(--accent-2); }
.bar:hover .bar__fill { opacity: 1; filter: brightness(1.1); }
.bar::after {
  content: attr(data-tip);
  position: absolute;
  left: 50%;
  bottom: calc(var(--h) + 12px);
  z-index: 8;
  padding: 6px 9px;
  border-radius: 8px;
  background: var(--ink);
  color: var(--bg);
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .01em;
  white-space: nowrap;
  opacity: 0;
  transform: translate(-50%, 6px);
  transition: opacity .16s, transform .16s var(--ease);
  pointer-events: none;
  box-shadow: 0 10px 26px -12px rgba(0, 0, 0, .5);
}
.bar:hover::after { opacity: 1; transform: translate(-50%, 0); }
.bar__label {
  position: absolute;
  top: calc(100% + 9px);
  left: 50%;
  transform: translateX(-50%);
  color: var(--faint);
  font-family: var(--mono);
  font-size: 8.5px;
  letter-spacing: .02em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.grid2 {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.16fr);
  gap: 16px;
  align-items: stretch;
}
.grid2 .panel { margin-top: 0; }
.row {
  display: grid;
  align-items: center;
  gap: 13px;
  padding: 10px 8px;
  border-radius: 12px;
  transition: background-color .18s, transform .18s var(--ease);
}
.row:hover { background: var(--surface-2); transform: translateX(2px); }
.row.is-new { animation: rise .5s var(--ease) both; animation-delay: var(--d, 0ms); }
.artist-row, .track-row { grid-template-columns: 26px 46px minmax(0, 1fr) auto; }
.rank {
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--muted);
  font-family: var(--mono);
  font-size: 9.5px;
  font-variant-numeric: tabular-nums;
}
.rank.is-top {
  border-color: transparent;
  background: var(--grad);
  color: #fff;
  box-shadow: 0 6px 14px -6px rgba(108, 92, 231, .8);
}
.row__main { min-width: 0; }
.row__name {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.row__sub {
  margin-top: 2px;
  color: var(--muted);
  font-size: 11.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.meter {
  display: block;
  height: 4px;
  margin-top: 8px;
  border-radius: 999px;
  background: var(--line);
  overflow: hidden;
}
.meter span {
  display: block;
  height: 100%;
  width: var(--w);
  border-radius: inherit;
  background: var(--grad);
  opacity: .9;
}
.row__time {
  text-align: right;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.row__time strong { display: block; font-size: 12.5px; font-weight: 600; color: var(--ink-2); }
.row__time span { display: block; margin-top: 2px; font-family: var(--mono); font-size: 9.5px; color: var(--faint); }
.recent {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 24px;
}
.recent-row { grid-template-columns: 82px 40px minmax(0, 1fr) auto; }
.recent-row__when {
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .03em;
  color: var(--faint);
  white-space: nowrap;
}
.recent-row__date {
  font-family: var(--mono);
  font-size: 9px;
  color: var(--faint);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.cover {
  position: relative;
  display: inline-grid;
  place-items: center;
  overflow: hidden;
  flex: 0 0 auto;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--grad-soft);
  color: var(--muted);
  font-weight: 700;
  line-height: 1;
}
.cover b { position: relative; z-index: 0; }
.cover img { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; object-fit: cover; }
.cover--lg { width: 104px; height: 104px; border-radius: 20px; font-size: 30px; box-shadow: 0 18px 40px -16px rgba(0, 0, 0, .5); }
.cover--sm { width: 46px; height: 46px; border-radius: 12px; font-size: 15px; }
.cover--xs { width: 40px; height: 40px; border-radius: 11px; font-size: 13px; }
.cover--round { border-radius: 50%; }
.empty {
  padding: 24px 8px;
  color: var(--muted);
  font-size: 13px;
}
.footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 24px;
  padding: 4px 6px;
  color: var(--faint);
  font-size: 11px;
}
.footer__left { display: flex; align-items: center; gap: 10px; min-width: 0; }
.footer__mark {
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  flex: 0 0 auto;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--surface);
  font-family: var(--mono);
  font-size: 9.5px;
  color: var(--muted);
}
.footer__right { display: flex; align-items: center; flex-wrap: wrap; gap: 14px; }
.ghost {
  appearance: none;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  padding: 6px 12px;
  color: var(--muted);
  font-family: var(--sans);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color .2s, background-color .2s, border-color .2s, transform .2s var(--ease);
}
.ghost:hover { color: var(--ink); border-color: var(--line-strong); background: var(--surface-2); transform: translateY(-1px); }
.ghost:active { transform: translateY(0) scale(.98); }
.toggle {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  user-select: none;
}
.toggle input {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--accent);
  cursor: pointer;
}
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.js .panel {
  opacity: 0;
  transform: translateY(16px);
}
.js .panel.is-in {
  opacity: 1;
  transform: none;
  transition: opacity .7s var(--ease), transform .7s var(--ease);
}
@keyframes rise { from { opacity: 0; transform: translateY(9px); } to { opacity: 1; transform: translateY(0); } }
@keyframes grow { from { transform: scaleY(.03); } to { transform: scaleY(1); } }
@keyframes ping {
  0% { transform: scale(1); opacity: .55; }
  70%, 100% { transform: scale(3.4); opacity: 0; }
}
@keyframes eq { from { transform: scaleY(.3); } to { transform: scaleY(1); } }
@keyframes drift-a { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(7vmax, 6vmax, 0) scale(1.14); } }
@keyframes drift-b { from { transform: translate3d(0, 0, 0) scale(1.06); } to { transform: translate3d(-6vmax, 7vmax, 0) scale(.94); } }
@keyframes drift-c { from { transform: translate3d(0, 0, 0) scale(.96); } to { transform: translate3d(5vmax, -6vmax, 0) scale(1.1); } }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
  .aurora span { animation: none; }
  .js .panel { opacity: 1; transform: none; }
}
@media (max-width: 1080px) {
  .hero { grid-template-columns: 1fr; }
  .now { min-height: 0; }
  .now__body, .now__idle { padding-top: 20px; }
  .metrics { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .grid2 { grid-template-columns: 1fr; }
  .grid2 .panel { margin-top: 16px; }
  .brand__sub { display: none; }
}
@media (max-width: 720px) {
  .shell { padding: 18px 16px 40px; }
  .brand__mark { width: 42px; height: 42px; }
  .datepill { padding: 7px 11px; font-size: 10px; }
  .hero { margin-top: 2px; }
  .hero__time { font-size: clamp(52px, 15.5vw, 84px); }
  .metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .stat__value { font-size: 21px; }
  .chart { height: 180px; gap: 3px; }
  .bar__label { display: none; }
  .recent { grid-template-columns: 1fr; }
  .recent-row { grid-template-columns: 72px 40px minmax(0, 1fr); }
  .recent-row__date { display: none; }
  .panel__head { align-items: flex-start; flex-direction: column; gap: 6px; }
  .panel__note { text-align: left; }
}
@media (max-width: 440px) {
  .hero__time { font-size: 50px; }
  .tabs { display: flex; width: 100%; }
  .tab { flex: 1; padding: 9px 6px; }
  .cover--lg { width: 84px; height: 84px; border-radius: 16px; font-size: 26px; }
  .now__title { font-size: 18px; }
  .artist-row, .track-row { grid-template-columns: 24px minmax(0, 1fr) auto; }
  .artist-row .cover, .track-row .cover { display: none; }
  .recent-row { grid-template-columns: 66px minmax(0, 1fr); }
  .recent-row .cover { display: none; }
  .brand__sub { display: none; }
}

/* ---------- multi-page navigation ---------- */
a.brand { color: inherit; text-decoration: none; border-radius: 16px; }
a.brand:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
.mainnav {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 4px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}
.navlink {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 13px;
  border-radius: 999px;
  color: var(--muted);
  text-decoration: none;
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color .2s, background-color .25s, transform .2s var(--ease);
}
.navlink svg { width: 15px; height: 15px; opacity: .78; }
.navlink:hover { color: var(--ink); background: var(--surface-2); transform: translateY(-1px); }
.navlink.is-active {
  color: #fff;
  background: var(--grad);
  box-shadow: 0 8px 20px -10px rgba(108, 92, 231, .9);
}
.navlink.is-active svg { opacity: 1; }
.bottomnav { display: none; }
@media (max-width: 900px) {
  .mainnav { display: none; }
  .bottomnav {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    display: flex;
    align-items: stretch;
    gap: 2px;
    padding: 7px 10px calc(7px + env(safe-area-inset-bottom));
    background: var(--bg);
    background: color-mix(in srgb, var(--bg) 93%, transparent);
    -webkit-backdrop-filter: blur(20px);
    backdrop-filter: blur(20px);
    border-top: 1px solid var(--line);
  }
  .bnav__item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 6px 4px;
    border-radius: 12px;
    color: var(--muted);
    text-decoration: none;
    font-size: 10px;
    font-weight: 600;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition: color .2s, background-color .2s;
  }
  .bnav__item svg { width: 19px; height: 19px; }
  .bnav__item.is-active { color: var(--accent); background: var(--surface-2); }
  .shell { padding-bottom: calc(84px + env(safe-area-inset-bottom)); }
}

/* ---------- page headings ---------- */
.page-head {
  padding: 2px 2px 18px;
  border-bottom: 1px solid var(--line);
}
.page-head h1 {
  margin: 6px 0 0;
  font-size: clamp(34px, 5vw, 52px);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -.035em;
  text-wrap: balance;
}
.page-sub {
  margin: 9px 0 0;
  color: var(--muted);
  font-size: 13.5px;
}
.page-head .tabs { margin-top: 20px; }
main { animation: page-in .45s var(--ease) both; }
@keyframes page-in {
  from { opacity: 0; transform: translateY(9px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ---------- toolbar ---------- */
.toolbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}
.search {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 240px;
  max-width: 430px;
  height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  transition: border-color .2s, background-color .2s, box-shadow .2s;
}
.search:focus-within {
  border-color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 65%, transparent);
  background: var(--surface-2);
  box-shadow: 0 0 0 3px var(--accent-soft);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 14%, transparent);
}
.search svg { flex: none; width: 16px; height: 16px; color: var(--faint); }
.search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 13.5px;
}
.search input::placeholder { color: var(--faint); }
.sort {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 44px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  font-size: 11.5px;
  white-space: nowrap;
}
.sort select {
  appearance: auto;
  border: 0;
  border-radius: 8px;
  padding: 4px 6px;
  background-color: var(--surface-2);
  color: var(--ink);
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.toolbar__count, .toolbar__hint {
  margin-left: auto;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .04em;
  color: var(--faint);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

/* ---------- links inside rows ---------- */
a.row { color: inherit; text-decoration: none; }
a.row:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.row__chev {
  justify-self: end;
  color: var(--faint);
  font-size: 17px;
  line-height: 1;
  opacity: .55;
  transition: transform .2s var(--ease), color .2s, opacity .2s;
}
a.row:hover .row__chev { color: var(--accent); opacity: 1; transform: translateX(3px); }
.artist-row, .track-row { grid-template-columns: 26px 46px minmax(0, 1fr) auto 16px; }
.recent-row { grid-template-columns: 82px 40px minmax(0, 1fr) auto 16px; }
.recent-row--grouped { grid-template-columns: 56px 40px minmax(0, 1fr) auto 16px; }
.recent--single { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 28px; }
.rank-row { grid-template-columns: 30px 46px minmax(0, 1fr) auto 16px; }
.list .row:last-child { border-bottom: 0; }

/* ---------- podium ---------- */
.podium {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 18px;
}
.podium__item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
  min-width: 0;
  overflow: hidden;
  padding: 18px;
  border-radius: 20px;
  border: 1px solid var(--line);
  background: var(--surface);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  box-shadow: var(--shadow);
  color: inherit;
  text-decoration: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: transform .25s var(--ease), border-color .25s, background-color .25s, box-shadow .25s;
}
.podium__item:hover {
  transform: translateY(-4px);
  border-color: var(--line-strong);
  background: var(--surface-2);
  box-shadow: 0 26px 60px -30px rgba(23, 20, 31, .5);
}
.podium__item:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.podium__item.is-first {
  border-color: var(--line-strong);
  border-color: color-mix(in srgb, var(--accent) 42%, transparent);
  background: var(--surface-2);
}
.podium__item.is-first::before {
  content: "";
  position: absolute;
  top: -42%;
  right: -26%;
  width: 64%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--grad-soft);
  filter: blur(18px);
  pointer-events: none;
}
.podium__item.is-new { animation: rise .5s var(--ease) both; animation-delay: var(--d, 0ms); }
.podium__rank {
  position: relative;
  z-index: 1;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .12em;
  color: var(--accent);
}
.podium__item .cover { position: relative; z-index: 1; }
.podium__item .cover--lg { width: 84px; height: 84px; border-radius: 18px; font-size: 25px; }
.podium__item .cover--round, .cover--xl.cover--round { border-radius: 50%; }
.podium__name {
  position: relative;
  z-index: 1;
  min-width: 0;
  width: 100%;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-wrap: balance;
}
.podium__sub {
  position: relative;
  z-index: 1;
  width: 100%;
  color: var(--muted);
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.podium__meta {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-top: auto;
  padding-top: 4px;
  font-variant-numeric: tabular-nums;
}
.podium__meta b { font-size: 13px; font-weight: 700; }
.podium__meta span { font-family: var(--mono); font-size: 10px; color: var(--faint); }
@media (max-width: 720px) {
  .podium {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    margin-inline: -16px;
    padding: 0 16px 10px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }
  .podium::-webkit-scrollbar { display: none; }
  .podium__item { flex: 0 0 74vw; scroll-snap-align: start; }
}

/* ---------- recent groups ---------- */
#groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 30px;
  align-items: start;
}
#groups > .group { margin-top: 0; }
.group { margin-top: 24px; }
.group:first-child { margin-top: 6px; }
.group__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 0 6px 8px;
  border-bottom: 1px solid var(--line);
}
.group__date { font-size: 15px; font-weight: 700; }
.group__sub {
  margin-left: 8px;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .04em;
  color: var(--faint);
}
.group__meta { display: inline-flex; align-items: center; gap: 12px; white-space: nowrap; }
.group__count { font-family: var(--mono); font-size: 10px; color: var(--faint); }
.group__link {
  color: var(--accent);
  text-decoration: none;
  font-size: 11px;
  font-weight: 600;
}
.group__link:hover { text-decoration: underline; }

/* ---------- detail pages ---------- */
.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 4px 2px 18px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .04em;
  color: var(--faint);
}
.crumbs a { color: var(--muted); text-decoration: none; }
.crumbs a:hover { color: var(--accent); }
.crumbs [aria-current="page"] { color: var(--ink-2); }
.detail-hero { display: flex; align-items: center; gap: clamp(18px, 3vw, 32px); }
.detail-copy { min-width: 0; }
.detail-title {
  margin: 6px 0 0;
  font-size: clamp(26px, 4vw, 40px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -.03em;
  text-wrap: balance;
}
.detail-sub { margin: 9px 0 0; color: var(--muted); font-size: 13.5px; }
.detail-sub a { color: var(--accent); text-decoration: none; }
.detail-sub a:hover { text-decoration: underline; }
.detail-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 30px;
  margin-top: 18px;
}
.detail-stats div { min-width: 86px; }
.detail-stats span {
  display: block;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--faint);
}
.detail-stats strong {
  display: block;
  margin-top: 3px;
  font-size: 18px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
.cover--xl {
  width: 148px;
  height: 148px;
  border-radius: 26px;
  font-size: 40px;
  box-shadow: 0 22px 50px -20px rgba(0, 0, 0, .5);
}
.detail-section { margin-top: 16px; }
.detail-section .panel__head { margin-bottom: 12px; }
.detail-empty { padding: 22px 8px; color: var(--muted); font-size: 13px; }
.detail-empty a { color: var(--accent); }
.spark {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 128px;
  border-bottom: 1px solid var(--line-strong);
}
.spark__bar { display: flex; align-items: flex-end; flex: 1 1 0; min-width: 0; height: 100%; }
.spark__bar i {
  display: block;
  width: 100%;
  height: var(--h);
  min-height: 2px;
  border-radius: 4px 4px 2px 2px;
  background: var(--bar-grad);
  opacity: .45;
  transform-origin: bottom;
  animation: grow .7s var(--ease) both;
  animation-delay: calc(var(--i) * 12ms);
}
.spark__bar.is-peak i { opacity: 1; box-shadow: 0 0 18px -3px var(--accent-2); }
.spark.no-anim .spark__bar i { animation: none; }
.spark__labels {
  display: flex;
  justify-content: space-between;
  margin-top: 6px;
  font-family: var(--mono);
  font-size: 9px;
  color: var(--faint);
}
.daynav { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 16px; }
.daynav a, .daynav span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  font-size: 11.5px;
  font-weight: 600;
  text-decoration: none;
  transition: color .2s, border-color .2s, background-color .2s;
}
.daynav a:hover { color: var(--ink); border-color: var(--line-strong); background: var(--surface-2); }
.daynav span { opacity: .45; }
.now__open {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 9px;
  color: var(--accent);
  text-decoration: none;
  font-size: 12px;
  font-weight: 600;
}
.now__open:hover { text-decoration: underline; }
.ghost:disabled { opacity: .55; cursor: progress; }
.empty a { color: var(--accent); }
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 720px) {
  .toolbar__count, .toolbar__hint { margin-left: auto; width: auto; }
  .detail-hero { align-items: flex-start; }
}
@media (max-width: 560px) {
  .cover--xl { width: 100px; height: 100px; border-radius: 20px; font-size: 30px; }
  .detail-title { font-size: 24px; }
  .detail-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 22px; }
  .detail-stats strong { font-size: 16px; }
  .spark { height: 96px; }
  .crumbs { padding-bottom: 14px; }
}
@media (max-width: 440px) {
  .rank-row { grid-template-columns: 24px minmax(0, 1fr) auto 14px; }
  .rank-row .cover { display: none; }
  .recent-row--grouped { grid-template-columns: 50px minmax(0, 1fr) 14px; }
  .recent-row--grouped .cover, .recent-row--grouped .recent-row__date { display: none; }
  .podium__item { flex-basis: 82vw; }
}
@media (max-width: 980px) {
  #groups { grid-template-columns: 1fr; }
}
@media (max-width: 720px) {
  .recent-row { grid-template-columns: 72px 40px minmax(0, 1fr) 14px; }
  .recent-row--grouped { grid-template-columns: 56px 40px minmax(0, 1fr) 14px; }
  .recent--single { grid-template-columns: 1fr; }
}
@media (max-width: 440px) {
  .artist-row, .track-row { grid-template-columns: 24px minmax(0, 1fr) auto 14px; }
  .recent-row { grid-template-columns: 66px minmax(0, 1fr) 14px; }
  .recent-row--grouped { grid-template-columns: 50px minmax(0, 1fr) 14px; }
}
a.bar { color: inherit; text-decoration: none; }
a.bar:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 5px; }
.panel__side { display: flex; align-items: baseline; gap: 14px; margin-left: auto; }
.more { color: var(--accent); text-decoration: none; font-size: 11px; font-weight: 600; white-space: nowrap; }
.more:hover { text-decoration: underline; }
@media (max-width: 720px) {
  .panel__side { margin-left: 0; gap: 10px; }
}
.album-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.album-grid .empty { grid-column: 1 / -1; }
.album-card {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 10px;
  border-radius: 14px;
  border: 1px solid transparent;
  color: inherit;
  text-decoration: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color .18s, border-color .18s, transform .18s var(--ease);
}
.album-card:hover { background: var(--surface-2); border-color: var(--line); transform: translateY(-1px); }
.album-card:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.album-card .cover { width: 52px; height: 52px; border-radius: 12px; font-size: 16px; }
.album-card__main { min-width: 0; flex: 1; }
.album-card__name { font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.album-card__artist { margin-top: 2px; color: var(--muted); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.album-card__meta { margin-top: 3px; color: var(--faint); font-family: var(--mono); font-size: 9.5px; font-variant-numeric: tabular-nums; }
@media (max-width: 720px) {
  .album-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 440px) {
  .album-grid { grid-template-columns: 1fr; }
}

/* ---------- lyrics ---------- */
.lyrics-panel { overflow: hidden; }
.lyrics-tools { display: flex; align-items: center; gap: 14px; margin-left: auto; flex-wrap: wrap; }
.lyrics {
  position: relative;
  max-height: 460px;
  overflow-y: auto;
  padding: 30px clamp(8px, 4vw, 48px);
  scroll-behavior: smooth;
  scrollbar-width: thin;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 30px, #000 calc(100% - 30px), transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0, #000 30px, #000 calc(100% - 30px), transparent 100%);
}
.lyric-line {
  margin: 0;
  padding: 10px 0;
  text-align: center;
  color: var(--muted);
  transition: color .35s, transform .35s, opacity .35s;
}
.lyric-line__text {
  display: block;
  font-family: var(--serif);
  font-size: clamp(15px, 1.9vw, 20px);
  font-weight: 500;
  line-height: 1.55;
  letter-spacing: .01em;
  text-wrap: pretty;
}
.lyric-line__trans {
  display: block;
  margin-top: 4px;
  color: var(--faint);
  font-family: var(--sans);
  font-size: 12px;
  line-height: 1.4;
}
.lyric-line.is-current { color: var(--ink); transform: scale(1.025); }
.lyric-line.is-current .lyric-line__text {
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: var(--accent);
  font-weight: 700;
}
.lyric-line.is-current .lyric-line__trans { color: var(--accent); opacity: .9; }
.lyrics.is-hide-trans .lyric-line__trans { display: none; }
.lyrics-empty { padding: 34px 10px; text-align: center; color: var(--muted); font-size: 13.5px; line-height: 1.8; }
.lyrics-empty strong { display: block; margin-bottom: 4px; color: var(--ink-2); font-family: var(--serif); font-size: 18px; }
.lyrics-meta { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 6px; color: var(--faint); font-family: var(--mono); font-size: 9.5px; letter-spacing: .08em; }
@media (max-width: 720px) {
  .lyrics-tools { margin-left: 0; gap: 12px; }
  .lyrics { max-height: 380px; padding: 24px 6px; }
  .lyric-line__text { font-size: 15.5px; }
}
@media (max-width: 440px) {
  .lyrics { max-height: 340px; }
  .lyric-line { padding: 8px 0; }
}`;

const APP = `(function () {
  "use strict";

  var DATA = null;
  var REFRESH = 0;
  var page = "dashboard";
  var active = "today";
  var query = "";
  var statsSeq = 0;
  var INDEX = null;
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var numFmt = new Intl.NumberFormat("zh-CN");
  var shortDate = new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric" });
  var longDate = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric" });
  var dayStamp = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "short" });
  var clockFmt = new Intl.DateTimeFormat("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false });
  var chromeFmt = new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z"></path></svg>';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function initial(name) {
    var s = String(name || "?").trim();
    if (!s) return "?";
    var m = s.match(/[A-Za-z0-9]/);
    return (m ? m[0] : s.charAt(0)).toUpperCase();
  }
  function fmtNum(n) { return numFmt.format(Math.round(Number(n) || 0)); }
  function fmtDuration(ms) {
    ms = Math.max(0, Math.round(Number(ms) || 0));
    var h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000), s = Math.floor(ms % 60000 / 1000);
    if (h > 0) return h + " 小时 " + pad(m) + " 分";
    if (m > 0) return m + " 分 " + pad(s) + " 秒";
    return s + " 秒";
  }
  function fmtCompact(ms) {
    ms = Math.max(0, Math.round(Number(ms) || 0));
    var h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000), s = Math.floor(ms % 60000 / 1000);
    if (h > 0) return h + "h " + pad(m) + "m";
    if (m > 0) return m + "m " + pad(s) + "s";
    return s + "s";
  }
  function fmtHero(ms) {
    ms = Math.max(0, Math.round(Number(ms) || 0));
    var h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000), s = Math.floor(ms % 60000 / 1000);
    if (h > 0) return h + '<span class="unit">h</span> ' + pad(m) + '<span class="unit">m</span>';
    if (m > 0) return m + '<span class="unit">m</span> ' + pad(s) + '<span class="unit">s</span>';
    return s + '<span class="unit">s</span>';
  }
  function parseDate(key) {
    var p = String(key || "").split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function dateKeyFromMs(ms) {
    var d = new Date(Number(ms) || 0);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function fmtClock(ms) { return clockFmt.format(new Date(Number(ms) || 0)); }
  function fmtClockMs(ms) {
    ms = Math.max(0, Math.round(Number(ms) || 0));
    var m = Math.floor(ms / 60000), s = Math.floor(ms % 60000 / 1000);
    return m + ":" + pad(s);
  }
  function timeAgo(at) {
    var diff = Date.now() - Number(at || 0);
    if (!at) return "—";
    if (diff < 60000) return "刚刚";
    if (diff < 3600000) return Math.floor(diff / 60000) + " 分钟前";
    if (diff < 86400000) return Math.floor(diff / 3600000) + " 小时前";
    if (diff < 172800000) return "昨天";
    if (diff < 604800000) return Math.floor(diff / 86400000) + " 天前";
    return shortDate.format(new Date(Number(at) || 0));
  }
  function cover(url, name, cls, size, eager) {
    size = size || 46;
    var html = '<span class="cover ' + (cls || "") + '"><b>' + esc(initial(name)) + "</b>";
    if (url) html += '<img src="' + esc(url) + '" alt="" width="' + size + '" height="' + size + '" loading="' + (eager ? "eager" : "lazy") + '"' + (eager ? ' fetchpriority="high"' : "") + ' decoding="async" onerror="this.remove()">';
    return html + "</span>";
  }
  function eqIcon(paused) {
    return '<span class="eq' + (paused ? " is-paused" : "") + '" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
  }
  function detailHref(kind, pid) {
    return "detail.html?type=" + encodeURIComponent(kind) + "&key=" + encodeURIComponent(pid || "");
  }
  function dayHref(date) {
    return "detail.html?type=day&date=" + encodeURIComponent(date || "");
  }
  function setText(sel, text) {
    var el = $(sel);
    if (el) el.textContent = text;
  }
  function currentRange() {
    return DATA.ranges[active] || DATA.ranges.today || {};
  }
  function rangeStart(range) {
    if (range === "today") return DATA.today;
    if (range === "week") return DATA.weekStart;
    if (range === "month") return DATA.monthStart;
    return DATA.firstDate || "0000-00-00";
  }
  function artistNames(value) {
    return String(value || "").split(" / ").map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function sameArtist(value, name) {
    return artistNames(value).indexOf(name) >= 0;
  }

  /* ---------- theme & storage ---------- */
  function readStore(k, d) {
    try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; }
  }
  function writeStore(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0a0910" : "#f4f2fb");
    var b = document.getElementById("themeBtn");
    if (b) {
      b.innerHTML = t === "dark" ? SUN : MOON;
      b.setAttribute("aria-label", t === "dark" ? "切换到浅色模式" : "切换到深色模式");
      b.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
    }
  }
  var theme = "light";
  function setupTheme() {
    theme = readStore("lt.theme", "");
    if (theme !== "dark" && theme !== "light") {
      theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(theme);
    var btn = document.getElementById("themeBtn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      writeStore("lt.theme", theme);
      applyTheme(theme);
    });
  }

  /* ---------- data loading ---------- */
  function loadStats(done) {
    var seq = ++statsSeq;
    var old = document.getElementById("stats-script");
    if (old) old.remove();
    var s = document.createElement("script");
    s.id = "stats-script";
    s.src = "stats.js?t=" + Date.now();
    s.onload = function () { if (seq === statsSeq) done(window.__LT_DATA__ || null); };
    s.onerror = function () { if (seq === statsSeq) done(null); };
    document.head.appendChild(s);
  }

  /* ---------- index ---------- */
  function buildIndex() {
    INDEX = { tracks: {}, artists: {}, albums: {}, trackRank: {}, artistRank: {}, albumRank: {}, artistsByName: {}, days: {} };
    var all = DATA.ranges && DATA.ranges.all ? DATA.ranges.all : {};
    (all.tracks || []).forEach(function (t, i) {
      if (!INDEX.tracks[t.pid]) INDEX.tracks[t.pid] = t;
      if (!INDEX.trackRank[t.pid]) INDEX.trackRank[t.pid] = i + 1;
    });
    (all.artists || []).forEach(function (a, i) {
      if (!INDEX.artists[a.pid]) INDEX.artists[a.pid] = a;
      if (!INDEX.artistRank[a.pid]) INDEX.artistRank[a.pid] = i + 1;
      if (a.name && !INDEX.artistsByName[a.name]) INDEX.artistsByName[a.name] = a;
    });
    (all.albums || []).forEach(function (a, i) {
      if (!INDEX.albums[a.pid]) INDEX.albums[a.pid] = a;
      if (!INDEX.albumRank[a.pid]) INDEX.albumRank[a.pid] = i + 1;
    });
    ["today", "week", "month"].forEach(function (k) {
      var r = DATA.ranges[k];
      if (!r) return;
      (r.tracks || []).forEach(function (t) { if (!INDEX.tracks[t.pid]) INDEX.tracks[t.pid] = t; });
      (r.artists || []).forEach(function (a) { if (!INDEX.artists[a.pid]) INDEX.artists[a.pid] = a; });
      (r.albums || []).forEach(function (a) { if (!INDEX.albums[a.pid]) INDEX.albums[a.pid] = a; });
    });
    (DATA.days || []).forEach(function (d) {
      INDEX.days[d.date] = d;
      (d.tracks || []).forEach(function (t) { if (!INDEX.tracks[t.pid]) INDEX.tracks[t.pid] = t; });
      (d.artists || []).forEach(function (a) { if (!INDEX.artists[a.pid]) INDEX.artists[a.pid] = a; });
      (d.albums || []).forEach(function (a) { if (!INDEX.albums[a.pid]) INDEX.albums[a.pid] = a; });
    });
    ((all.recent) || []).forEach(function (r) { if (!INDEX.tracks[r.pid]) INDEX.tracks[r.pid] = r; });
  }
  function findTrackItem(pid) { return INDEX && INDEX.tracks[pid] ? INDEX.tracks[pid] : null; }
  function findArtistItem(pid) { return INDEX && INDEX.artists[pid] ? INDEX.artists[pid] : null; }
  function findAlbumItem(pid) { return INDEX && INDEX.albums[pid] ? INDEX.albums[pid] : null; }
  function findDay(date) { return INDEX && INDEX.days[date] ? INDEX.days[date] : null; }
  function trackRank(pid) { return INDEX && INDEX.trackRank[pid] ? INDEX.trackRank[pid] : 0; }
  function artistRank(pid) { return INDEX && INDEX.artistRank[pid] ? INDEX.artistRank[pid] : 0; }
  function albumRank(pid) { return INDEX && INDEX.albumRank[pid] ? INDEX.albumRank[pid] : 0; }

  /* ---------- chrome ---------- */
  function renderChrome() {
    if (!DATA) return;
    var generated = new Date(Number(DATA.generatedAt) || Date.now());
    setText("#generated", "最后更新 " + chromeFmt.format(generated));
    var today = parseDate(DATA.today);
    setText("#todayLabel", isNaN(today.getTime()) ? (DATA.today || "—") : dayStamp.format(today));
  }
  function setTitle(t) { document.title = t ? t + " · 聆听档案" : "聆听档案"; }
  function markNav(key) {
    $$(".mainnav a, .bottomnav a").forEach(function (a) {
      var on = a.getAttribute("data-nav") === key;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  /* ---------- range tabs ---------- */
  function setupRange() {
    var def = document.body.getAttribute("data-range-default") || "today";
    var hash = "";
    try { hash = String(location.hash || "").replace(/^#/, ""); } catch (e) {}
    if (hash && DATA.ranges[hash]) { active = hash; return; }
    var saved = "";
    try { saved = sessionStorage.getItem("lt.range") || ""; } catch (e) {}
    active = saved && DATA.ranges[saved] ? saved : def;
    if (!DATA.ranges[active]) active = "today";
  }
  function renderTabs() {
    var box = document.getElementById("tabs");
    if (!box) return;
    var labels = ["today", "week", "month", "all"];
    box.innerHTML = labels.map(function (k) {
      var r = DATA.ranges[k];
      if (!r) return "";
      return '<button class="tab' + (k === active ? " is-active" : "") + '" data-range="' + k + '" aria-pressed="' + (k === active) + '" type="button">' + esc(r.label) + "</button>";
    }).join("");
  }
  function bindTabs() {
    var box = document.getElementById("tabs");
    if (!box || box.getAttribute("data-bound") === "1") return;
    box.setAttribute("data-bound", "1");
    box.addEventListener("click", function (event) {
      var b = event.target.closest ? event.target.closest("button[data-range]") : null;
      if (!b) return;
      var k = b.getAttribute("data-range");
      if (!k || k === active) return;
      active = k;
      try { sessionStorage.setItem("lt.range", k); } catch (e) {}
      try { history.replaceState(null, "", "#" + k); } catch (e) {}
      renderTabs();
      var next = box.querySelector('[data-range="' + k + '"]');
      if (next && next.focus) { try { next.focus({ preventScroll: true }); } catch (e2) { next.focus(); } }
      renderPage(true);
    });
  }

  /* ---------- toolbar ---------- */
  function getSort() {
    var el = document.getElementById("sort");
    return el ? el.value : "time";
  }
  function bindToolbar() {
    var search = document.getElementById("search");
    if (search && search.getAttribute("data-bound") !== "1") {
      search.setAttribute("data-bound", "1");
      var searchTimer = 0;
      search.addEventListener("input", function () {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(function () {
          query = search.value;
          renderPage(false);
        }, 140);
      });
    }
    var sort = document.getElementById("sort");
    if (sort && sort.getAttribute("data-bound") !== "1") {
      sort.setAttribute("data-bound", "1");
      sort.addEventListener("change", function () { renderPage(false); });
    }
    if (!window.__ltShortcut) {
      window.__ltShortcut = true;
      document.addEventListener("keydown", function (event) {
        if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
        var tag = String(event.target && event.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select") return;
        var input = document.getElementById("search");
        if (input) { event.preventDefault(); input.focus(); }
      });
    }
  }
  function sortFilter(list, kind) {
    var q = String(query || "").trim().toLowerCase();
    var sort = getSort();
    var arr = (list || []).filter(function (x) {
      if (!q) return true;
      return (String(x.name || "") + " " + String(x.artist || "")).toLowerCase().indexOf(q) >= 0;
    });
    arr.sort(function (a, b) {
      if (sort === "plays") return (b.plays || 0) - (a.plays || 0) || (b.ms || 0) - (a.ms || 0);
      if (sort === "recent") return (b.last || 0) - (a.last || 0) || (b.ms || 0) - (a.ms || 0);
      if (sort === "name") return String(a.name || "").localeCompare(String(b.name || ""), "zh");
      return (b.ms || 0) - (a.ms || 0) || (b.plays || 0) - (a.plays || 0);
    });
    return arr;
  }

  /* ---------- common row builders ---------- */
  function albumSub(item) {
    var sub = item.artist || "未知歌手";
    if (item.trackCount) sub += " · " + item.trackCount + " 首";
    return sub;
  }
  function coverFor(kind, item, cls, size, eager) {
    var coverCls = cls || (kind === "artist" ? "cover--round cover--sm" : "cover--sm");
    return cover(item.cover, item.name, coverCls, size || 46, !!eager);
  }
  function rowLink(kind, item, rank, animate, delay, subOverride) {
    var href = detailHref(kind, item.pid);
    var sub = subOverride || (kind === "artist" ? (item.last ? "最近 " + timeAgo(item.last) : "歌手") : kind === "album" ? albumSub(item) : (item.artist || "未知歌手"));
    return '<a class="row rank-row' + (animate ? " is-new" : "") + '" style="--d:' + (delay || 0) + 'ms" href="' + href + '">' +
      '<span class="rank' + (rank === 1 ? " is-top" : "") + '">' + pad(rank) + "</span>" +
      coverFor(kind, item, kind === "artist" ? "cover--round cover--sm" : "cover--sm", 46) +
      '<div class="row__main"><div class="row__name">' + esc(item.name) + '</div><div class="row__sub">' + esc(sub) + "</div>" +
      (kind === "artist" ? "" : '<span class="meter"><span style="--w:' + meterWidth(item.ms, item._max) + '%"></span></span>') +
      "</div>" +
      '<div class="row__time"><strong>' + esc(fmtCompact(item.ms)) + "</strong><span>" + fmtNum(item.plays) + " 次</span></div>" +
      '<span class="row__chev" aria-hidden="true">›</span></a>';
  }
  function meterWidth(ms, max) { return Math.max(2, Math.round((ms || 0) / (max || 1) * 100)); }
  function podiumCard(kind, item, i, animate) {
    var href = detailHref(kind, item.pid);
    var sub = kind === "artist" ? (item.last ? "最近 " + timeAgo(item.last) : "歌手") : kind === "album" ? albumSub(item) : (item.artist || "未知歌手");
    return '<a class="podium__item' + (i === 0 ? " is-first" : "") + (animate ? " is-new" : "") + '" style="--d:' + (i * 60) + 'ms" href="' + href + '">' +
      '<span class="podium__rank">TOP ' + pad(i + 1) + "</span>" +
      coverFor(kind, item, kind === "artist" ? "cover--lg cover--round" : "cover--lg", 84, true) +
      '<strong class="podium__name">' + esc(item.name) + "</strong>" +
      '<span class="podium__sub">' + esc(sub) + "</span>" +
      '<span class="podium__meta"><b>' + esc(fmtCompact(item.ms)) + '</b><span>' + fmtNum(item.plays) + " 次</span></span></a>";
  }
  function recentRow(item, animate, delay, grouped) {
    return '<a class="row recent-row' + (grouped ? " recent-row--grouped" : "") + (animate ? " is-new" : "") + '" style="--d:' + (delay || 0) + 'ms" href="' + detailHref("song", item.pid) + '">' +
      '<span class="recent-row__when">' + esc(fmtClock(item.at)) + "</span>" +
      cover(item.cover, item.name, "cover--xs", 40) +
      '<div class="row__main"><div class="row__name">' + esc(item.name) + '</div><div class="row__sub">' + esc(item.artist || "未知歌手") + "</div></div>" +
      '<span class="recent-row__date">' + esc(timeAgo(item.at)) + "</span>" +
      '<span class="row__chev" aria-hidden="true">›</span></a>';
  }

  /* ---------- dashboard page ---------- */
  function renderDashboardPage(animate) {
    renderHero(animate);
    renderMetrics();
    renderTopAlbums(animate);
    renderTopArtists(animate);
    renderTopTracks(animate);
    renderTopRecent(animate);
    renderChart(animate);
    renderNow();
  }
  function renderHero(animate) {
    var r = currentRange();
    var ms = r.ms || 0;
    setText("#rangeLabel", r.label || "");
    var sub = "共 " + fmtNum(r.uniqueTracks) + " 首歌 · " + fmtNum(r.albumCount || 0) + " 张专辑 · 完整收听 " + fmtNum(r.plays) + " 次";
    if (active !== "today") sub += " · 日均 " + fmtDuration(r.avgMs);
    setText("#heroSub", ms > 0 ? sub : "还没有记录，播放一首歌，档案就会开始生长。");
    var el = $("#heroTime");
    if (!el) return;
    if (!animate || reduceMotion || !window.requestAnimationFrame) {
      el.innerHTML = fmtHero(ms);
      return;
    }
    var start = performance.now();
    var dur = 700;
    function frame(now) {
      var t = Math.min(1, (now - start) / dur);
      var ease = 1 - Math.pow(1 - t, 3);
      el.innerHTML = fmtHero(ms * ease);
      if (t < 1) requestAnimationFrame(frame);
      else el.innerHTML = fmtHero(ms);
    }
    requestAnimationFrame(frame);
  }
  var ICONS = {
    today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path></svg>',
    week: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M8 3v4M16 3v4M3 10h18M8 14h2M14 14h2M8 17.5h2"></path></svg>',
    month: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M8 3v4M16 3v4M3 10h18"></path><circle cx="9" cy="15" r="1"></circle><circle cx="15" cy="15" r="1"></circle></svg>',
    streak: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s5 4.2 5 9a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5s.7 1.6 2 2C10.6 8.2 12 5.5 12 3z"></path><path d="M12 15.5c1.4 0 2.3 1 2.3 2.2 0 .9-.7 1.8-2.3 2.8-1.6-1-2.3-1.9-2.3-2.8 0-1.2.9-2.2 2.3-2.2z"></path></svg>',
    days: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7.5 12 3l8 4.5-8 4.5-8-4.5z"></path><path d="m4 12 8 4.5 8-4.5M4 16.5 12 21l8-4.5"></path></svg>',
    plays: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"></path><rect x="2.5" y="13" width="4" height="7" rx="1.6"></rect><rect x="17.5" y="13" width="4" height="7" rx="1.6"></rect><path d="M20 20a4 4 0 0 1-4 3h-2"></path></svg>'
  };
  function metric(label, value, note, icon) {
    return '<div class="stat"><div class="stat__top"><span class="stat__label">' + esc(label) +
      '</span><span class="stat__icon" aria-hidden="true">' + icon + "</span></div>" +
      '<div class="stat__value">' + value + '</div><div class="stat__note">' + esc(note) + "</div></div>";
  }
  function renderMetrics() {
    var t = DATA.totals || {};
    var streakNote = t.streak > 0 ? (t.todayMs > 0 ? "连续记录中" : "今天还没听") : "等待开始";
    var box = $("#metrics");
    if (!box) return;
    box.innerHTML =
      metric("今日", fmtCompact(t.todayMs), fmtDuration(t.todayMs), ICONS.today) +
      metric("本周", fmtCompact(t.weekMs), "自周一", ICONS.week) +
      metric("本月", fmtCompact(t.monthMs), "自 1 日", ICONS.month) +
      metric("连续", (t.streak || 0) + " 天", streakNote, ICONS.streak) +
      metric("记录", fmtNum(t.daysWithData || 0) + " 天", "有播放的日期", ICONS.days) +
      metric("完整收听", fmtNum(t.playCount || 0) + " 次", "达到记录条件", ICONS.plays);
  }
  function renderChart(animate) {
    var box = $("#chart");
    if (!box) return;
    var days = DATA.days || [];
    var max = 1, sum = 0;
    days.forEach(function (d) { var v = Number(d.ms) || 0; if (v > max) max = v; sum += v; });
    var avg = days.length ? sum / days.length : 0;
    var start = rangeStart(active);
    box.className = "chart" + (animate ? "" : " is-static");
    if (sum <= 0) {
      box.classList.add("is-empty");
      box.innerHTML = '<div class="chart__empty">还没有记录。播放一首歌，这里会长出第一根柱子。</div>';
      setText("#chartNote", "近 30 天");
      return;
    }
    var html = "";
    if (avg > 0) html += '<div class="chart__avg" style="bottom:' + Math.min(100, avg / max * 100).toFixed(1) + '%"></div>';
    html += days.map(function (d, i) {
      var h = Math.max(d.ms > 0 ? 3 : 1, Math.round(d.ms / max * 100));
      var cls = "bar" + (d.date === DATA.today ? " is-today" : "") + (d.date >= start ? " is-in-range" : "");
      var label = (i % 5 === 0 || i === days.length - 1) ? '<span class="bar__label">' + esc(shortDate.format(parseDate(d.date))) + "</span>" : "";
      return '<a class="' + cls + '" style="--h:' + h + '%;--i:' + i + '" href="' + dayHref(d.date) + '" data-tip="' + esc(longDate.format(parseDate(d.date))) + " · " + esc(fmtDuration(d.ms)) + '" aria-label="' + esc(longDate.format(parseDate(d.date)) + "，" + fmtDuration(d.ms)) + '"><span class="bar__fill"></span>' + label + "</a>";
    }).join("");
    box.innerHTML = html;
    setText("#chartNote", "近 30 天 · 日均 " + fmtCompact(avg));
  }
  function renderTopAlbums(animate) {
    var r = currentRange();
    var list = (r.albums || []).slice(0, 6);
    setText("#albumsNote", r.label || "");
    var box = $("#albums");
    if (!box) return;
    if (!list.length) {
      box.innerHTML = '<div class="empty">还没有专辑记录，继续听，这里会慢慢长出来。</div>';
      return;
    }
    box.innerHTML = list.map(function (a, i) {
      return '<a class="album-card' + (animate ? " is-new" : "") + '" style="--d:' + (i * 35) + 'ms" href="' + detailHref("album", a.pid) + '">' +
        cover(a.cover, a.name, "cover--sm", 52, true) +
        '<div class="album-card__main"><div class="album-card__name">' + esc(a.name) + '</div>' +
        '<div class="album-card__artist">' + esc(a.artist || "未知歌手") + '</div>' +
        '<div class="album-card__meta">' + esc(fmtCompact(a.ms)) + " · " + fmtNum(a.plays) + " 次</div></div></a>";
    }).join("");
  }

  function renderTopArtists(animate) {
    var r = currentRange();
    var list = (r.artists || []).slice(0, 6);
    setText("#artistsNote", r.label || "");
    var box = $("#artists");
    if (!box) return;
    if (!list.length) { box.innerHTML = '<div class="empty">还没有足够的数据，继续听，排行会慢慢长出来。</div>'; return; }
    var max = list[0] && list[0].ms ? list[0].ms : 1;
    box.innerHTML = list.map(function (a, i) {
      return '<a class="row artist-row' + (animate ? " is-new" : "") + '" style="--d:' + (i * 40) + 'ms" href="' + detailHref("artist", a.pid) + '">' +
        '<span class="rank' + (i === 0 ? " is-top" : "") + '">' + pad(i + 1) + "</span>" +
        cover(a.cover, a.name, "cover--round", 46) +
        '<div class="row__main"><div class="row__name">' + esc(a.name) + '</div><span class="meter"><span style="--w:' + Math.max(2, Math.round((a.ms || 0) / max * 100)) + '%"></span></span></div>' +
        '<div class="row__time"><strong>' + esc(fmtCompact(a.ms)) + "</strong><span>" + fmtNum(a.plays) + " 次</span></div>" +
        '<span class="row__chev" aria-hidden="true">›</span></a>';
    }).join("");
  }
  function renderTopTracks(animate) {
    var r = currentRange();
    var list = (r.tracks || []).slice(0, 6);
    setText("#tracksNote", r.label || "");
    var box = $("#tracks");
    if (!box) return;
    if (!list.length) { box.innerHTML = '<div class="empty">还没有记录，播放一首歌，档案就会开始生长。</div>'; return; }
    var max = list[0] && list[0].ms ? list[0].ms : 1;
    box.innerHTML = list.map(function (t, i) {
      return '<a class="row track-row' + (animate ? " is-new" : "") + '" style="--d:' + (i * 35) + 'ms" href="' + detailHref("song", t.pid) + '">' +
        '<span class="rank' + (i === 0 ? " is-top" : "") + '">' + pad(i + 1) + "</span>" +
        cover(t.cover, t.name, "cover--sm", 46) +
        '<div class="row__main"><div class="row__name">' + esc(t.name) + '</div><div class="row__sub">' + esc(t.artist || "未知歌手") + '</div><span class="meter"><span style="--w:' + Math.max(2, Math.round((t.ms || 0) / max * 100)) + '%"></span></span></div>' +
        '<div class="row__time"><strong>' + esc(fmtCompact(t.ms)) + "</strong><span>" + fmtNum(t.plays) + " 次</span></div>" +
        '<span class="row__chev" aria-hidden="true">›</span></a>';
    }).join("");
  }
  function renderTopRecent(animate) {
    var list = (currentRange().recent || []).slice(0, 6);
    var box = $("#recent");
    if (!box) return;
    if (!list.length) { box.innerHTML = '<div class="empty">最近播放会出现在这里。</div>'; return; }
    box.innerHTML = list.map(function (x, i) { return recentRow(x, animate, i * 28, false); }).join("");
  }
  function estimatedPosition(n) {
    if (!n) return 0;
    var pos = Number(n.position) || 0;
    var dur = Number(n.duration || (n.track && n.track.duration)) || 0;
    if (n.playing && n.updatedAt) {
      pos += Math.max(0, Date.now() - (Number(n.updatedAt) || 0));
    }
    return Math.max(0, Math.min(dur || pos, pos));
  }
  function renderNow() {
    var n = DATA.now;
    var el = $("#nowCard");
    if (!el) return;
    if (!n || !n.track) {
      el.innerHTML = '<div class="now__head">' + eqIcon(true) + '正在播放<span class="now__state">待机</span></div>' +
        '<div class="now__idle"><div><strong>静默中</strong><small>Nothing spinning</small></div><p>播放一首歌，这里会显示实时进度。</p></div>';
      clearInterval(window.__nowTimer);
      return;
    }
    var t = n.track;
    var dur = n.duration || t.duration || 0;
    var pos = estimatedPosition(n);
    var live = !!n.playing;
    var ratio = dur > 0 ? Math.max(0, Math.min(1, pos / dur)) : 0;
    var found = n.pid ? findTrackItem(n.pid) : null;
    el.innerHTML = '<div class="now__head">' + eqIcon(!live) + '正在播放<span class="now__state' + (live ? " is-live" : "") + '">' + (live ? "播放中" : "已暂停") + "</span></div>" +
      '<div class="now__body">' + cover(t.cover, t.name, "cover--lg", 104, true) +
      '<div class="now__meta"><div class="now__title">' + esc(t.name) + '</div><div class="now__artist">' + esc(t.artist || "未知歌手") + "</div>" +
      '<div class="now__progress"><span id="nowProgress" style="transform:scaleX(' + ratio + ')"></span></div>' +
      '<div class="now__times"><span id="nowPos">' + fmtClockMs(pos) + "</span><span>" + fmtClockMs(dur) + "</span></div>" +
      (found ? '<a class="now__open" href="' + detailHref("song", n.pid) + '">查看歌曲详情 →</a>' : "") +
      "</div></div>";
    clearInterval(window.__nowTimer);
    if (live && dur > 0) {
      var base = pos, baseAt = Date.now();
      window.__nowTimer = setInterval(function () {
        var p = Math.min(dur, base + (Date.now() - baseAt));
        var bar = document.getElementById("nowProgress");
        var txt = document.getElementById("nowPos");
        if (bar) bar.style.transform = "scaleX(" + (p / dur) + ")";
        if (txt) txt.textContent = fmtClockMs(p);
      }, 1000);
    }
  }

  /* ---------- songs / artists pages ---------- */
  function renderSongsPage(animate) {
    var r = currentRange();
    setText("#pageSub", (r.label || "") + " · 共 " + (r.tracks || []).length + " 首歌 · 按实际播放时长排序");
    var items = sortFilter(r.tracks || [], "song");
    setText("#count", "显示 " + items.length + " / " + (r.tracks || []).length);
    var podium = $("#podium");
    var list = $("#list");
    if (!items.length) {
      var totalSongs = (r.tracks || []).length;
      var songMsg = totalSongs
        ? (String(query || "").trim() ? "没有匹配的结果。换个关键词试试，或切换统计范围。" : "当前范围还没有歌曲记录。")
        : "还没有歌曲记录，播放一首歌就会开始生长。";
      if (podium) podium.innerHTML = "";
      if (list) list.innerHTML = '<div class="empty">' + esc(songMsg) + "</div>";
      return;
    }
    if (podium) podium.innerHTML = items.slice(0, 3).map(function (x, i) { return podiumCard("song", x, i, animate); }).join("");
    if (list) {
      var rest = items.slice(3);
      list.innerHTML = rest.length
        ? rest.map(function (x, i) { x._max = items[0].ms; return rowLink("song", x, i + 4, animate, i * 22); }).join("")
        : "";
    }
  }
  function renderAlbumsPage(animate) {
    var r = currentRange();
    setText("#pageSub", (r.label || "") + " · 共 " + fmtNum(r.albumCount || (r.albums || []).length) + " 张专辑 · 按实际播放时长排序");
    var items = sortFilter(r.albums || [], "album");
    setText("#count", "显示 " + items.length + " / " + (r.albums || []).length);
    var podium = $("#podium");
    var list = $("#list");
    if (!items.length) {
      var totalAlbums = (r.albums || []).length;
      var albumMsg = totalAlbums
        ? (String(query || "").trim() ? "没有匹配的结果。换个关键词试试，或切换统计范围。" : "当前范围还没有专辑记录。")
        : "还没有专辑记录，播放一首歌就会开始统计。";
      if (podium) podium.innerHTML = "";
      if (list) list.innerHTML = '<div class="empty">' + esc(albumMsg) + "</div>";
      return;
    }
    if (podium) podium.innerHTML = items.slice(0, 3).map(function (x, i) { return podiumCard("album", x, i, animate); }).join("");
    if (list) {
      var rest = items.slice(3);
      list.innerHTML = rest.length
        ? rest.map(function (x, i) { x._max = items[0].ms; return rowLink("album", x, i + 4, animate, i * 22); }).join("")
        : "";
    }
  }

  function renderArtistsPage(animate) {
    var r = currentRange();
    setText("#pageSub", (r.label || "") + " · 共 " + (r.artists || []).length + " 位歌手 · 按实际播放时长排序");
    var items = sortFilter(r.artists || [], "artist");
    setText("#count", "显示 " + items.length + " / " + (r.artists || []).length);
    var podium = $("#podium");
    var list = $("#list");
    if (!items.length) {
      var totalArtists = (r.artists || []).length;
      var artistMsg = totalArtists
        ? (String(query || "").trim() ? "没有匹配的结果。换个关键词试试，或切换统计范围。" : "当前范围还没有歌手记录。")
        : "还没有歌手记录，继续听，排行会慢慢长出来。";
      if (podium) podium.innerHTML = "";
      if (list) list.innerHTML = '<div class="empty">' + esc(artistMsg) + "</div>";
      return;
    }
    if (podium) podium.innerHTML = items.slice(0, 3).map(function (x, i) { return podiumCard("artist", x, i, animate); }).join("");
    if (list) {
      var rest = items.slice(3);
      list.innerHTML = rest.length
        ? rest.map(function (x, i) { x._max = items[0].ms; return rowLink("artist", x, i + 4, animate, i * 22); }).join("")
        : "";
    }
  }

  /* ---------- recent page ---------- */
  function groupTitle(key) {
    if (key === DATA.today) return "今天";
    var yesterday = dateKeyFromMs(Date.now() - 86400000);
    if (key === yesterday) return "昨天";
    return longDate.format(parseDate(key));
  }
  function renderRecentPage(animate) {
    var r = currentRange();
    var all = r.recent || [];
    var q = String(query || "").trim().toLowerCase();
    var list = all.filter(function (x) {
      return !q || (String(x.name || "") + " " + String(x.artist || "")).toLowerCase().indexOf(q) >= 0;
    });
    setText("#count", "显示 " + list.length + " / " + all.length + " 条");
    var box = $("#groups");
    if (!box) return;
    if (!list.length) {
      var recentMsg = all.length
        ? (String(query || "").trim() ? "没有匹配的播放记录。" : "最近播放会出现在这里。")
        : "还没有播放记录，播放一首歌就会开始记录。";
      box.innerHTML = '<div class="empty">' + esc(recentMsg) + "</div>";
      return;
    }
    var map = {};
    var groups = [];
    list.forEach(function (x) {
      var k = dateKeyFromMs(x.at);
      if (!map[k]) { map[k] = { key: k, items: [] }; groups.push(map[k]); }
      map[k].items.push(x);
    });
    box.innerHTML = groups.map(function (g, gi) {
      var day = findDay(g.key);
      var link = day ? '<a class="group__link" href="' + dayHref(g.key) + '">当天详情 →</a>' : "";
      return '<section class="group">' +
        '<div class="group__head"><div><span class="group__date">' + esc(groupTitle(g.key)) + '</span><span class="group__sub">' + esc(dayStamp.format(parseDate(g.key))) + "</span></div>" +
        '<div class="group__meta"><span class="group__count">' + g.items.length + " 条</span>" + link + "</div></div>" +
        g.items.map(function (x, i) { return recentRow(x, animate, (gi * 2 + i) * 16, true); }).join("") +
        "</section>";
    }).join("");
  }

  /* ---------- detail page ---------- */
  function detailStat(label, value) {
    return "<div><span>" + esc(label) + "</span><strong>" + value + "</strong></div>";
  }
  function renderArtistLinks(value) {
    var names = artistNames(value);
    if (!names.length) return esc(value || "未知歌手");
    return names.map(function (name) {
      var a = INDEX.artistsByName[name];
      return a ? '<a href="' + detailHref("artist", a.pid) + '">' + esc(name) + "</a>" : esc(name);
    }).join(" / ");
  }
  function renderSpark(spark, animate) {
    if (!spark || !spark.length) return '<div class="empty">还没有趋势数据。</div>';
    var max = 0, peak = 0;
    spark.forEach(function (v, i) { if (v > max) { max = v; peak = i; } });
    if (!(max > 0)) return '<div class="empty">最近 30 天还没有播放记录。</div>';
    var bars = spark.map(function (v, i) {
      var h = Math.max(v > 0 ? 3 : 1, Math.round(v / max * 100));
      return '<span class="spark__bar' + (i === peak ? " is-peak" : "") + '" style="--h:' + h + '%;--i:' + i + '"><i></i></span>';
    }).join("");
    var first = DATA.days && DATA.days[0] ? shortDate.format(parseDate(DATA.days[0].date)) : "";
    var last = DATA.days && DATA.days.length ? shortDate.format(parseDate(DATA.days[DATA.days.length - 1].date)) : "";
    return '<div class="spark' + (animate ? "" : " no-anim") + '" role="img" aria-label="最近 30 天每日听歌时长">' + bars + "</div>" +
      '<div class="spark__labels"><span>' + esc(first) + "</span><span>" + esc(last) + "</span></div>";
  }
  function sparkNote(spark) {
    if (!spark || !spark.length) return "";
    var max = 0, peak = 0;
    spark.forEach(function (v, i) { if (v > max) { max = v; peak = i; } });
    if (!(max > 0) || !DATA.days || !DATA.days[peak]) return "";
    return "最高 " + fmtCompact(max) + " · " + shortDate.format(parseDate(DATA.days[peak].date));
  }
  function renderCrumbs(items) {
    var box = $("#crumbs");
    if (!box) return;
    box.innerHTML = items.map(function (it, i) {
      var sep = i ? '<span aria-hidden="true">/</span>' : "";
      if (it.href) return sep + '<a href="' + it.href + '">' + esc(it.label) + "</a>";
      return sep + '<span' + (it.current ? ' aria-current="page"' : "") + ">" + esc(it.label) + "</span>";
    }).join("");
  }
  function detailMissing(message, backHref, backLabel) {
    var box = $("#detail");
    if (box) {
      box.innerHTML = '<div class="panel detail-empty">' + esc(message) + ' <a href="' + backHref + '">' + esc(backLabel) + "</a></div>";
    }
    document.documentElement.setAttribute("data-booted", "1");
  }
  function renderDetailPage(animate) {
    var params = new URLSearchParams(location.search || "");
    var type = params.get("type") || "song";
    var pid = params.get("key") || "";
    var date = params.get("date") || "";
    if (type === "artist") {
      markNav("artists");
      renderArtistDetail(pid, animate);
    } else if (type === "album") {
      markNav("albums");
      renderAlbumDetail(pid, animate);
    } else if (type === "day") {
      markNav("dashboard");
      renderDayDetail(date);
    } else {
      markNav("songs");
      renderSongDetail(pid, animate);
    }
  }
  function lrcFraction(v) {
    if (!v) return 0;
    var s = String(v);
    if (s.length === 1) return Number(s) * 100;
    if (s.length === 2) return Number(s) * 10;
    return Number(s.slice(0, 3)) || 0;
  }
  function parseLrc(lrc, transLrc) {
    var raw = String(lrc || "").replace(/\\r/g, "").split("\\n");
    var timed = raw.some(function (line) { return /^\\[\\d{1,3}:\\d{1,2}/.test(line.trim()); });
    var transMap = {};
    if (transLrc) {
      String(transLrc).replace(/\\r/g, "").split("\\n").forEach(function (line) {
        var m = line.match(/^\\[(\\d{1,3}):(\\d{1,2})(?:[.:](\\d{1,3}))?\\](.*)$/);
        if (!m) return;
        var start = Number(m[1]) * 60000 + Number(m[2]) * 1000 + lrcFraction(m[3]);
        var text = String(m[4] || "").trim();
        if (text) transMap[start] = text;
      });
    }
    var meta = /^\\[(ar|ti|al|by|offset|re|ve|length|kana|language):/i;
    var out = [];
    raw.forEach(function (line) {
      var s = line.trim();
      if (!s || meta.test(s)) return;
      if (!timed) {
        out.push({ start: null, text: s, translation: "" });
        return;
      }
      var stamps = [];
      var rest = s;
      var re = /^\\[(\\d{1,3}):(\\d{1,2})(?:[.:](\\d{1,3}))?\\]/;
      var m;
      while ((m = rest.match(re))) {
        stamps.push(Number(m[1]) * 60000 + Number(m[2]) * 1000 + lrcFraction(m[3]));
        rest = rest.slice(m[0].length);
      }
      var text = rest.trim();
      if (!stamps.length || !text) return;
      stamps.forEach(function (start) {
        out.push({ start: start, text: text, translation: transMap[start] || "" });
      });
    });
    out.sort(function (a, b) {
      if (a.start == null) return 1;
      if (b.start == null) return -1;
      return a.start - b.start;
    });
    return out.slice(0, 1200);
  }
  function lyricLines(lyric) {
    if (!lyric) return [];
    var lines = [];
    if (Array.isArray(lyric.lines) && lyric.lines.length) {
      lines = lyric.lines.map(function (line) {
        if (!line || typeof line !== "object") return null;
        var text = String(line.text || "").trim();
        var translation = String(line.translation || "").trim();
        if (!text && translation) { text = translation; translation = ""; }
        if (!text) return null;
        var start = line.start == null || line.start === "" ? null : Number(line.start);
        return {
          start: start != null && isFinite(start) ? Math.max(0, start) : null,
          text: text,
          translation: translation,
        };
      }).filter(Boolean).sort(function (a, b) {
        if (a.start == null) return 1;
        if (b.start == null) return -1;
        return a.start - b.start;
      });
    } else if (lyric.lrc) {
      lines = parseLrc(lyric.lrc, lyric.translation);
    }
    return lines.slice(0, 1200);
  }
  function renderLyricsPanel(pid, animate) {
    var lyric = DATA.lyrics && DATA.lyrics[pid];
    var lines = lyricLines(lyric);
    var now = DATA.now;
    var isCurrent = !!(now && now.pid === pid);
    var timed = lines.some(function (l) { return l.start != null; });
    var hasTrans = lines.some(function (l) { return !!l.translation; });
    var transOn = readStore("lt.lyricTrans", "1") !== "0";
    var followOn = readStore("lt.lyricFollow", "1") !== "0";
    var note = !lines.length ? "未缓存" : isCurrent && timed ? "正在播放" : "已缓存";
    var tools = "";
    if (hasTrans) {
      tools += '<label class="toggle"><input type="checkbox" id="lyricsTrans"' + (transOn ? " checked" : "") + '><span>翻译</span></label>';
    }
    if (isCurrent && timed) {
      tools += '<label class="toggle"><input type="checkbox" id="lyricsFollow"' + (followOn ? " checked" : "") + '><span>跟随</span></label>';
    }
    var head = '<div class="panel__head"><div><p class="panel__kicker">01 · 歌词</p><h2>歌词</h2></div>' +
      '<div class="lyrics-tools">' + tools + '<span class="panel__note">' + esc(note) + "</span></div></div>";
    var body;
    if (!lines.length) {
      body = '<div class="lyrics-empty"><strong>歌词还没有缓存</strong>播放这首歌时，插件会自动读取并保存歌词；之后这里会显示。</div>';
    } else {
      body = '<div class="lyrics' + (transOn ? "" : " is-hide-trans") + '" id="lyrics" tabindex="0" aria-label="歌词">' +
        lines.map(function (line) {
          var start = line.start == null ? "" : ' data-start="' + Math.round(line.start) + '"';
          return '<p class="lyric-line"' + start + ">" +
            '<span class="lyric-line__text">' + esc(line.text) + "</span>" +
            (line.translation ? '<span class="lyric-line__trans">' + esc(line.translation) + "</span>" : "") +
            "</p>";
        }).join("") +
        "</div>";
    }
    return '<section class="panel lyrics-panel">' + head + body + "</section>";
  }
  function bindLyricsTools(pid) {
    var box = document.getElementById("lyrics");
    var trans = document.getElementById("lyricsTrans");
    var follow = document.getElementById("lyricsFollow");
    if (trans) {
      trans.addEventListener("change", function () {
        writeStore("lt.lyricTrans", trans.checked ? "1" : "0");
        if (box) box.classList.toggle("is-hide-trans", !trans.checked);
      });
    }
    if (follow) {
      follow.addEventListener("change", function () {
        writeStore("lt.lyricFollow", follow.checked ? "1" : "0");
      });
    }
  }
  function startLyricsSync(pid) {
    clearInterval(window.__lyricsTimer);
    var box = document.getElementById("lyrics");
    if (!box) return;
    var nodes = Array.prototype.slice.call(box.querySelectorAll(".lyric-line[data-start]"));
    if (!nodes.length) return;
    var now = DATA.now;
    if (!now || now.pid !== pid) return;
    var follow = document.getElementById("lyricsFollow");
    var base = estimatedPosition(now);
    var baseAt = Date.now();
    var playing = !!now.playing;
    var last = -1;
    function tick() {
      if (!document.body.contains(box)) {
        clearInterval(window.__lyricsTimer);
        return;
      }
      var pos = playing ? base + (Date.now() - baseAt) : base;
      var idx = -1;
      for (var i = 0; i < nodes.length; i++) {
        var start = Number(nodes[i].getAttribute("data-start")) || 0;
        if (start <= pos) idx = i;
        else break;
      }
      if (idx === last) return;
      last = idx;
      nodes.forEach(function (node, i) {
        node.classList.toggle("is-current", i === idx);
      });
      if (idx >= 0 && follow && follow.checked) {
        var lineNode = nodes[idx];
        var top = lineNode.offsetTop - box.clientHeight / 2 + lineNode.offsetHeight / 2;
        try {
          box.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
        } catch (e) {
          box.scrollTop = Math.max(0, top);
        }
      }
    }
    tick();
    if (playing) window.__lyricsTimer = setInterval(tick, 450);
  }
  function renderSongDetail(pid, animate) {
    var item = findTrackItem(pid);
    renderCrumbs([
      { label: "概览", href: "dashboard.html" },
      { label: "歌曲", href: "songs.html" },
      { label: item ? item.name : "未找到", current: true }
    ]);
    if (!item) {
      detailMissing("没有找到这首歌的记录，可能是数据已经滚动清理。", "songs.html", "返回歌曲榜");
      return;
    }
    setTitle(item.name);
    var rank = trackRank(pid);
    var recent = ((DATA.ranges.all && DATA.ranges.all.recent) || []).filter(function (x) { return x.pid === pid; }).slice(0, 12);
    var albumLink = item.album
      ? (item.albumPid ? ' · <a href="' + detailHref("album", item.albumPid) + '">' + esc(item.album) + "</a>" : " · " + esc(item.album))
      : "";
    var html = '<section class="panel detail-hero">' +
      '<div class="detail-cover">' + cover(item.cover, item.name, "cover--xl", 148, true) + "</div>" +
      '<div class="detail-copy"><p class="eyebrow"><b>歌曲</b><span>· Song</span></p>' +
      '<h1 class="detail-title">' + esc(item.name) + "</h1>" +
      '<p class="detail-sub">' + renderArtistLinks(item.artist) + albumLink + "</p>" +
      '<div class="detail-stats">' +
      detailStat("累计时长", esc(fmtDuration(item.ms))) +
      detailStat("完整收听", fmtNum(item.plays) + " 次") +
      detailStat("全部排名", rank ? "#" + rank : "—") +
      detailStat("最近播放", esc(timeAgo(item.last || item.at))) +
      "</div></div></section>";
    html += renderLyricsPanel(pid, animate);
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">02 · 趋势</p><h2>最近 30 天</h2></div><span class="panel__note">' + esc(sparkNote(item.spark)) + "</span></div>" + renderSpark(item.spark, animate) + "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">03 · 记录</p><h2>最近播放</h2></div><span class="panel__note">' + recent.length + " 条</span></div>" +
      (recent.length ? '<div class="recent recent--single">' + recent.map(function (x, i) { return recentRow(x, animate, i * 24, false); }).join("") + "</div>" : '<div class="empty">还没有这首歌的播放记录。</div>') +
      "</section>";
    $("#detail").innerHTML = html;
    bindLyricsTools(pid);
    startLyricsSync(pid);
    document.documentElement.setAttribute("data-booted", "1");
  }
  function renderArtistDetail(pid, animate) {
    var item = findArtistItem(pid);
    renderCrumbs([
      { label: "概览", href: "dashboard.html" },
      { label: "歌手", href: "artists.html" },
      { label: item ? item.name : "未找到", current: true }
    ]);
    if (!item) {
      detailMissing("没有找到这位歌手的记录，可能是数据已经滚动清理。", "artists.html", "返回歌手榜");
      return;
    }
    setTitle(item.name);
    var rank = artistRank(pid);
    var songs = ((DATA.ranges.all && DATA.ranges.all.tracks) || [])
      .filter(function (t) { return sameArtist(t.artist, item.name); })
      .slice(0, 10);
    var recent = ((DATA.ranges.all && DATA.ranges.all.recent) || [])
      .filter(function (x) { return sameArtist(x.artist, item.name); })
      .slice(0, 12);
    var html = '<section class="panel detail-hero">' +
      '<div class="detail-cover">' + cover(item.cover, item.name, "cover--xl cover--round", 148, true) + "</div>" +
      '<div class="detail-copy"><p class="eyebrow"><b>歌手</b><span>· Artist</span></p>' +
      '<h1 class="detail-title">' + esc(item.name) + "</h1>" +
      '<p class="detail-sub">' + songs.length + " 首歌进入榜单 · " + (item.plays ? "完整收听 " + fmtNum(item.plays) + " 次" : "暂无完整收听记录") + "</p>" +
      '<div class="detail-stats">' +
      detailStat("累计时长", esc(fmtDuration(item.ms))) +
      detailStat("播放次数", fmtNum(item.plays) + " 次") +
      detailStat("全部排名", rank ? "#" + rank : "—") +
      detailStat("最近播放", esc(timeAgo(item.last || item.at))) +
      "</div></div></section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">01 · 趋势</p><h2>最近 30 天</h2></div><span class="panel__note">' + esc(sparkNote(item.spark)) + "</span></div>" + renderSpark(item.spark, animate) + "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">02 · 歌曲</p><h2>常听歌曲</h2></div><span class="panel__note">TOP ' + songs.length + "</span></div>" +
      (songs.length ? '<div class="list">' + songs.map(function (t, i) { t._max = songs[0].ms; return rowLink("song", t, i + 1, animate, i * 22); }).join("") + "</div>" : '<div class="empty">还没有这位歌手的歌曲记录。</div>') +
      "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">03 · 记录</p><h2>最近播放</h2></div><span class="panel__note">' + recent.length + " 条</span></div>" +
      (recent.length ? '<div class="recent recent--single">' + recent.map(function (x, i) { return recentRow(x, animate, i * 24, false); }).join("") + "</div>" : '<div class="empty">还没有这位歌手的播放记录。</div>') +
      "</section>";
    $("#detail").innerHTML = html;
    document.documentElement.setAttribute("data-booted", "1");
  }
  function renderAlbumDetail(pid, animate) {
    var item = findAlbumItem(pid);
    renderCrumbs([
      { label: "概览", href: "dashboard.html" },
      { label: "专辑", href: "albums.html" },
      { label: item ? item.name : "未找到", current: true }
    ]);
    if (!item) {
      detailMissing("没有找到这张专辑的记录，可能是数据已经滚动清理。", "albums.html", "返回专辑榜");
      return;
    }
    setTitle(item.name);
    var rank = albumRank(pid);
    var artist = INDEX.artistsByName[item.artist];
    var artistHtml = artist ? '<a href="' + detailHref("artist", artist.pid) + '">' + esc(item.artist) + "</a>" : esc(item.artist || "未知歌手");
    var songs = ((DATA.ranges.all && DATA.ranges.all.tracks) || [])
      .filter(function (t) { return t.albumPid === pid; })
      .slice(0, 20);
    var recent = ((DATA.ranges.all && DATA.ranges.all.recent) || [])
      .filter(function (x) { return x.albumPid === pid; })
      .slice(0, 12);
    var tc = item.trackCount || songs.length;
    var total = item.totalTracks || 0;
    var tracksText = total ? "已听 " + fmtNum(tc) + " / 共 " + fmtNum(total) + " 首" : "已听 " + fmtNum(tc) + " 首";
    var html = '<section class="panel detail-hero">' +
      '<div class="detail-cover">' + cover(item.cover, item.name, "cover--xl", 148, true) + "</div>" +
      '<div class="detail-copy"><p class="eyebrow"><b>专辑</b><span>· Album</span></p>' +
      '<h1 class="detail-title">' + esc(item.name) + "</h1>" +
      '<p class="detail-sub">' + artistHtml + " · " + esc(tracksText) + "</p>" +
      '<div class="detail-stats">' +
      detailStat("累计时长", esc(fmtDuration(item.ms))) +
      detailStat("完整收听", fmtNum(item.plays) + " 次") +
      detailStat("全部排名", rank ? "#" + rank : "—") +
      detailStat("最近播放", esc(timeAgo(item.last || item.at))) +
      "</div></div></section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">01 · 趋势</p><h2>最近 30 天</h2></div><span class="panel__note">' + esc(sparkNote(item.spark)) + "</span></div>" + renderSpark(item.spark, animate) + "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">02 · 歌曲</p><h2>专辑曲目</h2></div><span class="panel__note">TOP ' + songs.length + "</span></div>" +
      (songs.length ? '<div class="list">' + songs.map(function (t, i) { t._max = songs[0].ms; return rowLink("song", t, i + 1, animate, i * 22); }).join("") + "</div>" : '<div class="empty">' + (tc > 0 ? "这张专辑的歌曲暂未进入前 150 首排行榜，继续播放后会显示在这里。" : "这张专辑还没有歌曲记录。") + "</div>") +
      "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">03 · 记录</p><h2>最近播放</h2></div><span class="panel__note">' + recent.length + " 条</span></div>" +
      (recent.length ? '<div class="recent recent--single">' + recent.map(function (x, i) { return recentRow(x, animate, i * 24, false); }).join("") + "</div>" : '<div class="empty">还没有这张专辑的播放记录。</div>') +
      "</section>";
    $("#detail").innerHTML = html;
    document.documentElement.setAttribute("data-booted", "1");
  }

  function renderDayDetail(date) {
    var day = findDay(date);
    var label = isNaN(parseDate(date).getTime()) ? date : dayStamp.format(parseDate(date));
    renderCrumbs([
      { label: "概览", href: "dashboard.html" },
      { label: "每日", href: "dashboard.html#all" },
      { label: label || "未找到", current: true }
    ]);
    if (!day) {
      detailMissing("只保留最近 30 天的每日明细，这一天的数据已经不在页面里了。", "dashboard.html", "返回概览");
      return;
    }
    setTitle(label);
    var idx = (DATA.days || []).findIndex(function (d) { return d.date === date; });
    var prev = idx > 0 ? DATA.days[idx - 1] : null;
    var next = idx >= 0 && idx < DATA.days.length - 1 ? DATA.days[idx + 1] : null;
    var html = '<section class="panel detail-hero">' +
      '<div class="detail-copy"><p class="eyebrow"><b>每日</b><span>· Day</span></p>' +
      '<h1 class="detail-title">' + esc(label) + "</h1>" +
      '<p class="detail-sub">这一天的聆听切片</p>' +
      '<div class="detail-stats">' +
      detailStat("总时长", esc(fmtDuration(day.ms))) +
      detailStat("完整收听", fmtNum(day.plays) + " 次") +
      detailStat("歌曲数", fmtNum(day.uniqueTracks) + " 首") +
      detailStat("专辑数", fmtNum(day.albumCount || (day.albums || []).length) + " 张") +
      "</div></div></section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">01 · 歌曲</p><h2>当天最常听</h2></div><span class="panel__note">TOP ' + (day.tracks || []).length + "</span></div>" +
      ((day.tracks || []).length ? '<div class="list">' + day.tracks.map(function (t, i) { t._max = day.tracks[0].ms; return rowLink("song", t, i + 1, false, 0); }).join("") + "</div>" : '<div class="empty">这一天还没有歌曲记录。</div>') +
      "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">02 · 歌手</p><h2>当天常听歌手</h2></div><span class="panel__note">TOP ' + (day.artists || []).length + "</span></div>" +
      ((day.artists || []).length ? '<div class="list">' + day.artists.map(function (a, i) { a._max = day.artists[0].ms; return rowLink("artist", a, i + 1, false, 0, fmtNum(a.plays) + " 次 · 当天"); }).join("") + "</div>" : '<div class="empty">这一天还没有歌手记录。</div>') +
      "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">03 · 专辑</p><h2>当天常听专辑</h2></div><span class="panel__note">TOP ' + (day.albums || []).length + "</span></div>" +
      ((day.albums || []).length ? '<div class="list">' + day.albums.map(function (a, i) { a._max = day.albums[0].ms; return rowLink("album", a, i + 1, false, 0); }).join("") + "</div>" : '<div class="empty">这一天还没有专辑记录。</div>') +
      "</section>";
    html += '<div class="daynav">' +
      (prev ? '<a href="' + dayHref(prev.date) + '">← ' + esc(shortDate.format(parseDate(prev.date))) + "</a>" : "<span>← 前一天</span>") +
      '<a href="dashboard.html">返回概览</a>' +
      (next ? '<a href="' + dayHref(next.date) + '">' + esc(shortDate.format(parseDate(next.date))) + " →</a>" : "<span>后一天 →</span>") +
      "</div>";
    $("#detail").innerHTML = html;
    document.documentElement.setAttribute("data-booted", "1");
  }

  /* ---------- page dispatch ---------- */
  function renderPage(animate) {
    if (!DATA) return;
    if (page === "dashboard") renderDashboardPage(animate);
    else if (page === "albums") renderAlbumsPage(animate);
    else if (page === "songs") renderSongsPage(animate);
    else if (page === "artists") renderArtistsPage(animate);
    else if (page === "recent") renderRecentPage(animate);
    else if (page === "detail") renderDetailPage(animate);
    renderChrome();
    observeReveals();
  }

  /* ---------- refresh ---------- */
  var auto = true;
  function setupAuto() {
    auto = readStore("lt.auto", "1") !== "0";
    var box = document.getElementById("auto");
    if (box) {
      box.checked = auto;
      box.addEventListener("change", function () {
        auto = !!box.checked;
        writeStore("lt.auto", auto ? "1" : "0");
        scheduleRefresh();
      });
    }
    var btn = document.getElementById("refresh");
    if (btn) btn.addEventListener("click", function () { refreshData(false); });
  }
  function scheduleRefresh() {
    clearInterval(window.__refreshTimer);
    if (!auto || REFRESH <= 0) return;
    window.__refreshTimer = setInterval(function () {
      if (document.visibilityState === "visible") refreshData(true);
    }, REFRESH * 1000);
  }
  function refreshData(silent) {
    var btn = document.getElementById("refresh");
    if (!silent && btn) { btn.disabled = true; btn.textContent = "刷新中…"; }
    loadStats(function (data) {
      if (data) {
        DATA = data;
        buildIndex();
        renderPage(false);
        renderChrome();
      }
      if (!silent && btn) { btn.disabled = false; btn.textContent = "刷新"; }
    });
  }

  /* ---------- reveal ---------- */
  function observeReveals() {
    var els = $$(".panel");
    if (!els.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- missing ---------- */
  function missing() {
    setText("#heroSub", "没有找到统计数据文件。请回到 YesPlayMusic 的插件设置，重新点击「获取」打开。");
    var tabs = document.getElementById("tabs");
    if (tabs) tabs.style.display = "none";
    var toolbar = document.querySelector(".toolbar");
    if (toolbar) toolbar.style.display = "none";
    var box = document.getElementById("detail") || document.getElementById("groups") || document.getElementById("list") || document.getElementById("tracks");
    if (box) box.innerHTML = '<div class="panel empty">统计文件 stats.js 尚未生成，或与页面不在同一目录。请回到插件设置重新打开统计页。</div>';
  }

  /* ---------- boot ---------- */
  function boot() {
    buildIndex();
    if (page !== "detail") setupRange();
    renderChrome();
    renderTabs();
    bindTabs();
    bindToolbar();
    var searchEl = document.getElementById("search");
    if (searchEl) query = searchEl.value || "";
    renderPage(true);
    scheduleRefresh();
    document.documentElement.setAttribute("data-booted", "1");
  }

  page = document.body.getAttribute("data-page") || "dashboard";
  REFRESH = Math.max(0, Number(document.body.getAttribute("data-refresh")) || 0);
  setupTheme();
  setupAuto();
  loadStats(function (data) {
    DATA = data;
    if (!DATA) { missing(); return; }
    boot();
  });
})();`;

const NAV = [
  {
    key: "dashboard",
    href: "dashboard.html",
    label: "概览",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"></rect><rect x="14" y="3" width="7" height="7" rx="2"></rect><rect x="3" y="14" width="7" height="7" rx="2"></rect><rect x="14" y="14" width="7" height="7" rx="2"></rect></svg>'
  },
  {
    key: "albums",
    href: "albums.html",
    label: "专辑",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="2.4"></circle><path d="M12 3v3M12 18v3"></path></svg>'
  },
  {
    key: "songs",
    href: "songs.html",
    label: "歌曲",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="17" cy="16" r="3"></circle></svg>'
  },
  {
    key: "artists",
    href: "artists.html",
    label: "歌手",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"></path></svg>'
  },
  {
    key: "recent",
    href: "recent.html",
    label: "最近",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>'
  }
];

const MAIN_DASHBOARD = `
    <h1 class="sr-only">聆听档案 · 听歌统计</h1>
    <section class="hero">
      <div class="hero__intro">
        <p class="eyebrow"><b id="rangeLabel">今日</b><span>· Listening Time</span></p>
        <p class="hero__time" id="heroTime">0<span class="unit">s</span></p>
        <p class="hero__sub" id="heroSub" aria-live="polite">正在读取档案…</p>
        <div class="tabs" id="tabs" role="group" aria-label="统计范围"></div>
      </div>
      <aside class="now" id="nowCard" aria-label="正在播放"></aside>
    </section>

    <section class="metrics" id="metrics" aria-label="关键数据"></section>

    <section class="panel" aria-labelledby="chartTitle">
      <div class="panel__head">
        <div>
          <p class="panel__kicker">01 · 趋势</p>
          <h2 id="chartTitle">最近 30 天</h2>
        </div>
        <span class="panel__note" id="chartNote">—</span>
      </div>
      <div class="chart" id="chart" role="group" aria-label="最近 30 天每日听歌时长，点击柱子查看当天详情"></div>
    </section>

    <section class="panel" aria-labelledby="albumsTitle">
      <div class="panel__head">
        <div>
          <p class="panel__kicker">02 · 专辑</p>
          <h2 id="albumsTitle">最常听专辑</h2>
        </div>
        <div class="panel__side">
          <span class="panel__note" id="albumsNote"></span>
          <a class="more" href="albums.html">全部 →</a>
        </div>
      </div>
      <div class="album-grid" id="albums"></div>
    </section>

    <div class="grid2">
      <section class="panel" aria-labelledby="artistsTitle">
        <div class="panel__head">
          <div>
            <p class="panel__kicker">03 · 歌手</p>
            <h2 id="artistsTitle">最常听歌手</h2>
          </div>
          <div class="panel__side">
            <span class="panel__note" id="artistsNote"></span>
            <a class="more" href="artists.html">全部 →</a>
          </div>
        </div>
        <div id="artists"></div>
      </section>

      <section class="panel" aria-labelledby="tracksTitle">
        <div class="panel__head">
          <div>
            <p class="panel__kicker">04 · 歌曲</p>
            <h2 id="tracksTitle">最常听歌曲</h2>
          </div>
          <div class="panel__side">
            <span class="panel__note" id="tracksNote"></span>
            <a class="more" href="songs.html">全部 →</a>
          </div>
        </div>
        <div id="tracks"></div>
      </section>
    </div>

    <section class="panel" aria-labelledby="recentTitle">
      <div class="panel__head">
        <div>
          <p class="panel__kicker">05 · 记录</p>
          <h2 id="recentTitle">最近播放</h2>
        </div>
        <div class="panel__side">
          <span class="panel__note">Recently Played</span>
          <a class="more" href="recent.html">全部 →</a>
        </div>
      </div>
      <div class="recent" id="recent"></div>
    </section>`;

const MAIN_SONGS = `
    <section class="page-head">
      <p class="eyebrow"><b>歌曲</b><span>· Songs</span></p>
      <h1>歌曲榜</h1>
      <p class="page-sub" id="pageSub">按实际播放时长排序</p>
      <div class="tabs" id="tabs" role="group" aria-label="统计范围"></div>
    </section>

    <div class="toolbar">
      <label class="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
        <input id="search" type="search" placeholder="搜索歌曲或歌手…" autocomplete="off" spellcheck="false" aria-label="搜索歌曲或歌手">
      </label>
      <label class="sort"><span>排序</span>
        <select id="sort">
          <option value="time">按时长</option>
          <option value="plays">按次数</option>
          <option value="recent">按最近</option>
          <option value="name">按名称</option>
        </select>
      </label>
      <span class="toolbar__count" id="count"></span>
    </div>

    <div class="podium" id="podium" aria-label="前三名"></div>
    <div class="list" id="list"></div>`;

const MAIN_ALBUMS = `
    <section class="page-head">
      <p class="eyebrow"><b>专辑</b><span>· Albums</span></p>
      <h1>专辑榜</h1>
      <p class="page-sub" id="pageSub">按实际播放时长排序</p>
      <div class="tabs" id="tabs" role="group" aria-label="统计范围"></div>
    </section>

    <div class="toolbar">
      <label class="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
        <input id="search" type="search" placeholder="搜索专辑或歌手…" autocomplete="off" spellcheck="false" aria-label="搜索专辑或歌手">
      </label>
      <label class="sort"><span>排序</span>
        <select id="sort">
          <option value="time">按时长</option>
          <option value="plays">按次数</option>
          <option value="recent">按最近</option>
          <option value="name">按名称</option>
        </select>
      </label>
      <span class="toolbar__count" id="count"></span>
    </div>

    <div class="podium" id="podium" aria-label="前三名"></div>
    <div class="list" id="list"></div>`;

const MAIN_ARTISTS = `
    <section class="page-head">
      <p class="eyebrow"><b>歌手</b><span>· Artists</span></p>
      <h1>歌手榜</h1>
      <p class="page-sub" id="pageSub">按实际播放时长排序</p>
      <div class="tabs" id="tabs" role="group" aria-label="统计范围"></div>
    </section>

    <div class="toolbar">
      <label class="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
        <input id="search" type="search" placeholder="搜索歌手…" autocomplete="off" spellcheck="false" aria-label="搜索歌手">
      </label>
      <label class="sort"><span>排序</span>
        <select id="sort">
          <option value="time">按时长</option>
          <option value="plays">按次数</option>
          <option value="recent">按最近</option>
          <option value="name">按名称</option>
        </select>
      </label>
      <span class="toolbar__count" id="count"></span>
    </div>

    <div class="podium" id="podium" aria-label="前三名"></div>
    <div class="list" id="list"></div>`;

const MAIN_RECENT = `
    <section class="page-head">
      <p class="eyebrow"><b>最近</b><span>· Timeline</span></p>
      <h1>最近播放</h1>
      <p class="page-sub" id="pageSub">按日期分组的完整播放记录</p>
      <div class="tabs" id="tabs" role="group" aria-label="统计范围"></div>
    </section>

    <div class="toolbar">
      <label class="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
        <input id="search" type="search" placeholder="搜索记录…" autocomplete="off" spellcheck="false" aria-label="搜索播放记录">
      </label>
      <span class="toolbar__count" id="count"></span>
    </div>

    <div id="groups"></div>`;

const MAIN_DETAIL = `
    <nav class="crumbs" id="crumbs" aria-label="面包屑"></nav>
    <div id="detail"></div>`;

function navMarkup(page, bottom) {
  return NAV.map(function (item) {
    const on = item.key === page;
    const cls = bottom ? "bnav__item" : "navlink";
    const active = on ? " is-active" : "";
    const current = on ? ' aria-current="page"' : "";
    const label = bottom ? "<span>" + item.label + "</span>" : "<span>" + item.label + "</span>";
    return '<a class="' + cls + active + '" href="' + item.href + '" data-nav="' + item.key + '"' + current + ">" + item.icon + label + "</a>";
  }).join("");
}

function layout(page, title, main, refresh, rangeDefault) {
  const fullTitle = title === "聆听档案" ? title : title + " · 聆听档案";
  const rangeAttr = rangeDefault ? ' data-range-default="' + rangeDefault + '"' : "";
  return `<!doctype html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#f4f2fb">
<meta http-equiv="cache-control" content="no-cache, no-store, must-revalidate">
<meta http-equiv="pragma" content="no-cache">
<title>${fullTitle}</title>
<script>
(function () {
  try {
    var saved = localStorage.getItem("lt.theme");
    var theme = saved === "dark" || saved === "light"
      ? saved
      : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
  document.documentElement.classList.add("js");
  setTimeout(function () {
    if (document.documentElement.getAttribute("data-booted") === "1") return;
    var nodes = document.querySelectorAll(".panel");
    for (var i = 0; i < nodes.length; i++) nodes[i].classList.add("is-in");
  }, 2400);
})();
</script>
<link rel="stylesheet" href="app.css?v=${ASSET_VERSION}">
<script src="app.js?v=${ASSET_VERSION}" defer></script>
</head>
<body data-page="${page}" data-refresh="${refresh}"${rangeAttr}>
<a class="skip" href="#main">跳到主要内容</a>
<div class="aurora" aria-hidden="true"><span class="aurora__a"></span><span class="aurora__b"></span><span class="aurora__c"></span></div>

<div class="shell">
  <header class="topbar">
    <a class="brand" href="dashboard.html">
      <span class="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <circle cx="12" cy="12" r="9"></circle>
          <circle cx="12" cy="12" r="3.2"></circle>
          <path d="M12 3v2.6M12 18.4V21"></path>
        </svg>
      </span>
      <div>
        <span class="brand__title">聆听档案</span>
        <span class="brand__sub">Listening Archive · YesPlayMusic</span>
      </div>
    </a>
    <nav class="mainnav" aria-label="主导航">${navMarkup(page, false)}</nav>
    <div class="topbar__actions">
      <span class="datepill"><span class="dot" aria-hidden="true"></span><span id="todayLabel">—</span></span>
      <button class="iconbtn" id="themeBtn" type="button" aria-label="切换深色模式" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z"></path></svg></button>
    </div>
  </header>

  <main id="main">${main}
  </main>

  <footer class="footer">
    <div class="footer__left">
      <span class="footer__mark" aria-hidden="true">LT</span>
      <span>数据仅保存在本机 · YesPlayMusic 插件</span>
    </div>
    <div class="footer__right">
      <span id="generated">—</span>
      <button class="ghost" id="refresh" type="button">刷新</button>
      <label class="toggle"><input type="checkbox" id="auto" checked><span>自动刷新</span></label>
    </div>
  </footer>
</div>

<nav class="bottomnav" aria-label="主导航">${navMarkup(page, true)}</nav>
</body>
</html>`;
}

export function renderSite(options = {}) {
  const refresh = Math.max(0, Math.round(Number(options.refresh) || 60));
  return {
    "app.css": CSS,
    "app.js": APP,
    "dashboard.html": layout("dashboard", "聆听档案", MAIN_DASHBOARD, refresh, "today"),
    "albums.html": layout("albums", "专辑榜", MAIN_ALBUMS, refresh, "all"),
    "songs.html": layout("songs", "歌曲榜", MAIN_SONGS, refresh, "all"),
    "artists.html": layout("artists", "歌手榜", MAIN_ARTISTS, refresh, "all"),
    "recent.html": layout("recent", "最近播放", MAIN_RECENT, refresh, "all"),
    "detail.html": layout("detail", "详情", MAIN_DETAIL, refresh, "")
  };
}

export function renderDashboard(options = {}) {
  const refresh = Math.max(0, Math.round(Number(options.refresh) || 60));
  return layout("dashboard", "聆听档案", MAIN_DASHBOARD, refresh, "today");
}
