// Multi-page dashboard generator. Every page is a plain static HTML file that
// shares app.css / app.js / stats.js, so it keeps working from file:// with no
// local server or network access.

const ASSET_VERSION = "1.3.0";

const CSS = `:root {
  color-scheme: light;
  --bg: #f2efe7;
  --bg-elev: #fbf9f4;
  --ink: #1a1814;
  --ink-2: #39352d;
  --muted: #686255;
  --faint: #787266;
  --line: rgba(26, 24, 20, .10);
  --line-strong: rgba(26, 24, 20, .19);
  --surface: #faf8f3;
  --surface-2: #ffffff;
  --surface-3: #f0ece3;
  --accent: #e64a19;
  --accent-ink: #b9370e;
  --accent-2: #ff9a73;
  --accent-3: #237c6c;
  --accent-soft: rgba(230, 74, 25, .11);
  --grad: linear-gradient(135deg, #ff8250 0%, #f25a28 48%, #dd3f15 100%);
  --bar-grad: linear-gradient(180deg, #ffb38c 0%, #ff6b3a 58%, #e64a19 100%);
  --grad-soft: linear-gradient(135deg, rgba(255, 122, 69, .16), rgba(255, 77, 46, .07));
  --glow: 0 18px 40px -18px rgba(230, 74, 25, .5);
  --shadow-sm: 0 1px 2px rgba(26, 24, 20, .04), 0 8px 22px -16px rgba(26, 24, 20, .18);
  --shadow: 0 1px 2px rgba(26, 24, 20, .04), 0 20px 48px -34px rgba(26, 24, 20, .28);
  --shadow-lg: 0 30px 70px -38px rgba(26, 24, 20, .42);
  --hero-bg: #1a1814;
  --hero-ink: #fffaf0;
  --hero-muted: rgba(255, 248, 236, .66);
  --hero-faint: rgba(255, 248, 236, .44);
  --hero-line: rgba(255, 248, 236, .12);
  --radius: 24px;
  --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif;
  --serif: "Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", "STSong", "SimSun", Georgia, serif;
  --mono: ui-monospace, "SF Mono", "JetBrains Mono", "DejaVu Sans Mono", Menlo, monospace;
  --ease: cubic-bezier(.22, .8, .24, 1);
  --topbar: rgba(250, 248, 243, .82);
}
html[data-theme="dark"] {
  color-scheme: dark;
  --bg: #11110f;
  --bg-elev: #171613;
  --ink: #f5f1e8;
  --ink-2: #dcd6c9;
  --muted: #a8a193;
  --faint: #928b7e;
  --line: rgba(245, 241, 232, .10);
  --line-strong: rgba(245, 241, 232, .19);
  --surface: #191815;
  --surface-2: #211f1b;
  --surface-3: #292620;
  --accent: #ff7a4d;
  --accent-ink: #ff9c77;
  --accent-2: #ffb58f;
  --accent-3: #63d3ba;
  --accent-soft: rgba(255, 122, 77, .15);
  --grad: linear-gradient(135deg, #ff9968 0%, #ff7444 48%, #f2552a 100%);
  --bar-grad: linear-gradient(180deg, #ffc09d 0%, #ff875a 58%, #f25a2b 100%);
  --grad-soft: linear-gradient(135deg, rgba(255, 122, 77, .18), rgba(255, 154, 115, .06));
  --glow: 0 18px 45px -18px rgba(255, 122, 77, .42);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, .25), 0 10px 24px -18px rgba(0, 0, 0, .6);
  --shadow: 0 1px 2px rgba(0, 0, 0, .25), 0 24px 52px -32px rgba(0, 0, 0, .7);
  --shadow-lg: 0 34px 80px -34px rgba(0, 0, 0, .85);
  --hero-bg: linear-gradient(145deg, #26221c 0%, #191714 72%);
  --hero-ink: #fffaf0;
  --hero-muted: rgba(255, 248, 236, .64);
  --hero-faint: rgba(255, 248, 236, .42);
  --hero-line: rgba(255, 248, 236, .11);
  --topbar: rgba(25, 24, 21, .82);
}
* { box-sizing: border-box; }
[hidden] { display: none !important; }
html {
  background: var(--bg);
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
  scrollbar-color: var(--line-strong) transparent;
}
body {
  margin: 0;
  min-height: 100vh;
  color: var(--ink);
  font-family: var(--sans);
  font-size: 15px;
  line-height: 1.55;
  letter-spacing: .005em;
  overflow-x: hidden;
  overflow-x: clip;
  background:
    radial-gradient(900px 520px at 88% -8%, rgba(255, 122, 69, .10), transparent 62%),
    radial-gradient(760px 520px at -8% 24%, rgba(35, 124, 108, .055), transparent 62%),
    var(--bg);
  background-attachment: fixed;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: radial-gradient(rgba(26, 24, 20, .075) 1px, transparent 1px);
  background-size: 22px 22px;
  -webkit-mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, .45) 42%, transparent 78%);
  mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, .45) 42%, transparent 78%);
  opacity: .55;
}
html[data-theme="dark"] body::before { background-image: radial-gradient(rgba(245, 241, 232, .09) 1px, transparent 1px); opacity: .5; }
body.is-locked { overflow: hidden; }
::selection { background: var(--accent); color: #fff; }
.shell {
  position: relative;
  z-index: 1;
  max-width: 1220px;
  margin: 0 auto;
  padding: 18px clamp(16px, 3.4vw, 36px) 56px;
}
.skip {
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 160;
  padding: 10px 16px;
  border-radius: 0 0 12px 0;
  background: var(--ink);
  color: var(--bg-elev);
  font-weight: 600;
  text-decoration: none;
}
.skip:focus { left: 0; }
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

/* ---------- top bar ---------- */
.topbar {
  position: sticky;
  top: 12px;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 9px 10px 9px 14px;
  border-radius: 20px;
  border: 1px solid var(--line);
  background: var(--topbar);
  -webkit-backdrop-filter: blur(18px) saturate(1.25);
  backdrop-filter: blur(18px) saturate(1.25);
  transition: box-shadow .3s, border-color .3s, background-color .3s;
}
@supports (background: color-mix(in srgb, red 50%, blue)) {
  .topbar { background: color-mix(in srgb, var(--surface) 82%, transparent); }
}
.topbar.is-scrolled { border-color: var(--line-strong); box-shadow: var(--shadow); }
.brand { display: flex; align-items: center; gap: 11px; min-width: 0; color: inherit; text-decoration: none; border-radius: 14px; }
.brand:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
.brand__mark {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  border-radius: 12px;
  background: var(--grad);
  color: #fff;
  box-shadow: var(--glow);
}
.brand__mark svg { width: 21px; height: 21px; }
.brand__title {
  display: block;
  margin: 0;
  font-size: 16px;
  font-weight: 750;
  letter-spacing: .01em;
  line-height: 1.2;
  white-space: nowrap;
}
.brand__sub {
  display: block;
  margin-top: 2px;
  font-family: var(--mono);
  font-size: 8.5px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--faint);
  white-space: nowrap;
}
.topbar__actions { display: flex; align-items: center; gap: 8px; min-width: 0; }
.datepill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 40px;
  padding: 0 13px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: .03em;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.datepill .dot {
  position: relative;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  flex: none;
}
.datepill .dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--accent);
  animation: ping 2.8s cubic-bezier(0, 0, .2, 1) infinite;
}
.searchbtn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 8px 0 12px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  font-family: var(--sans);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  white-space: nowrap;
  transition: color .2s, border-color .2s, background-color .2s, transform .2s var(--ease);
}
.searchbtn:hover { color: var(--ink); border-color: var(--line-strong); background: var(--surface-2); }
.searchbtn:active { transform: scale(.98); }
.searchbtn svg { width: 15px; height: 15px; flex: none; }
.searchbtn kbd {
  margin-left: 6px;
  padding: 2px 7px;
  border-radius: 7px;
  border: 1px solid var(--line);
  background: var(--surface-3);
  color: var(--faint);
  font-family: var(--mono);
  font-size: 9px;
  line-height: 1.5;
}
.iconbtn {
  appearance: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color .2s, border-color .2s, transform .2s var(--ease), color .2s;
}
.iconbtn:hover { background: var(--surface-2); border-color: var(--line-strong); transform: translateY(-1px); }
.iconbtn:active { transform: scale(.95); }
.iconbtn svg { width: 18px; height: 18px; }
.mainnav {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 999px;
  background: var(--surface-3);
  border: 1px solid transparent;
}
.navlink {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 999px;
  color: var(--muted);
  text-decoration: none;
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color .2s, background-color .22s, box-shadow .22s, transform .2s var(--ease);
}
.navlink svg { width: 14px; height: 14px; opacity: .8; }
.navlink:hover { color: var(--ink); background: var(--surface-2); }
.navlink.is-active {
  color: var(--bg-elev);
  background: var(--ink);
  box-shadow: 0 8px 18px -10px rgba(0, 0, 0, .55);
}
.navlink.is-active svg { opacity: 1; }
.bottomnav { display: none; }

/* ---------- hero ---------- */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(306px, .82fr);
  gap: 16px;
  align-items: stretch;
  margin-top: 18px;
}
.hero__intro {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 306px;
  overflow: hidden;
  padding: clamp(24px, 3vw, 38px);
  border-radius: var(--radius);
  border: 1px solid rgba(255, 255, 255, .08);
  background: var(--hero-bg);
  color: var(--hero-ink);
  box-shadow: 0 30px 60px -38px rgba(0, 0, 0, .6);
  isolation: isolate;
}
.hero__intro::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(rgba(255, 248, 236, .045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 248, 236, .045) 1px, transparent 1px);
  background-size: 46px 46px;
  -webkit-mask-image: radial-gradient(75% 90% at 88% 0%, #000 0%, transparent 74%);
  mask-image: radial-gradient(75% 90% at 88% 0%, #000 0%, transparent 74%);
  pointer-events: none;
}
.hero__intro::after {
  content: "";
  position: absolute;
  top: -46%;
  right: -16%;
  z-index: -1;
  width: 64%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 122, 69, .55) 0%, rgba(255, 90, 40, .16) 45%, transparent 70%);
  filter: blur(10px);
  pointer-events: none;
}
.eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--muted);
}
.eyebrow b { color: var(--accent-ink); font-weight: 700; }
.hero .eyebrow { color: var(--hero-muted); }
.hero .eyebrow b { color: var(--accent-2); }
.hero__time {
  margin: 18px 0 0;
  font-size: clamp(64px, 8.8vw, 116px);
  font-weight: 800;
  line-height: .86;
  letter-spacing: -.065em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: var(--hero-ink);
}
.hero__time .unit {
  margin: 0 .07em 0 .03em;
  font-family: var(--sans);
  font-size: .2em;
  font-weight: 650;
  letter-spacing: 0;
  vertical-align: .78em;
  color: var(--accent-2);
}
.hero__sub {
  min-height: 1.6em;
  margin: 17px 0 0;
  color: var(--hero-muted);
  font-size: 13px;
  line-height: 1.6;
}
.tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 3px;
  padding: 4px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.hero .tabs {
  align-self: flex-start;
  margin-top: 26px;
  border-color: var(--hero-line);
  background: rgba(255, 255, 255, .06);
  box-shadow: none;
}
.tab {
  appearance: none;
  border: 0;
  border-radius: 999px;
  padding: 8px 17px;
  background: transparent;
  color: var(--muted);
  font-family: var(--sans);
  font-size: 12.5px;
  font-weight: 650;
  letter-spacing: .01em;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color .2s, background-color .22s, box-shadow .22s, transform .2s var(--ease);
}
.tab:hover { color: var(--ink); background: var(--surface-3); }
.tab:active { transform: scale(.97); }
.tab.is-active {
  color: var(--bg-elev);
  background: var(--ink);
  box-shadow: 0 8px 18px -10px rgba(0, 0, 0, .5);
}
.hero .tab { color: var(--hero-muted); }
.hero .tab:hover { color: var(--hero-ink); background: rgba(255, 255, 255, .08); }
.hero .tab.is-active { color: #1a1814; background: var(--hero-ink); box-shadow: 0 8px 18px -10px rgba(0, 0, 0, .6); }

/* ---------- now playing ---------- */
.now {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 306px;
  padding: 22px 24px;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow);
}
.now::before {
  content: "";
  position: absolute;
  top: -42%;
  right: -24%;
  width: 68%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 122, 69, .20), transparent 68%);
  filter: blur(8px);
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
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--muted);
}
.now__state {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: auto;
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid var(--line);
  font-size: 9px;
  letter-spacing: .08em;
  color: var(--faint);
  white-space: nowrap;
}
.now__state.is-live { color: var(--accent-3); border-color: rgba(35, 124, 108, .35); background: rgba(35, 124, 108, .08); }
.now__state.is-live::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: currentColor; box-shadow: 0 0 0 3px rgba(35, 124, 108, .16); }
.eq { display: inline-flex; align-items: flex-end; gap: 2.5px; height: 14px; }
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
.eq.is-paused i { animation-play-state: paused; opacity: .4; }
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
  font-weight: 750;
  line-height: 1.25;
  letter-spacing: -.015em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-wrap: balance;
}
.now__artist {
  margin-top: 4px;
  color: var(--muted);
  font-size: 12.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.now__progress {
  position: relative;
  height: 5px;
  margin-top: 16px;
  border-radius: 999px;
  background: var(--line);
}
.now__progress span {
  position: relative;
  display: block;
  height: 100%;
  width: 100%;
  border-radius: inherit;
  background: var(--grad);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform .9s linear;
}
.now__progress span::after {
  content: "";
  position: absolute;
  top: 50%;
  right: -3px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
  transform: translateY(-50%);
}
.now__times {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  color: var(--faint);
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .03em;
  font-variant-numeric: tabular-nums;
}
.now__open {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  width: max-content;
  margin-top: 13px;
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--ink-2);
  text-decoration: none;
  font-size: 11.5px;
  font-weight: 650;
  transition: color .2s, border-color .2s, background-color .2s, transform .2s var(--ease);
}
.now__open:hover { color: var(--accent-ink); border-color: var(--line-strong); transform: translateX(2px); }
.now__open span { transition: transform .2s var(--ease); }
.now__open:hover span { transform: translateX(2px); }
.now__idle {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  margin: auto 0;
  padding-top: 16px;
  color: var(--muted);
}
.now__disc {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 1px dashed var(--line-strong);
  background: radial-gradient(circle at center, var(--accent) 0 5px, transparent 6px), var(--surface-3);
  color: var(--muted);
  animation: spin 18s linear infinite;
}
.now__disc svg { width: 24px; height: 24px; }
.now__idle strong { display: block; font-size: 20px; font-weight: 750; color: var(--ink); letter-spacing: -.015em; }
.now__idle small { display: block; margin-top: 2px; font-family: var(--mono); font-size: 9px; letter-spacing: .15em; text-transform: uppercase; color: var(--faint); }
.now__idle p { margin: 0; font-size: 12.5px; }

/* ---------- metrics ---------- */
.metrics {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;
}
.stat {
  min-width: 0;
  padding: 15px 16px 14px;
  border-radius: 20px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition: transform .25s var(--ease), border-color .25s, background-color .25s, box-shadow .25s;
}
.stat:hover { transform: translateY(-2px); border-color: var(--line-strong); background: var(--surface-2); box-shadow: var(--shadow); }
.stat__top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.stat__label { font-size: 11.5px; font-weight: 650; letter-spacing: .02em; color: var(--muted); white-space: nowrap; }
.stat__icon {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex: 0 0 auto;
  border-radius: 9px;
  background: var(--surface-3);
  color: var(--ink-2);
}
.stat:first-child .stat__icon { background: var(--grad); color: #fff; box-shadow: 0 8px 16px -10px rgba(230, 74, 25, .7); }
.stat__icon svg { width: 14px; height: 14px; }
.stat__value {
  margin-top: 12px;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -.03em;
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

/* ---------- panels ---------- */
.panel {
  position: relative;
  margin-top: 16px;
  padding: clamp(20px, 2.4vw, 28px);
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow);
}
.panel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}
.panel__kicker {
  margin: 0 0 5px;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .15em;
  text-transform: uppercase;
  color: var(--accent-ink);
}
.panel__head h2 {
  margin: 0;
  font-size: 21px;
  font-weight: 750;
  line-height: 1.2;
  letter-spacing: -.022em;
  text-wrap: balance;
}
.panel__note {
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .04em;
  color: var(--faint);
  text-align: right;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.panel__side { display: flex; align-items: center; gap: 12px; margin-left: auto; min-width: 0; }
.more {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--line);
  color: var(--ink-2);
  text-decoration: none;
  font-size: 11px;
  font-weight: 650;
  white-space: nowrap;
  transition: color .2s, background-color .2s, border-color .2s, transform .2s var(--ease);
}
.more:hover { color: var(--bg-elev); background: var(--ink); border-color: var(--ink); transform: translateY(-1px); }

/* ---------- 30 day chart ---------- */
.chart-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin: 0 0 20px;
}
.chart-stat {
  min-width: 0;
  padding: 12px 14px;
  border-radius: 15px;
  background: var(--surface-3);
  border: 1px solid transparent;
}
.chart-stat__label {
  display: block;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: .10em;
  text-transform: uppercase;
  color: var(--faint);
}
.chart-stat__value {
  display: block;
  margin-top: 4px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -.02em;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.chart-stat__note {
  display: block;
  margin-top: 2px;
  font-size: 10.5px;
  color: var(--faint);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.chart-wrap { position: relative; }
.chart {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 242px;
  margin: 2px 0 30px;
  border-bottom: 1px solid var(--line-strong);
  background-image: linear-gradient(to top, var(--line) 1px, transparent 1px);
  background-size: 100% 25%;
  background-position: 0 100%;
}
.chart.is-static .bar__fill { animation: none; }
.chart.is-empty { height: 168px; margin-bottom: 0; border-bottom-color: var(--line); background-image: none; }
.chart__empty { width: 100%; align-self: center; text-align: center; color: var(--muted); font-size: 13px; }
.chart__avg {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 0;
  border-top: 1px dashed var(--line-strong);
  pointer-events: none;
}
.chart__avg::after {
  content: "日均";
  position: absolute;
  right: 2px;
  top: -16px;
  font-family: var(--mono);
  font-size: 8.5px;
  letter-spacing: .08em;
  color: var(--faint);
  background: var(--surface);
  padding: 0 2px;
}
.bar {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
  border-radius: 7px 7px 3px 3px;
  color: inherit;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.bar__fill {
  display: block;
  width: 100%;
  height: var(--h);
  min-height: 3px;
  border-radius: 7px 7px 3px 3px;
  background: var(--bar-grad);
  opacity: .18;
  transform-origin: bottom;
  animation: grow .7s var(--ease) both;
  animation-delay: calc(var(--i) * 13ms);
  transition: opacity .2s, filter .2s, box-shadow .2s;
}
.bar.is-in-range .bar__fill { opacity: .86; }
.bar.is-today .bar__fill { opacity: 1; box-shadow: 0 8px 20px -7px var(--accent); }
.bar:hover .bar__fill, .bar:focus-visible .bar__fill { opacity: 1 !important; filter: brightness(1.04) saturate(1.08); }
.bar:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.bar__label {
  position: absolute;
  top: calc(100% + 9px);
  left: 50%;
  transform: translateX(-50%);
  color: var(--faint);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: .02em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}
.chart__tip {
  position: absolute;
  z-index: 8;
  left: 0;
  top: 0;
  min-width: 96px;
  padding: 8px 11px;
  border-radius: 12px;
  background: var(--ink);
  color: var(--bg-elev);
  font-size: 11px;
  line-height: 1.35;
  white-space: nowrap;
  text-align: center;
  box-shadow: 0 16px 36px -14px rgba(0, 0, 0, .55);
  opacity: 0;
  transform: translate(-50%, calc(-100% - 2px));
  transition: opacity .16s, transform .18s var(--ease);
  pointer-events: none;
}
.chart__tip.is-show { opacity: 1; transform: translate(-50%, calc(-100% - 12px)); }
.chart__tip b { display: block; font-weight: 700; font-size: 11.5px; }
.chart__tip span { display: block; margin-top: 2px; font-family: var(--mono); font-size: 9.5px; color: color-mix(in srgb, var(--bg-elev) 68%, transparent); }
.chart__tip::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -4px;
  width: 8px;
  height: 8px;
  background: var(--ink);
  transform: translateX(-50%) rotate(45deg);
  border-radius: 1px;
}
.grid2 {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.14fr);
  gap: 16px;
  align-items: stretch;
}
.grid2 .panel { margin-top: 0; }

/* ---------- rows, covers, meters ---------- */
.row {
  display: grid;
  align-items: center;
  gap: 12px;
  padding: 10px;
  border-radius: 14px;
  color: inherit;
  text-decoration: none;
  transition: background-color .18s, transform .2s var(--ease), box-shadow .2s;
}
a.row { -webkit-tap-highlight-color: transparent; }
.row:hover { background: var(--surface-2); transform: translateX(2px); box-shadow: var(--shadow-sm); }
a.row:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.row.is-new { animation: rise .45s var(--ease) both; animation-delay: var(--d, 0ms); }
.artist-row, .track-row { grid-template-columns: 26px 46px minmax(0, 1fr) auto 16px; }
.rank-row { grid-template-columns: 30px 46px minmax(0, 1fr) auto 16px; }
.rank {
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  color: var(--faint);
  font-family: var(--mono);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
}
.rank.is-top {
  background: var(--ink);
  color: var(--bg-elev);
  font-weight: 700;
  box-shadow: 0 6px 14px -7px rgba(0, 0, 0, .55);
}
.row__main { min-width: 0; }
.row__name {
  font-size: 14px;
  font-weight: 650;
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
  height: 3px;
  margin-top: 9px;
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
  opacity: .88;
  transform-origin: left center;
  animation: meter-in .7s var(--ease) both;
  animation-delay: var(--d, 0ms);
}
.row__time { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
.row__time strong { display: block; font-size: 12.5px; font-weight: 700; color: var(--ink); }
.row__time span { display: block; margin-top: 2px; font-family: var(--mono); font-size: 9.5px; color: var(--faint); }
.row__chev {
  justify-self: end;
  color: var(--faint);
  font-size: 17px;
  line-height: 1;
  opacity: .55;
  transition: transform .2s var(--ease), color .2s, opacity .2s;
}
a.row:hover .row__chev { color: var(--accent-ink); opacity: 1; transform: translateX(3px); }
.cover {
  position: relative;
  display: inline-grid;
  place-items: center;
  overflow: hidden;
  flex: 0 0 auto;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--surface-3);
  background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 16%, var(--surface-3)), var(--surface-3));
  color: var(--muted);
  font-weight: 700;
  line-height: 1;
  box-shadow: 0 0 0 1px rgba(26, 24, 20, .05) inset;
}
.cover b { position: relative; z-index: 0; }
.cover img { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; object-fit: cover; transition: transform .4s var(--ease); }
.cover--lg { width: 104px; height: 104px; border-radius: 20px; font-size: 30px; box-shadow: 0 20px 38px -18px rgba(0, 0, 0, .5); }
.cover--sm { width: 46px; height: 46px; border-radius: 12px; font-size: 15px; }
.cover--xs { width: 40px; height: 40px; border-radius: 11px; font-size: 13px; }
.cover--round { border-radius: 50%; }
.cover--xl { width: 168px; height: 168px; border-radius: 28px; font-size: 44px; box-shadow: 0 28px 54px -22px rgba(0, 0, 0, .52); }
.recent { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 26px; }
.recent-row { grid-template-columns: 54px 40px minmax(0, 1fr) auto 16px; }
.recent-row--grouped { grid-template-columns: 54px 40px minmax(0, 1fr) auto 16px; }
.recent--single { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 28px; }
.recent-row__when {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .03em;
  color: var(--faint);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.recent-row__date {
  font-family: var(--mono);
  font-size: 9.5px;
  color: var(--faint);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.list { display: flex; flex-direction: column; }
.list-panel { margin-top: 16px; padding: 10px 12px; }
.list-panel .list { gap: 1px; }
.list .row:last-child { margin-bottom: 0; }

/* ---------- empty / state ---------- */
.empty { padding: 22px 8px; color: var(--muted); font-size: 13px; }
.empty a { color: var(--accent-ink); }
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 34px 18px;
  text-align: center;
  color: var(--muted);
}
.state__icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 4px;
  border-radius: 16px;
  background: var(--surface-3);
  color: var(--faint);
}
.state__icon svg { width: 22px; height: 22px; }
.state__title { font-size: 15px; font-weight: 700; color: var(--ink); letter-spacing: -.01em; }
.state__desc { max-width: 420px; font-size: 12.5px; line-height: 1.7; color: var(--muted); }
.state__action {
  appearance: none;
  margin-top: 8px;
  padding: 8px 15px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: var(--surface-2);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 12px;
  font-weight: 650;
  text-decoration: none;
  cursor: pointer;
  transition: color .2s, background-color .2s, border-color .2s, transform .2s var(--ease);
}
.state__action:hover { background: var(--ink); color: var(--bg-elev); border-color: var(--ink); transform: translateY(-1px); }
.state-card { margin-top: 18px; padding: 48px 24px; }
.state-card .state { padding: 16px; }
.state-card .state__title { font-size: 22px; font-family: var(--serif); }
.state-card .state__desc { font-size: 13.5px; }

/* ---------- footer & controls ---------- */
.footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 26px;
  padding: 6px 6px 0;
  color: var(--faint);
  font-size: 11px;
}
.footer__left { display: flex; align-items: center; gap: 10px; min-width: 0; }
.footer__mark {
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex: 0 0 auto;
  border-radius: 9px;
  background: var(--ink);
  color: var(--bg-elev);
  font-family: var(--mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .03em;
}
.footer__right { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }
.ghost {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  padding: 0 12px;
  color: var(--ink-2);
  font-family: var(--sans);
  font-size: 11.5px;
  font-weight: 650;
  text-decoration: none;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color .2s, background-color .2s, border-color .2s, transform .2s var(--ease);
}
.ghost:hover { color: var(--ink); border-color: var(--line-strong); background: var(--surface-2); transform: translateY(-1px); }
.ghost:active { transform: translateY(0) scale(.98); }
.ghost:disabled { opacity: .6; cursor: progress; }
.ghost svg { width: 13px; height: 13px; }
.refreshbtn.is-loading svg { animation: spin .8s linear infinite; }
.toggle {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  user-select: none;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--muted);
  white-space: nowrap;
  -webkit-tap-highlight-color: transparent;
}
.toggle input {
  appearance: none;
  -webkit-appearance: none;
  position: relative;
  width: 30px;
  height: 18px;
  flex: 0 0 auto;
  margin: 0;
  border: 0;
  border-radius: 999px;
  background: var(--line-strong);
  cursor: pointer;
  transition: background-color .2s;
}
.toggle input::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, .28);
  transition: transform .22s var(--ease);
}
.toggle input:checked { background: var(--accent); }
.toggle input:checked::after { transform: translateX(12px); }
.toggle:hover { color: var(--ink); }
.toggle input:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.totop {
  position: fixed;
  right: 22px;
  bottom: 24px;
  z-index: 35;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  background: var(--surface-2);
  color: var(--ink);
  box-shadow: var(--shadow);
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transform: translateY(8px);
  transition: opacity .22s, transform .25s var(--ease), visibility .22s, background-color .2s, color .2s;
  -webkit-tap-highlight-color: transparent;
}
.totop.is-show { opacity: 1; visibility: visible; transform: none; }
.totop:hover { background: var(--ink); color: var(--bg-elev); }
.totop svg { width: 17px; height: 17px; }

/* ---------- multi-page headings & toolbar ---------- */
.page-head { padding: 20px 2px 0; }
.page-head h1 {
  margin: 9px 0 0;
  font-size: clamp(38px, 5vw, 58px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -.045em;
  text-wrap: balance;
}
.page-head h1::after {
  content: "";
  display: inline-block;
  width: .16em;
  height: .16em;
  margin-left: .14em;
  border-radius: 50%;
  background: var(--accent);
  vertical-align: .1em;
}
.page-sub { margin: 12px 0 0; max-width: 680px; color: var(--muted); font-size: 13.5px; line-height: 1.65; }
.page-head .tabs { margin-top: 22px; }
main { animation: page-in .42s var(--ease) both; }
@keyframes page-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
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
  gap: 9px;
  flex: 1 1 260px;
  max-width: 440px;
  height: 46px;
  padding: 0 10px 0 14px;
  border-radius: 16px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition: border-color .2s, background-color .2s, box-shadow .2s;
}
.search:focus-within {
  border-color: color-mix(in srgb, var(--accent) 65%, transparent);
  background: var(--surface-2);
  box-shadow: 0 0 0 3px var(--accent-soft), var(--shadow-sm);
}
.search > svg { flex: none; width: 16px; height: 16px; color: var(--faint); }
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
.search input::-webkit-search-cancel-button { -webkit-appearance: none; appearance: none; }
.search__key {
  display: inline-grid;
  place-items: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 7px;
  border: 1px solid var(--line);
  background: var(--surface-3);
  color: var(--faint);
  font-family: var(--mono);
  font-size: 10px;
  line-height: 1;
}
.search:focus-within .search__key, .search.has-value .search__key { display: none; }
.search__clear {
  appearance: none;
  display: none;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: 0 0 auto;
  border: 0;
  border-radius: 50%;
  background: var(--surface-3);
  color: var(--muted);
  cursor: pointer;
  transition: color .2s, background-color .2s;
}
.search.has-value .search__clear { display: grid; }
.search__clear:hover { color: var(--ink); background: var(--line-strong); }
.search__clear svg { width: 12px; height: 12px; }
.sort {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 46px;
  padding: 4px;
  border-radius: 16px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.sort__label {
  padding: 0 6px 0 8px;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .08em;
  color: var(--faint);
  white-space: nowrap;
}
.sortbtn {
  appearance: none;
  height: 36px;
  padding: 0 11px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--muted);
  font-family: var(--sans);
  font-size: 12px;
  font-weight: 650;
  white-space: nowrap;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color .2s, background-color .2s, box-shadow .2s, transform .2s var(--ease);
}
.sortbtn:hover { color: var(--ink); background: var(--surface-3); }
.sortbtn:active { transform: scale(.97); }
.sortbtn.is-active { color: var(--bg-elev); background: var(--ink); box-shadow: 0 6px 14px -8px rgba(0, 0, 0, .5); }
.toolbar__count, .toolbar__hint {
  margin-left: auto;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .03em;
  color: var(--faint);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

/* ---------- podium ---------- */
.podium {
  display: grid;
  grid-template-columns: 1.08fr 1fr 1fr;
  gap: 14px;
  margin-top: 20px;
}
.podium__item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 7px;
  min-width: 0;
  min-height: 244px;
  overflow: hidden;
  padding: 20px;
  border-radius: 22px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  color: var(--ink);
  text-decoration: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: transform .28s var(--ease), border-color .25s, box-shadow .28s, background-color .25s;
}
.podium__item:hover { transform: translateY(-4px); border-color: var(--line-strong); background: var(--surface-2); box-shadow: var(--shadow); }
.podium__item:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.podium__item.is-first {
  border-color: rgba(255, 255, 255, .08);
  background: var(--hero-bg);
  color: var(--hero-ink);
  box-shadow: 0 28px 52px -30px rgba(0, 0, 0, .55);
}
.podium__item.is-first:hover { border-color: rgba(255, 255, 255, .16); background: var(--hero-bg); }
.podium__item.is-first::before {
  content: "";
  position: absolute;
  top: -44%;
  right: -22%;
  width: 66%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 122, 69, .45), transparent 68%);
  filter: blur(8px);
  pointer-events: none;
}
.podium__item.is-new { animation: rise .45s var(--ease) both; animation-delay: var(--d, 0ms); }
.podium__rank {
  position: relative;
  z-index: 1;
  font-family: var(--mono);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: .16em;
  color: var(--accent-ink);
}
.podium__item.is-first .podium__rank { color: var(--accent-2); }
.podium__go {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--line);
  color: var(--faint);
  font-size: 13px;
  line-height: 1;
  transition: color .2s, border-color .2s, background-color .2s, transform .25s var(--ease);
}
.podium__item.is-first .podium__go { border-color: rgba(255, 255, 255, .14); color: var(--hero-muted); }
.podium__item:hover .podium__go { background: var(--accent); border-color: var(--accent); color: #fff; transform: rotate(45deg); }
.podium__item .cover { position: relative; z-index: 1; margin-top: 2px; }
.podium__item .cover--lg { width: 86px; height: 86px; border-radius: 18px; font-size: 26px; }
.podium__item.is-first .cover--lg { width: 96px; height: 96px; border-radius: 20px; font-size: 29px; }
.podium__item .cover--round, .cover--xl.cover--round { border-radius: 50%; }
.podium__item:hover .cover img { transform: scale(1.05); }
.podium__name {
  position: relative;
  z-index: 1;
  min-width: 0;
  width: 100%;
  margin-top: 4px;
  font-size: 16px;
  font-weight: 750;
  line-height: 1.3;
  letter-spacing: -.015em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-wrap: balance;
}
.podium__item.is-first .podium__name { font-size: 18px; }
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
.podium__item.is-first .podium__sub { color: var(--hero-muted); }
.podium__meta {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-top: auto;
  padding-top: 6px;
  font-variant-numeric: tabular-nums;
}
.podium__meta b { font-size: 15px; font-weight: 800; letter-spacing: -.02em; }
.podium__meta span { font-family: var(--mono); font-size: 9.5px; color: var(--faint); }
.podium__item.is-first .podium__meta span { color: var(--hero-faint); }

/* ---------- recent page groups ---------- */
#groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
  margin-top: 18px;
}
#groups > .state { grid-column: 1 / -1; border-radius: 22px; border: 1px solid var(--line); background: var(--surface); box-shadow: var(--shadow-sm); }
.group {
  margin: 0;
  padding: 14px 16px 10px;
  border-radius: 22px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.group__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
  padding: 2px 4px 12px;
  border-bottom: 1px solid var(--line);
}
.group__date { font-size: 16px; font-weight: 750; letter-spacing: -.015em; }
.group__sub { margin-left: 8px; font-family: var(--mono); font-size: 9px; letter-spacing: .03em; color: var(--faint); }
.group__meta { display: inline-flex; align-items: center; gap: 9px; white-space: nowrap; }
.group__count { font-family: var(--mono); font-size: 9.5px; color: var(--faint); }
.group__link {
  padding: 4px 9px;
  border-radius: 999px;
  background: var(--surface-3);
  color: var(--ink-2);
  text-decoration: none;
  font-size: 10.5px;
  font-weight: 650;
  transition: color .2s, background-color .2s;
}
.group__link:hover { color: var(--bg-elev); background: var(--ink); }

/* ---------- detail pages ---------- */
.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 8px 2px 16px;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: .03em;
  color: var(--faint);
}
.crumbs a { color: var(--muted); text-decoration: none; transition: color .2s; }
.crumbs a:hover { color: var(--accent-ink); }
.crumbs span[aria-hidden] { opacity: .45; }
.crumbs [aria-current="page"] { color: var(--ink-2); }
.detail-hero {
  position: relative;
  display: flex;
  align-items: center;
  gap: clamp(20px, 3vw, 34px);
  overflow: hidden;
  margin-top: 0;
  padding: clamp(22px, 3vw, 34px);
}
.detail-cover { position: relative; z-index: 1; flex: none; }
.detail-copy { position: relative; z-index: 1; flex: 1; min-width: 0; padding-right: 72px; }
.detail-ambient {
  position: absolute;
  top: -55%;
  right: -8%;
  width: 62%;
  height: 210%;
  z-index: 0;
  background-image: var(--ambient);
  background-position: center;
  background-size: cover;
  filter: blur(54px) saturate(1.35);
  opacity: .42;
  transform: rotate(-8deg) scale(1.08);
  pointer-events: none;
}
.detail-hero--ambient::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(100deg, var(--surface) 0%, var(--surface) 42%, transparent 100%);
  opacity: .72;
  pointer-events: none;
}
html[data-theme="dark"] .detail-ambient { opacity: .34; }
html[data-theme="dark"] .detail-hero--ambient::after { opacity: .62; }
.detail-hero--day { background: var(--surface); }
.detail-hero--day::before {
  content: "";
  position: absolute;
  top: -60%;
  right: -10%;
  width: 56%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 122, 69, .26), transparent 68%);
  filter: blur(10px);
  pointer-events: none;
}
.daymark {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 148px;
  height: 148px;
  border-radius: 28px;
  background: var(--hero-bg);
  color: var(--hero-ink);
  box-shadow: 0 28px 54px -22px rgba(0, 0, 0, .55);
  overflow: hidden;
}
.daymark::before {
  content: "";
  position: absolute;
  top: -40%;
  right: -30%;
  width: 80%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 122, 69, .6), transparent 68%);
}
.daymark__num { position: relative; font-size: 62px; font-weight: 800; line-height: .9; letter-spacing: -.06em; }
.daymark__mon { position: relative; margin-top: 8px; font-family: var(--mono); font-size: 10px; letter-spacing: .2em; text-transform: uppercase; color: var(--accent-2); }
.detail-title {
  margin: 7px 0 0;
  font-size: clamp(28px, 4vw, 44px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -.038em;
  text-wrap: balance;
}
.detail-sub { margin: 10px 0 0; color: var(--muted); font-size: 13.5px; line-height: 1.65; }
.detail-sub a { color: var(--accent-ink); text-decoration: none; text-underline-offset: 3px; }
.detail-sub a:hover { text-decoration: underline; }
.detail-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}
.detail-stats div {
  min-width: 112px;
  padding: 10px 14px 11px;
  border-radius: 15px;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--surface-2) 78%, transparent);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}
@supports not (background: color-mix(in srgb, red 50%, blue)) {
  .detail-stats div { background: var(--surface-2); }
}
.detail-stats span {
  display: block;
  font-family: var(--mono);
  font-size: 8.5px;
  letter-spacing: .11em;
  text-transform: uppercase;
  color: var(--faint);
}
.detail-stats strong {
  display: block;
  margin-top: 4px;
  font-size: 17px;
  font-weight: 750;
  line-height: 1.25;
  letter-spacing: -.01em;
  font-variant-numeric: tabular-nums;
}
.sharebtn {
  position: absolute;
  top: 18px;
  right: 18px;
  z-index: 2;
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--surface-2) 78%, transparent);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  color: var(--muted);
  font-family: var(--sans);
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
  transition: color .2s, border-color .2s, background-color .2s, transform .2s var(--ease);
}
.sharebtn:hover { color: var(--ink); border-color: var(--line-strong); background: var(--surface-2); transform: translateY(-1px); }
.sharebtn:active { transform: scale(.97); }
.sharebtn svg { width: 14px; height: 14px; }
.detail-section { margin-top: 16px; }
.detail-section .panel__head { margin-bottom: 14px; }
.detail-empty { margin-top: 0; padding: 18px; }
.spark {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  height: 136px;
  border-bottom: 1px solid var(--line-strong);
  background-image: linear-gradient(to top, var(--line) 1px, transparent 1px);
  background-size: 100% 33.333%;
  background-position: 0 100%;
}
.spark__bar {
  display: flex;
  align-items: flex-end;
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
  border-radius: 5px 5px 2px 2px;
  color: inherit;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.spark__bar i {
  display: block;
  width: 100%;
  height: var(--h);
  min-height: 2px;
  border-radius: 5px 5px 2px 2px;
  background: var(--bar-grad);
  opacity: .30;
  transform-origin: bottom;
  animation: grow .7s var(--ease) both;
  animation-delay: calc(var(--i) * 12ms);
  transition: opacity .2s, filter .2s;
}
.spark__bar.is-peak i { opacity: 1; box-shadow: 0 6px 16px -6px var(--accent); }
.spark__bar:hover i, .spark__bar:focus-visible i { opacity: .9; filter: brightness(1.04); }
.spark__bar:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.spark.no-anim .spark__bar i { animation: none; }
.spark__labels {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-family: var(--mono);
  font-size: 9px;
  color: var(--faint);
}
.daynav { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-top: 16px; }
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
  font-weight: 650;
  text-decoration: none;
  transition: color .2s, border-color .2s, background-color .2s, transform .2s var(--ease);
}
.daynav a:hover { color: var(--ink); border-color: var(--line-strong); background: var(--surface-2); transform: translateY(-1px); }
.daynav a:nth-child(2) { background: var(--ink); color: var(--bg-elev); border-color: var(--ink); }
.daynav a:nth-child(2):hover { background: var(--accent); border-color: var(--accent); color: #fff; }
.daynav span { opacity: .38; }

/* ---------- album shelf on overview ---------- */
.album-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.album-grid .empty, .album-grid .state { grid-column: 1 / -1; }
.album-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 10px 28px 10px 10px;
  border-radius: 16px;
  border: 1px solid transparent;
  color: inherit;
  text-decoration: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color .18s, border-color .18s, transform .2s var(--ease), box-shadow .2s;
}
.album-card::after {
  content: "↗";
  position: absolute;
  top: 12px;
  right: 11px;
  color: var(--faint);
  font-size: 12px;
  line-height: 1;
  opacity: 0;
  transform: translate(-3px, 3px);
  transition: opacity .2s, transform .25s var(--ease), color .2s;
}
.album-card:hover { background: var(--surface-2); border-color: var(--line); transform: translateY(-2px); box-shadow: var(--shadow-sm); }
.album-card:hover::after { opacity: 1; transform: none; color: var(--accent-ink); }
.album-card:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.album-card.is-new { animation: rise .45s var(--ease) both; animation-delay: var(--d, 0ms); }
.album-card .cover { width: 54px; height: 54px; border-radius: 14px; font-size: 17px; }
.album-card:hover .cover img { transform: scale(1.05); }
.album-card__main { min-width: 0; flex: 1; }
.album-card__name { font-size: 13.5px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.album-card__artist { margin-top: 2px; color: var(--muted); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.album-card__meta { margin-top: 4px; color: var(--faint); font-family: var(--mono); font-size: 9.5px; font-variant-numeric: tabular-nums; }

/* ---------- lyrics ---------- */
.lyrics-panel { overflow: hidden; background-image: radial-gradient(680px 240px at 50% 0%, var(--accent-soft), transparent 72%); background-repeat: no-repeat; }
.lyrics-tools { display: flex; align-items: center; justify-content: flex-end; gap: 10px 13px; margin-left: auto; flex-wrap: wrap; }
.lyrics-tools .toggle { font-size: 11.5px; color: var(--muted); }
.fontctl {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface-3);
}
.fontctl__btn {
  appearance: none;
  height: 24px;
  min-width: 28px;
  padding: 0 7px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
  transition: color .2s, background-color .2s;
}
.fontctl__btn:hover:not(:disabled) { color: var(--ink); background: var(--surface-2); }
.fontctl__btn:disabled { opacity: .35; cursor: default; }
.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: .06em;
  color: var(--faint);
  white-space: nowrap;
}
.status-chip.is-live { color: var(--accent-3); border-color: rgba(35, 124, 108, .35); background: rgba(35, 124, 108, .08); }
.status-chip.is-live::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: currentColor; box-shadow: 0 0 0 3px rgba(35, 124, 108, .16); }
.lyrics {
  position: relative;
  max-height: 480px;
  overflow-y: auto;
  padding: 34px clamp(10px, 5vw, 68px) 38px;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: var(--line-strong) transparent;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 36px, #000 calc(100% - 36px), transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0, #000 36px, #000 calc(100% - 36px), transparent 100%);
}
.lyric-line {
  margin: 0;
  padding: 10px 0;
  text-align: center;
  color: var(--muted);
  opacity: .56;
  transition: color .35s, transform .35s var(--ease), opacity .35s;
}
.lyric-line__text {
  display: block;
  font-family: var(--serif);
  font-size: calc(clamp(15px, 1.9vw, 21px) * var(--lyric-scale, 1));
  font-weight: 500;
  line-height: 1.6;
  letter-spacing: .01em;
  text-wrap: pretty;
}
.lyric-line__trans {
  display: block;
  margin-top: 4px;
  color: var(--faint);
  font-family: var(--sans);
  font-size: calc(12px * var(--lyric-scale, 1));
  line-height: 1.45;
  opacity: .88;
}
.lyric-line.is-current { color: var(--ink); opacity: 1; transform: scale(1.035); }
.lyric-line.is-current .lyric-line__text {
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: var(--accent);
  font-weight: 700;
}
.lyric-line.is-current .lyric-line__trans { color: var(--accent-ink); opacity: .92; font-weight: 600; }
.lyrics.is-hide-trans .lyric-line__trans { display: none; }
.lyrics-empty { padding: 34px 12px 38px; text-align: center; color: var(--muted); font-size: 13px; line-height: 1.8; }
.lyrics-empty__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin: 0 auto 14px;
  border-radius: 18px;
  background: var(--surface-3);
  color: var(--faint);
}
.lyrics-empty__icon svg { width: 23px; height: 23px; }
.lyrics-empty strong { display: block; margin-bottom: 4px; color: var(--ink); font-family: var(--serif); font-size: 19px; letter-spacing: .01em; }
.lyrics-meta { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 6px; color: var(--faint); font-family: var(--mono); font-size: 9.5px; letter-spacing: .08em; }

/* ---------- command palette ---------- */
.palette {
  position: fixed;
  inset: 0;
  z-index: 140;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(64px, 11vh, 132px) 16px 16px;
}
.palette__scrim {
  position: absolute;
  inset: 0;
  background: rgba(12, 11, 9, .52);
  -webkit-backdrop-filter: blur(7px);
  backdrop-filter: blur(7px);
  animation: fade-in .2s ease both;
}
.palette__dialog {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(620px, 100%);
  max-height: min(570px, calc(100vh - 100px));
  overflow: hidden;
  border-radius: 24px;
  border: 1px solid var(--line-strong);
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 40px 100px -24px rgba(0, 0, 0, .62);
  animation: palette-in .26s var(--ease) both;
}
.palette__top {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 15px 16px 15px 18px;
  border-bottom: 1px solid var(--line);
}
.palette__top > svg { flex: none; width: 19px; height: 19px; color: var(--faint); }
.palette__top input {
  flex: 1;
  min-width: 0;
  height: 34px;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 16px;
  letter-spacing: -.005em;
}
.palette__top input::placeholder { color: var(--faint); }
.palette__esc {
  appearance: none;
  flex: none;
  padding: 4px 8px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--surface-3);
  color: var(--faint);
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: .05em;
  cursor: pointer;
  transition: color .2s, background-color .2s;
}
.palette__esc:hover { color: var(--ink); background: var(--surface-2); }
.palette__list {
  flex: 1;
  overflow-y: auto;
  padding: 6px 8px 8px;
  scrollbar-width: thin;
  scroll-padding: 8px;
}
.palette__group {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 10px 5px;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: .15em;
  text-transform: uppercase;
  color: var(--faint);
}
.palette__item {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr) auto;
  align-items: center;
  gap: 11px;
  padding: 8px 10px;
  border-radius: 13px;
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color .12s, color .12s;
}
.palette__item .cover { width: 38px; height: 38px; border-radius: 10px; font-size: 13px; }
.palette__glyph {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background: var(--surface-3);
  color: var(--muted);
  font-family: var(--mono);
  font-size: 11px;
  font-weight: 700;
}
.palette__glyph svg { width: 17px; height: 17px; }
.palette__info { min-width: 0; }
.palette__name { display: block; font-size: 13.5px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.palette__sub { display: block; margin-top: 1px; color: var(--muted); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.palette__kind {
  padding: 3px 7px;
  border-radius: 999px;
  border: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 8.5px;
  letter-spacing: .05em;
  color: var(--faint);
  white-space: nowrap;
}
.palette__item:hover { background: var(--surface-3); }
.palette__item.is-active { background: var(--ink); color: var(--bg-elev); }
.palette__item.is-active .palette__sub, .palette__item.is-active .palette__kind { color: color-mix(in srgb, var(--bg-elev) 62%, transparent); border-color: color-mix(in srgb, var(--bg-elev) 18%, transparent); }
.palette__item.is-active .palette__glyph { background: color-mix(in srgb, var(--bg-elev) 14%, transparent); color: var(--bg-elev); }
.palette mark { background: transparent; color: var(--accent-ink); font-weight: 800; }
.palette__item.is-active mark { color: var(--accent-2); }
html[data-theme="dark"] .palette mark { color: var(--accent-ink); }
html[data-theme="dark"] .palette__item.is-active mark { color: #b9370e; }
.palette__empty { display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 34px 16px 38px; text-align: center; color: var(--muted); font-size: 12.5px; }
.palette__empty strong { font-family: var(--serif); font-size: 18px; color: var(--ink); }
.palette__foot {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 16px;
  border-top: 1px solid var(--line);
  background: var(--surface-3);
  color: var(--faint);
  font-size: 10.5px;
  white-space: nowrap;
  overflow: hidden;
}
.palette__foot span { display: inline-flex; align-items: center; gap: 4px; }
.palette__foot kbd {
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 5px;
  border: 1px solid var(--line);
  background: var(--surface);
  font-family: var(--mono);
  font-size: 8.5px;
  color: var(--muted);
}
.palette__brand { margin-left: auto; font-family: var(--mono); font-size: 9px; letter-spacing: .13em; text-transform: uppercase; }

/* ---------- toast ---------- */
.toasts {
  position: fixed;
  left: 50%;
  bottom: 26px;
  z-index: 170;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: max-content;
  max-width: calc(100vw - 32px);
  transform: translateX(-50%);
  pointer-events: none;
}
.toast {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 16px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--bg-elev);
  font-size: 12.5px;
  font-weight: 650;
  box-shadow: 0 18px 42px -16px rgba(0, 0, 0, .55);
  animation: toast-in .28s var(--ease) both;
}
.toast.is-out { animation: toast-out .22s ease both; }
.toast svg { width: 14px; height: 14px; flex: none; }
.toast--error { background: var(--accent); color: #fff; }

/* ---------- motion ---------- */
.js .panel { opacity: 0; transform: translateY(14px); }
.js .panel.is-in { opacity: 1; transform: none; transition: opacity .6s var(--ease), transform .6s var(--ease); }
.js .state-card.is-in { transition-duration: .3s; }
@keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes grow { from { transform: scaleY(.04); } to { transform: scaleY(1); } }
@keyframes meter-in { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes ping { 0% { transform: scale(1); opacity: .55; } 70%, 100% { transform: scale(3.2); opacity: 0; } }
@keyframes eq { from { transform: scaleY(.3); } to { transform: scaleY(1); } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes palette-in { from { opacity: 0; transform: translateY(12px) scale(.975); } to { opacity: 1; transform: none; } }
@keyframes toast-in { from { opacity: 0; transform: translateY(10px) scale(.96); } to { opacity: 1; transform: none; } }
@keyframes toast-out { to { opacity: 0; transform: translateY(6px) scale(.97); } }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition-duration: .01ms !important;
    transition-delay: 0ms !important;
    scroll-behavior: auto !important;
  }
  .js .panel { opacity: 1; transform: none; }
}
/* ---------- responsive ---------- */
@media (max-width: 1180px) {
  .datepill { display: none; }
  .brand__sub { display: none; }
}
@media (max-width: 1080px) {
  .hero { grid-template-columns: 1fr; }
  .now { min-height: 0; }
  .now__body, .now__idle { padding-top: 18px; }
  .metrics { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .grid2 { grid-template-columns: 1fr; }
  .grid2 .panel { margin-top: 16px; }
  .searchbtn__text { display: none; }
  .searchbtn { padding: 0 7px 0 11px; }
}
@media (max-width: 900px) {
  .mainnav { display: none; }
  .bottomnav {
    position: fixed;
    left: 0;
    right: 0;
    bottom: calc(10px + env(safe-area-inset-bottom));
    z-index: 60;
    display: flex;
    align-items: stretch;
    gap: 2px;
    width: calc(100% - 24px);
    max-width: 470px;
    margin: 0 auto;
    padding: 6px;
    border-radius: 24px;
    border: 1px solid var(--line-strong);
    background: var(--topbar);
    -webkit-backdrop-filter: blur(20px) saturate(1.25);
    backdrop-filter: blur(20px) saturate(1.25);
    box-shadow: var(--shadow-lg);
  }
  .bnav__item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 7px 4px 6px;
    border-radius: 17px;
    color: var(--muted);
    text-decoration: none;
    font-size: 10px;
    font-weight: 650;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition: color .2s, background-color .2s;
  }
  .bnav__item svg { width: 19px; height: 19px; }
  .bnav__item.is-active { color: var(--accent-ink); background: var(--accent-soft); }
  .shell { padding-bottom: calc(98px + env(safe-area-inset-bottom)); }
  .totop { bottom: calc(86px + env(safe-area-inset-bottom)); right: 16px; }
  .toasts { bottom: calc(86px + env(safe-area-inset-bottom)); }
}
@media (max-width: 760px) {
  .shell { padding: 12px 14px 40px; }
  .topbar { top: 8px; padding: 7px 8px 7px 11px; border-radius: 18px; gap: 8px; }
  .brand { gap: 9px; }
  .brand__mark { width: 36px; height: 36px; border-radius: 11px; }
  .brand__mark svg { width: 19px; height: 19px; }
  .brand__title { font-size: 15.5px; }
  .searchbtn { height: 38px; }
  .searchbtn kbd { display: none; }
  .iconbtn { width: 38px; height: 38px; }
  .hero { margin-top: 14px; gap: 12px; }
  .hero__intro { min-height: 268px; padding: 23px 20px; }
  .hero__time { font-size: clamp(54px, 15vw, 86px); margin-top: 16px; }
  .hero__sub { font-size: 12.5px; }
  .hero .tabs { width: 100%; margin-top: 22px; }
  .hero .tab { flex: 1; padding: 8px 4px; }
  .tabs .tab { flex: 1; padding: 8px 10px; }
  .now { padding: 20px; }
  .now__state { margin-left: auto; }
  .metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 12px; }
  .stat { padding: 13px 14px 13px; border-radius: 18px; }
  .stat__value { font-size: 21px; }
  .panel { padding: 18px 16px; border-radius: 22px; }
  .panel__head { align-items: flex-start; flex-direction: column; gap: 8px; margin-bottom: 14px; }
  .panel__note { text-align: left; }
  .panel__side { margin-left: 0; align-items: center; justify-content: space-between; width: 100%; gap: 10px; }
  .panel__side .panel__note { margin-right: auto; }
  .chart-stats { gap: 7px; margin-bottom: 16px; }
  .chart-stat { padding: 10px 10px; border-radius: 13px; }
  .chart-stat__value { font-size: 15px; }
  .chart-stat__note { font-size: 9.5px; }
  .chart { height: 186px; gap: 3px; margin-bottom: 22px; }
  .bar__label { display: none; }
  .chart__avg::after { display: none; }
  .chart__tip { display: none; }
  .recent { grid-template-columns: 1fr; gap: 0; }
  .recent-row { grid-template-columns: 50px 40px minmax(0, 1fr) 14px; }
  .recent-row__date { display: none; }
  .recent-row .row__chev { display: none; }
  .album-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; }
  .album-card { padding: 8px 24px 8px 8px; gap: 10px; }
  .album-card .cover { width: 50px; height: 50px; }
  .page-head { padding: 14px 2px 0; }
  .page-head h1 { font-size: clamp(34px, 10vw, 46px); }
  .page-sub { font-size: 12.5px; margin-top: 10px; }
  .page-head .tabs { width: 100%; margin-top: 18px; }
  .toolbar { margin-top: 14px; gap: 8px; }
  .search { flex-basis: 100%; max-width: none; }
  .sort { max-width: 100%; overflow-x: auto; scrollbar-width: none; }
  .sort::-webkit-scrollbar { display: none; }
  .sort__label { display: none; }
  .sortbtn { padding: 0 12px; }
  .toolbar__count { margin-left: 0; width: 100%; }
  .podium {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    margin: 16px -14px 0;
    padding: 2px 14px 12px;
    scroll-padding: 0 14px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }
  .podium::-webkit-scrollbar { display: none; }
  .podium__item { flex: 0 0 78vw; min-height: 232px; scroll-snap-align: start; padding: 18px; }
  .list-panel { padding: 8px; border-radius: 20px; }
  .rank-row { grid-template-columns: 26px 42px minmax(0, 1fr) auto 12px; gap: 10px; }
  .artist-row, .track-row { grid-template-columns: 24px 42px minmax(0, 1fr) auto 12px; gap: 10px; }
  .rank-row .cover--sm, .artist-row .cover--sm, .track-row .cover--sm { width: 42px; height: 42px; border-radius: 11px; }
  .row { padding: 8px 6px; }
  #groups { grid-template-columns: 1fr; gap: 12px; margin-top: 14px; }
  .recent--single { grid-template-columns: 1fr; }
  .recent-row--grouped { grid-template-columns: 46px 38px minmax(0, 1fr) auto 12px; gap: 9px; }
  .recent-row--grouped .cover { width: 38px; height: 38px; }
  .group { padding: 12px 12px 8px; border-radius: 20px; }
  .detail-hero { align-items: flex-start; gap: 16px; padding: 18px 16px 20px; }
  .detail-copy { padding-right: 38px; }
  .cover--xl { width: 92px; height: 92px; border-radius: 20px; font-size: 30px; }
  .detail-ambient { width: 100%; right: -20%; opacity: .32; }
  .detail-hero--ambient::after { background: linear-gradient(180deg, var(--surface) 0%, transparent 100%); opacity: .55; }
  .detail-title { font-size: 25px; margin-top: 6px; }
  .detail-sub { font-size: 12.5px; margin-top: 8px; }
  .detail-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 16px; }
  .detail-copy .detail-stats { width: 100%; }
  .detail-stats div { min-width: 0; padding: 9px 11px; border-radius: 13px; }
  .detail-stats strong { font-size: 15px; }
  .sharebtn { top: 12px; right: 12px; width: 32px; height: 32px; padding: 0; justify-content: center; }
  .sharebtn span { display: none; }
  .daymark { width: 92px; height: 92px; border-radius: 20px; }
  .daymark__num { font-size: 40px; }
  .daymark__mon { font-size: 8.5px; margin-top: 5px; }
  .spark { height: 104px; gap: 3px; }
  .crumbs { padding: 4px 2px 12px; font-size: 10px; }
  .lyrics-tools { margin-left: 0; justify-content: flex-start; gap: 9px 12px; }
  .lyrics { max-height: 390px; padding: 24px 4px 28px; }
  .lyric-line__text { font-size: calc(15.5px * var(--lyric-scale, 1)); }
  .footer { margin-top: 20px; gap: 10px; padding: 4px 2px 0; }
  .footer__right { gap: 9px; }
  .palette { padding: 56px 12px 12px; }
  .palette__dialog { max-height: calc(100vh - 110px); border-radius: 22px; }
  .palette__foot { gap: 10px; padding: 9px 12px; }
  .palette__brand { display: none !important; }
}
@media (max-width: 520px) {
  .hero__time { font-size: clamp(48px, 14.2vw, 72px); }
  .now__body { gap: 14px; }
  .now__body .cover--lg { width: 84px; height: 84px; border-radius: 18px; }
  .now__title { font-size: 18px; }
  .album-grid { grid-template-columns: 1fr; }
  .album-card .cover { width: 48px; height: 48px; }
  .recent-row { grid-template-columns: 46px minmax(0, 1fr) 12px; gap: 10px; }
  .recent-row .cover { display: none; }
  .recent-row__date { display: none; }
  .recent-row--grouped { grid-template-columns: 44px minmax(0, 1fr) auto 12px; }
  .recent-row--grouped .cover { display: none; }
  .rank-row { grid-template-columns: 24px minmax(0, 1fr) auto 12px; }
  .rank-row .cover { display: none; }
  .artist-row, .track-row { grid-template-columns: 22px minmax(0, 1fr) auto 12px; }
  .artist-row .cover, .track-row .cover { display: none; }
  .podium__item { flex-basis: 82vw; }
  .lyrics-empty { padding: 26px 8px 32px; }
  .chart-stat__note { display: none; }
  .chart-stat { padding: 10px 9px; }
  .chart-stat__value { font-size: 14px; }
  .detail-title { font-size: 22px; }
  .cover--xl { width: 78px; height: 78px; border-radius: 17px; font-size: 26px; }
  .daymark { width: 78px; height: 78px; border-radius: 17px; }
  .daymark__num { font-size: 34px; }
  .daynav a, .daynav span { padding: 7px 11px; font-size: 11px; }
  .toolbar__count { font-size: 9.5px; }
}
@media (max-width: 380px) {
  .brand__title { font-size: 14.5px; }
  .hero__intro { padding: 20px 16px; }
  .hero__time { font-size: 46px; }
  .now { padding: 18px 16px; }
  .stat__value { font-size: 19px; }
  .detail-hero { gap: 12px; }
  .detail-title { font-size: 20px; }
}
`;

const APP = `(function () {
  "use strict";

  var DATA = null;
  var REFRESH = 0;
  var page = "dashboard";
  var active = "today";
  var query = "";
  var sortBy = "time";
  var lyricScale = 1;
  var statsSeq = 0;
  var INDEX = null;
  var palette = { built: false, open: false, items: [], index: 0, lastFocus: null };
  var missingState = false;
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var numFmt = new Intl.NumberFormat("zh-CN");
  var shortDate = new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric" });
  var longDate = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric" });
  var dayStamp = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "short" });
  var clockFmt = new Intl.DateTimeFormat("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false });
  var chromeFmt = new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
  var monthShortFmt = new Intl.DateTimeFormat("en-US", { month: "short" });
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z"></path></svg>';
  var ICON_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>';
  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"></path></svg>';
  var ICON_REFRESH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.6-4.5L4 8"></path><path d="M4 4v4h4"></path><path d="M4 13a8 8 0 0 0 14.6 4.5L20 16"></path><path d="M20 20v-4h-4"></path></svg>';
  var ICON_NOTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="17" cy="16" r="3"></circle></svg>';
  var ICON_ALBUM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="2.4"></circle><path d="M12 3v3M12 18v3"></path></svg>';
  var ICON_ARTIST = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"></path></svg>';
  var ICON_DAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M8 3v4M16 3v4M3 10h18"></path><path d="M8 15h3M13 15h3"></path></svg>';
  var ICON_PAGE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"></rect><path d="M8 9h8M8 13h8M8 17h5"></path></svg>';
  var ICON_EMPTY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"></path><rect x="2.5" y="13" width="4" height="7" rx="1.6"></rect><rect x="17.5" y="13" width="4" height="7" rx="1.6"></rect><path d="M20 20a4 4 0 0 1-4 3h-2"></path></svg>';
  var ICON_WARN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2.8 19a1.4 1.4 0 0 0 1.2 2h16a1.4 1.4 0 0 0 1.2-2z"></path><path d="M12 9v5M12 17.2v.1"></path></svg>';
  var PAGES = [
    { key: "dashboard", href: "dashboard.html", label: "概览", desc: "今日、趋势与排行总览", icon: ICON_PAGE },
    { key: "albums", href: "albums.html", label: "专辑榜", desc: "按聆听时长排列的专辑", icon: ICON_ALBUM },
    { key: "songs", href: "songs.html", label: "歌曲榜", desc: "最常听的单曲排行", icon: ICON_NOTE },
    { key: "artists", href: "artists.html", label: "歌手榜", desc: "陪伴最久的歌手", icon: ICON_ARTIST },
    { key: "recent", href: "recent.html", label: "最近播放", desc: "按日期分组的播放记录", icon: ICON_DAY }
  ];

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
  function stateHtml(opts) {
    opts = opts || {};
    return '<div class="state">' +
      '<span class="state__icon" aria-hidden="true">' + (opts.icon || ICON_EMPTY) + "</span>" +
      '<strong class="state__title">' + esc(opts.title || "还没有记录") + "</strong>" +
      (opts.desc ? '<span class="state__desc">' + esc(opts.desc) + "</span>" : "") +
      (opts.action || "") + "</div>";
  }
  function toast(msg, tone) {
    var box = document.getElementById("toasts");
    if (!box) {
      box = document.createElement("div");
      box.id = "toasts";
      box.className = "toasts";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      document.body.appendChild(box);
    }
    var el = document.createElement("div");
    el.className = "toast" + (tone === "error" ? " toast--error" : "");
    el.innerHTML = (tone === "error" ? ICON_WARN : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>') + "<span>" + esc(msg) + "</span>";
    box.appendChild(el);
    setTimeout(function () {
      el.classList.add("is-out");
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 250);
    }, 2200);
  }
  function copyText(text, done) {
    function fallback() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        done(!!ok);
      } catch (e) { done(false); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else fallback();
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
    if (meta) meta.setAttribute("content", t === "dark" ? "#11110f" : "#f2efe7");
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
    if (btn) {
      btn.addEventListener("click", function () {
        theme = theme === "dark" ? "light" : "dark";
        writeStore("lt.theme", theme);
        applyTheme(theme);
      });
    }
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var sync = function () {
        if (readStore("lt.theme", "")) return;
        theme = mq.matches ? "dark" : "light";
        applyTheme(theme);
      };
      if (mq.addEventListener) mq.addEventListener("change", sync);
      else if (mq.addListener) mq.addListener(sync);
    }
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
  function setRange(k, focusTab) {
    if (!k || !DATA || !DATA.ranges[k] || k === active) return;
    active = k;
    try { sessionStorage.setItem("lt.range", k); } catch (e) {}
    try { history.replaceState(null, "", "#" + k); } catch (e) {}
    renderTabs();
    if (focusTab) {
      var next = document.querySelector('#tabs [data-range="' + k + '"]');
      if (next && next.focus) { try { next.focus({ preventScroll: true }); } catch (e2) { next.focus(); } }
    }
    renderPage(true);
  }
  function bindTabs() {
    var box = document.getElementById("tabs");
    if (!box || box.getAttribute("data-bound") === "1") return;
    box.setAttribute("data-bound", "1");
    box.addEventListener("click", function (event) {
      var b = event.target.closest ? event.target.closest("button[data-range]") : null;
      if (!b) return;
      setRange(b.getAttribute("data-range"), true);
    });
    box.addEventListener("keydown", function (event) {
      var keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
      if (keys.indexOf(event.key) < 0) return;
      var btns = $$("button[data-range]", box);
      if (!btns.length) return;
      var i = btns.indexOf(document.activeElement);
      if (i < 0) i = 0;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") i = (i - 1 + btns.length) % btns.length;
      else if (event.key === "ArrowRight" || event.key === "ArrowDown") i = (i + 1) % btns.length;
      else if (event.key === "Home") i = 0;
      else if (event.key === "End") i = btns.length - 1;
      event.preventDefault();
      setRange(btns[i].getAttribute("data-range"), true);
    });
    window.addEventListener("hashchange", function () {
      if (!DATA || page === "detail") return;
      var hash = "";
      try { hash = String(location.hash || "").replace(/^#/, ""); } catch (e) {}
      if (hash && DATA.ranges[hash] && hash !== active) setRange(hash, false);
    });
  }

  /* ---------- toolbar ---------- */
  function getSort() { return sortBy; }
  function syncSortUI() {
    $$(".sortbtn").forEach(function (b) {
      var on = b.getAttribute("data-sort") === sortBy;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function setupSort() {
    var saved = readStore("lt.sort." + page, "time");
    sortBy = ["time", "plays", "recent", "name"].indexOf(saved) >= 0 ? saved : "time";
    syncSortUI();
    var box = document.getElementById("sort");
    if (!box || box.getAttribute("data-bound") === "1") return;
    box.setAttribute("data-bound", "1");
    box.addEventListener("click", function (event) {
      var b = event.target.closest ? event.target.closest("button[data-sort]") : null;
      if (!b) return;
      var next = b.getAttribute("data-sort");
      if (!next || next === sortBy) return;
      sortBy = next;
      writeStore("lt.sort." + page, next);
      syncSortUI();
      renderPage(true);
    });
  }
  function syncSearchUI() {
    var input = document.getElementById("search");
    if (!input) return;
    var wrap = input.closest(".search");
    var clear = document.getElementById("searchClear");
    var has = !!input.value;
    if (wrap) wrap.classList.toggle("has-value", has);
    if (clear) clear.hidden = !has;
  }
  function clearSearch(focus) {
    var input = document.getElementById("search");
    if (input) {
      input.value = "";
      query = "";
    }
    syncSearchUI();
    renderPage(false);
    if (focus && input) input.focus();
  }
  function bindToolbar() {
    var search = document.getElementById("search");
    if (search && search.getAttribute("data-bound") !== "1") {
      search.setAttribute("data-bound", "1");
      var searchTimer = 0;
      search.addEventListener("input", function () {
        syncSearchUI();
        clearTimeout(searchTimer);
        searchTimer = setTimeout(function () {
          query = search.value;
          renderPage(false);
        }, 90);
      });
      search.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && search.value) {
          event.preventDefault();
          clearSearch(true);
        }
      });
    }
    var clearBtn = document.getElementById("searchClear");
    if (clearBtn && clearBtn.getAttribute("data-bound") !== "1") {
      clearBtn.setAttribute("data-bound", "1");
      clearBtn.addEventListener("click", function () { clearSearch(true); });
    }
    syncSearchUI();
    if (!window.__ltClearBound) {
      window.__ltClearBound = true;
      document.addEventListener("click", function (event) {
        var b = event.target.closest ? event.target.closest("[data-clear-search]") : null;
        if (b) { event.preventDefault(); clearSearch(true); }
      });
    }
    if (!window.__ltShortcut) {
      window.__ltShortcut = true;
      document.addEventListener("keydown", function (event) {
        var tag = String(event.target && event.target.tagName || "").toLowerCase();
        var editing = tag === "input" || tag === "textarea" || tag === "select" || (event.target && event.target.isContentEditable);
        if ((event.metaKey || event.ctrlKey) && !event.altKey && String(event.key || "").toLowerCase() === "k") {
          event.preventDefault();
          if (palette.open) closePalette(); else openPalette();
          return;
        }
        if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !editing) {
          var input = document.getElementById("search");
          if (input) { event.preventDefault(); input.focus(); input.select && input.select(); }
          else { event.preventDefault(); openPalette(); }
        }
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
      '<span class="podium__rank">NO. ' + pad(i + 1) + "</span>" +
      '<span class="podium__go" aria-hidden="true">↗</span>' +
      coverFor(kind, item, kind === "artist" ? "cover--lg cover--round" : "cover--lg", 86, true) +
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
    if (window.__heroRAF) { window.cancelAnimationFrame(window.__heroRAF); window.__heroRAF = 0; }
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
      if (t < 1) window.__heroRAF = requestAnimationFrame(frame);
      else { window.__heroRAF = 0; el.innerHTML = fmtHero(ms); }
    }
    window.__heroRAF = requestAnimationFrame(frame);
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
    var tip = document.getElementById("chartTip");
    if (tip) tip.classList.remove("is-show");
    var days = DATA.days || [];
    var max = 0, sum = 0, activeDays = 0, peakDate = "";
    days.forEach(function (d) {
      var v = Number(d.ms) || 0;
      if (v > 0) activeDays++;
      if (v > max) { max = v; peakDate = d.date; }
      sum += v;
    });
    var avg = days.length ? sum / days.length : 0;
    var start = rangeStart(active);
    box.className = "chart" + (animate ? "" : " is-static");
    var stats = document.getElementById("chartStats");
    if (sum <= 0) {
      box.classList.add("is-empty");
      box.innerHTML = '<div class="chart__empty">还没有记录。播放一首歌，这里会长出第一根柱子。</div>';
      if (stats) stats.innerHTML = "";
      setText("#chartNote", "近 30 天");
      return;
    }
    if (stats) {
      stats.innerHTML =
        '<div class="chart-stat"><span class="chart-stat__label">日均聆听</span><span class="chart-stat__value">' + esc(fmtCompact(avg)) + '</span><span class="chart-stat__note">近 30 天平均</span></div>' +
        '<div class="chart-stat"><span class="chart-stat__label">单日峰值</span><span class="chart-stat__value">' + esc(fmtCompact(max)) + '</span><span class="chart-stat__note">' + esc(peakDate ? shortDate.format(parseDate(peakDate)) : "—") + "</span></div>" +
        '<div class="chart-stat"><span class="chart-stat__label">有记录</span><span class="chart-stat__value">' + activeDays + ' 天</span><span class="chart-stat__note">共 ' + days.length + " 天</span></div>";
    }
    var html = "";
    if (avg > 0 && max > 0) html += '<div class="chart__avg" style="bottom:' + Math.min(100, avg / max * 100).toFixed(1) + '%"></div>';
    html += days.map(function (d, i) {
      var h = Math.max(d.ms > 0 ? 3 : 1, Math.round((d.ms || 0) / (max || 1) * 100));
      var cls = "bar" + (d.date === DATA.today ? " is-today" : "") + (d.date >= start ? " is-in-range" : "");
      var label = (i % 5 === 0 || i === days.length - 1) ? '<span class="bar__label">' + esc(shortDate.format(parseDate(d.date))) + "</span>" : "";
      var dateLabel = longDate.format(parseDate(d.date));
      var dur = fmtDuration(d.ms);
      return '<a class="' + cls + '" style="--h:' + h + '%;--i:' + i + '" href="' + dayHref(d.date) + '" data-date-label="' + esc(dateLabel) + '" data-dur="' + esc(dur) + '" aria-label="' + esc(dateLabel + "，" + dur) + '"><span class="bar__fill"></span>' + label + "</a>";
    }).join("");
    box.innerHTML = html;
    setText("#chartNote", "点击柱子查看当天");
  }
  function bindChartTip() {
    var box = $("#chart");
    var tip = document.getElementById("chartTip");
    if (!box || !tip || box.getAttribute("data-tip-bound") === "1") return;
    box.setAttribute("data-tip-bound", "1");
    function show(bar) {
      if (!bar || window.innerWidth <= 760) return;
      var label = bar.getAttribute("data-date-label") || "";
      var dur = bar.getAttribute("data-dur") || "";
      tip.innerHTML = "<b>" + esc(label) + "</b><span>" + esc(dur) + "</span>";
      var fill = bar.querySelector(".bar__fill");
      var fillH = fill ? fill.getBoundingClientRect().height : 0;
      var x = bar.offsetLeft + bar.offsetWidth / 2;
      x = Math.max(54, Math.min(box.clientWidth - 54, x));
      tip.style.left = x + "px";
      tip.style.top = Math.max(28, box.clientHeight - fillH - 6) + "px";
      tip.classList.add("is-show");
    }
    function hide() { tip.classList.remove("is-show"); }
    box.addEventListener("pointerover", function (e) { var b = e.target.closest ? e.target.closest(".bar") : null; if (b) show(b); });
    box.addEventListener("pointerout", function (e) { if (!e.relatedTarget || !box.contains(e.relatedTarget)) hide(); });
    box.addEventListener("focusin", function (e) { var b = e.target.closest ? e.target.closest(".bar") : null; if (b) show(b); });
    box.addEventListener("focusout", hide);
  }
  function renderTopAlbums(animate) {
    var r = currentRange();
    var list = (r.albums || []).slice(0, 6);
    setText("#albumsNote", r.label || "");
    var box = $("#albums");
    if (!box) return;
    if (!list.length) {
      box.innerHTML = stateHtml({ icon: ICON_ALBUM, title: "还没有专辑记录", desc: "继续播放，这里会慢慢长出你的专辑墙。" });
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
    if (!list.length) { box.innerHTML = stateHtml({ icon: ICON_ARTIST, title: "还没有歌手记录", desc: "继续听，排行会慢慢长出来。" }); return; }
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
    if (!list.length) { box.innerHTML = stateHtml({ icon: ICON_NOTE, title: "还没有歌曲记录", desc: "播放一首歌，档案就会开始生长。" }); return; }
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
    if (!list.length) { box.innerHTML = stateHtml({ icon: ICON_DAY, title: "还没有最近播放", desc: "播放记录会按时间出现在这里。" }); return; }
    box.innerHTML = list.map(function (x, i) { return recentRow(x, animate, i * 28, false); }).join("");
  }
  function estimatedPosition(n) {
    if (!n) return 0;
    var pos = Number(n.position) || 0;
    var dur = Number(n.duration || (n.track && n.track.duration)) || 0;
    if (n.playing && n.updatedAt) {
      // Do not run away if auto-refresh is off and the snapshot is stale.
      pos += Math.min(90000, Math.max(0, Date.now() - (Number(n.updatedAt) || 0)));
    }
    return Math.max(0, Math.min(dur || pos, pos));
  }
  function renderNow() {
    var n = DATA.now;
    var el = $("#nowCard");
    if (!el) return;
    if (!n || !n.track) {
      el.innerHTML = '<div class="now__head">' + eqIcon(true) + '正在播放<span class="now__state">待机</span></div>' +
        '<div class="now__idle"><div class="now__disc" aria-hidden="true">' + ICON_NOTE + '</div><div><strong>静默中</strong><small>Nothing spinning</small></div><p>播放一首歌，这里会显示实时进度。</p></div>';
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
      (found ? '<a class="now__open" href="' + detailHref("song", n.pid) + '">查看歌曲详情 <span aria-hidden="true">→</span></a>' : "") +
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

  /* ---------- ranking pages ---------- */
  var RANK_META = {
    song: { key: "tracks", unit: "首歌", icon: ICON_NOTE, emptyTitle: "还没有歌曲记录", emptyDesc: "播放一首歌，档案就会开始生长。" },
    album: { key: "albums", unit: "张专辑", icon: ICON_ALBUM, emptyTitle: "还没有专辑记录", emptyDesc: "播放一首歌，专辑会自动出现在这里。" },
    artist: { key: "artists", unit: "位歌手", icon: ICON_ARTIST, emptyTitle: "还没有歌手记录", emptyDesc: "继续听，排行会慢慢长出来。" }
  };
  function renderRanking(kind, animate) {
    var meta = RANK_META[kind];
    var r = currentRange();
    var raw = r[meta.key] || [];
    var q = String(query || "").trim();
    setText("#pageSub", (r.label || "") + " · 共 " + fmtNum(raw.length) + " " + meta.unit + " · 按实际播放时长排序");
    var items = sortFilter(raw, kind);
    setText("#count", "显示 " + items.length + " / " + raw.length);
    var podium = $("#podium");
    var list = $("#list");
    var panel = list && list.closest ? list.closest(".list-panel") : null;
    if (panel) { panel.hidden = false; panel.classList.add("is-in"); }
    if (!items.length) {
      var title = q ? "没有匹配的结果" : (raw.length ? "当前范围还没有记录" : meta.emptyTitle);
      var desc = q ? "换个关键词试试，或清除搜索查看全部。" : (raw.length ? "切换统计范围，或继续播放。" : meta.emptyDesc);
      var action = q ? '<button class="state__action" type="button" data-clear-search>清除搜索</button>' : "";
      if (podium) podium.innerHTML = "";
      if (list) list.innerHTML = stateHtml({ icon: meta.icon, title: title, desc: desc, action: action });
      return;
    }
    if (podium) podium.innerHTML = items.slice(0, 3).map(function (x, i) { return podiumCard(kind, x, i, animate); }).join("");
    if (list) {
      var rest = items.slice(3);
      list.innerHTML = rest.length
        ? rest.map(function (x, i) { x._max = items[0].ms; return rowLink(kind, x, i + 4, animate, i * 22); }).join("")
        : "";
      if (panel) panel.hidden = !rest.length;
    }
  }
  function renderSongsPage(animate) { renderRanking("song", animate); }
  function renderAlbumsPage(animate) { renderRanking("album", animate); }
  function renderArtistsPage(animate) { renderRanking("artist", animate); }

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
    setText("#pageSub", (r.label || "") + " 的播放记录 · 按日期分组");
    setText("#count", "显示 " + list.length + " / " + all.length + " 条");
    var box = $("#groups");
    if (!box) return;
    if (!list.length) {
      var title = q ? "没有匹配的播放记录" : (all.length ? "当前范围还没有播放记录" : "还没有播放记录");
      var desc = q ? "换个关键词试试，或清除搜索查看全部。" : "播放一首歌，这里就会开始记录时间线。";
      var action = q ? '<button class="state__action" type="button" data-clear-search>清除搜索</button>' : "";
      box.innerHTML = stateHtml({ icon: ICON_DAY, title: title, desc: desc, action: action });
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
    if (!spark || !spark.length) return stateHtml({ icon: ICON_DAY, title: "还没有趋势数据", desc: "开始播放后，这里会记录最近 30 天的变化。" });
    var max = 0, peak = 0;
    spark.forEach(function (v, i) { if (v > max) { max = v; peak = i; } });
    if (!(max > 0)) return stateHtml({ icon: ICON_DAY, title: "最近 30 天还没有播放记录", desc: "播放一首歌，这里就会长出第一根柱子。" });
    var days = DATA.days || [];
    var bars = spark.map(function (v, i) {
      var h = Math.max(v > 0 ? 3 : 1, Math.round(v / max * 100));
      var cls = "spark__bar" + (i === peak ? " is-peak" : "");
      var d = days[i];
      if (!d) return '<span class="' + cls + '" style="--h:' + h + '%;--i:' + i + '"><i></i></span>';
      var label = longDate.format(parseDate(d.date)) + " · " + (v > 0 ? fmtDuration(v) : "没有播放");
      return '<a class="' + cls + '" style="--h:' + h + '%;--i:' + i + '" href="' + dayHref(d.date) + '" title="' + esc(label) + '" aria-label="' + esc(label) + '"><i></i></a>';
    }).join("");
    var first = days[0] ? shortDate.format(parseDate(days[0].date)) : "";
    var last = days.length ? shortDate.format(parseDate(days[days.length - 1].date)) : "";
    return '<div class="spark' + (animate ? "" : " no-anim") + '" aria-label="最近 30 天每日听歌时长，点击柱子查看当天详情">' + bars + "</div>" +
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
      box.innerHTML = '<div class="panel state-card detail-empty">' + stateHtml({
        icon: ICON_EMPTY,
        title: "没有找到这条记录",
        desc: message,
        action: '<a class="state__action" href="' + backHref + '">' + esc(backLabel) + "</a>"
      }) + "</div>";
    }
    document.documentElement.setAttribute("data-booted", "1");
  }
  function ambientAttr(url) {
    return url ? ' style="--ambient:url(&quot;' + esc(url) + '&quot;)"' : "";
  }
  function ambientDiv(url) {
    return url ? '<div class="detail-ambient" aria-hidden="true"' + ambientAttr(url) + "></div>" : "";
  }
  function shareBtn() {
    return '<button class="sharebtn" type="button" data-share aria-label="复制当前页面链接">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1.1l2-2A5 5 0 0 0 12 4l-1.1 1.1"></path><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1"></path></svg>' +
      "<span>复制链接</span></button>";
  }
  function bindShare() {
    document.addEventListener("click", function (event) {
      var b = event.target.closest ? event.target.closest("[data-share]") : null;
      if (!b) return;
      event.preventDefault();
      copyText(location.href, function (ok) { toast(ok ? "链接已复制" : "复制失败，请手动复制地址栏链接", ok ? "" : "error"); });
    });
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
  function normalizeLyricScale(v) {
    v = Number(v);
    if (!isFinite(v) || v <= 0) v = 1;
    return Math.max(.86, Math.min(1.24, Math.round(v * 100) / 100));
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
    var live = !!(isCurrent && timed && now && now.playing);
    var note = !lines.length ? "未缓存" : isCurrent && timed ? (live ? "正在播放" : "当前歌曲") : "已缓存";
    var tools = "";
    if (hasTrans) {
      tools += '<label class="toggle"><input type="checkbox" id="lyricsTrans"' + (transOn ? " checked" : "") + '><span>翻译</span></label>';
    }
    if (isCurrent && timed) {
      tools += '<label class="toggle"><input type="checkbox" id="lyricsFollow"' + (followOn ? " checked" : "") + '><span>跟随</span></label>';
    }
    if (lines.length) {
      tools += '<span class="fontctl" role="group" aria-label="歌词字号">' +
        '<button class="fontctl__btn" type="button" data-lyric-size="-1" aria-label="减小歌词字号"' + (lyricScale <= .861 ? " disabled" : "") + ">A−</button>" +
        '<button class="fontctl__btn" type="button" data-lyric-size="1" aria-label="放大歌词字号"' + (lyricScale >= 1.239 ? " disabled" : "") + ">A+</button></span>";
    }
    var head = '<div class="panel__head"><div><p class="panel__kicker">01 · 歌词</p><h2>歌词</h2></div>' +
      '<div class="lyrics-tools">' + tools + '<span class="status-chip' + (live ? " is-live" : "") + '">' + esc(note) + "</span></div></div>";
    var body;
    if (!lines.length) {
      body = '<div class="lyrics-empty"><span class="lyrics-empty__icon" aria-hidden="true">' + ICON_NOTE + "</span><strong>歌词还没有缓存</strong>播放这首歌时，插件会自动读取并保存歌词，<br>之后回到这里就能看到逐行歌词。</div>";
    } else {
      body = '<div class="lyrics' + (transOn ? "" : " is-hide-trans") + '" id="lyrics" tabindex="0" aria-label="歌词" style="--lyric-scale:' + lyricScale + '">' +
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
        if (follow.checked) startLyricsSync(pid);
      });
    }
    if (box) {
      var pauseFollow = function () {
        if (!follow || !follow.checked) return;
        follow.checked = false;
        writeStore("lt.lyricFollow", "0");
        toast("已暂停歌词跟随，可随时重新开启");
      };
      box.addEventListener("wheel", pauseFollow, { passive: true });
      box.addEventListener("touchmove", pauseFollow, { passive: true });
    }
    $$(".fontctl__btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dir = Number(btn.getAttribute("data-lyric-size")) || 0;
        lyricScale = normalizeLyricScale(lyricScale + dir * .08);
        writeStore("lt.lyricSize", String(lyricScale));
        if (box) box.style.setProperty("--lyric-scale", String(lyricScale));
        $$(".fontctl__btn").forEach(function (b) {
          var d = Number(b.getAttribute("data-lyric-size")) || 0;
          b.disabled = (d < 0 && lyricScale <= .861) || (d > 0 && lyricScale >= 1.239);
        });
      });
    });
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
    var html = '<section class="panel detail-hero' + (item.cover ? " detail-hero--ambient" : "") + '">' +
      ambientDiv(item.cover) +
      '<div class="detail-cover">' + cover(item.cover, item.name, "cover--xl", 168, true) + "</div>" +
      '<div class="detail-copy"><p class="eyebrow"><b>歌曲</b><span>· Song</span></p>' +
      '<h1 class="detail-title">' + esc(item.name) + "</h1>" +
      '<p class="detail-sub">' + renderArtistLinks(item.artist) + albumLink + "</p>" +
      '<div class="detail-stats">' +
      detailStat("累计时长", esc(fmtDuration(item.ms))) +
      detailStat("完整收听", fmtNum(item.plays) + " 次") +
      detailStat("全部排名", rank ? "#" + rank : "—") +
      detailStat("最近播放", esc(timeAgo(item.last || item.at))) +
      "</div></div>" + shareBtn() + "</section>";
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
    var html = '<section class="panel detail-hero' + (item.cover ? " detail-hero--ambient" : "") + '">' +
      ambientDiv(item.cover) +
      '<div class="detail-cover">' + cover(item.cover, item.name, "cover--xl cover--round", 168, true) + "</div>" +
      '<div class="detail-copy"><p class="eyebrow"><b>歌手</b><span>· Artist</span></p>' +
      '<h1 class="detail-title">' + esc(item.name) + "</h1>" +
      '<p class="detail-sub">' + songs.length + " 首歌进入榜单 · " + (item.plays ? "完整收听 " + fmtNum(item.plays) + " 次" : "暂无完整收听记录") + "</p>" +
      '<div class="detail-stats">' +
      detailStat("累计时长", esc(fmtDuration(item.ms))) +
      detailStat("播放次数", fmtNum(item.plays) + " 次") +
      detailStat("全部排名", rank ? "#" + rank : "—") +
      detailStat("最近播放", esc(timeAgo(item.last || item.at))) +
      "</div></div>" + shareBtn() + "</section>";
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
    var html = '<section class="panel detail-hero' + (item.cover ? " detail-hero--ambient" : "") + '">' +
      ambientDiv(item.cover) +
      '<div class="detail-cover">' + cover(item.cover, item.name, "cover--xl", 168, true) + "</div>" +
      '<div class="detail-copy"><p class="eyebrow"><b>专辑</b><span>· Album</span></p>' +
      '<h1 class="detail-title">' + esc(item.name) + "</h1>" +
      '<p class="detail-sub">' + artistHtml + " · " + esc(tracksText) + "</p>" +
      '<div class="detail-stats">' +
      detailStat("累计时长", esc(fmtDuration(item.ms))) +
      detailStat("完整收听", fmtNum(item.plays) + " 次") +
      detailStat("全部排名", rank ? "#" + rank : "—") +
      detailStat("最近播放", esc(timeAgo(item.last || item.at))) +
      "</div></div>" + shareBtn() + "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">01 · 趋势</p><h2>最近 30 天</h2></div><span class="panel__note">' + esc(sparkNote(item.spark)) + "</span></div>" + renderSpark(item.spark, animate) + "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">02 · 歌曲</p><h2>专辑曲目</h2></div><span class="panel__note">TOP ' + songs.length + "</span></div>" +
      (songs.length ? '<div class="list">' + songs.map(function (t, i) { t._max = songs[0].ms; return rowLink("song", t, i + 1, animate, i * 22); }).join("") + "</div>" : stateHtml({ icon: ICON_NOTE, title: tc > 0 ? "曲目暂未进入歌曲榜" : "还没有曲目记录", desc: tc > 0 ? "这张专辑的歌曲暂未进入前 150 首排行榜，继续播放后会显示在这里。" : "播放这张专辑里的歌曲，曲目会出现在这里。" })) +
      "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">03 · 记录</p><h2>最近播放</h2></div><span class="panel__note">' + recent.length + " 条</span></div>" +
      (recent.length ? '<div class="recent recent--single">' + recent.map(function (x, i) { return recentRow(x, animate, i * 24, false); }).join("") + "</div>" : '<div class="empty">还没有这张专辑的播放记录。</div>') +
      "</section>";
    $("#detail").innerHTML = html;
    document.documentElement.setAttribute("data-booted", "1");
  }

  function renderDayDetail(date) {
    var day = findDay(date);
    var parsed = parseDate(date);
    var valid = !isNaN(parsed.getTime());
    var label = valid ? dayStamp.format(parsed) : (date || "未找到");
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
    var mark = '<div class="daymark" aria-hidden="true"><span class="daymark__num">' + (valid ? parsed.getDate() : "·") + '</span><span class="daymark__mon">' + (valid ? esc(monthShortFmt.format(parsed)) : "DAY") + "</span></div>";
    var html = '<section class="panel detail-hero detail-hero--day">' + mark +
      '<div class="detail-copy"><p class="eyebrow"><b>每日</b><span>· Day</span></p>' +
      '<h1 class="detail-title">' + esc(label) + "</h1>" +
      '<p class="detail-sub">这一天的聆听切片 · 共 ' + (day.uniqueTracks || 0) + " 首歌进入记录</p>" +
      '<div class="detail-stats">' +
      detailStat("总时长", esc(fmtDuration(day.ms))) +
      detailStat("完整收听", fmtNum(day.plays) + " 次") +
      detailStat("歌曲数", fmtNum(day.uniqueTracks) + " 首") +
      detailStat("专辑数", fmtNum(day.albumCount || (day.albums || []).length) + " 张") +
      "</div></div>" + shareBtn() + "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">01 · 歌曲</p><h2>当天最常听</h2></div><span class="panel__note">TOP ' + (day.tracks || []).length + "</span></div>" +
      ((day.tracks || []).length ? '<div class="list">' + day.tracks.map(function (t, i) { t._max = day.tracks[0].ms; return rowLink("song", t, i + 1, false, 0); }).join("") + "</div>" : stateHtml({ icon: ICON_NOTE, title: "这一天还没有歌曲记录" })) +
      "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">02 · 歌手</p><h2>当天常听歌手</h2></div><span class="panel__note">TOP ' + (day.artists || []).length + "</span></div>" +
      ((day.artists || []).length ? '<div class="list">' + day.artists.map(function (a, i) { a._max = day.artists[0].ms; return rowLink("artist", a, i + 1, false, 0, "当天占比 " + Math.round((a.ms || 0) / (day.ms || 1) * 100) + "%"); }).join("") + "</div>" : stateHtml({ icon: ICON_ARTIST, title: "这一天还没有歌手记录" })) +
      "</section>";
    html += '<section class="panel detail-section"><div class="panel__head"><div><p class="panel__kicker">03 · 专辑</p><h2>当天常听专辑</h2></div><span class="panel__note">TOP ' + (day.albums || []).length + "</span></div>" +
      ((day.albums || []).length ? '<div class="list">' + day.albums.map(function (a, i) { a._max = day.albums[0].ms; return rowLink("album", a, i + 1, false, 0); }).join("") + "</div>" : stateHtml({ icon: ICON_ALBUM, title: "这一天还没有专辑记录" })) +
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
  function renderPage(animate, instantReveal) {
    if (!DATA) return;
    if (page === "dashboard") renderDashboardPage(animate);
    else if (page === "albums") renderAlbumsPage(animate);
    else if (page === "songs") renderSongsPage(animate);
    else if (page === "artists") renderArtistsPage(animate);
    else if (page === "recent") renderRecentPage(animate);
    else if (page === "detail") renderDetailPage(animate);
    renderChrome();
    observeReveals(!!instantReveal);
  }

  /* ---------- chrome, scroll & shortcuts ---------- */
  function setupChromeUI() {
    var topbar = document.querySelector(".topbar");
    var toTop = document.getElementById("toTop");
    var onScroll = function () {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (topbar) topbar.classList.toggle("is-scrolled", y > 8);
      if (toTop) toTop.classList.toggle("is-show", y > 560);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (toTop) {
      toTop.addEventListener("click", function () {
        try { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); }
        catch (e) { window.scrollTo(0, 0); }
      });
    }
    var kbd = document.getElementById("searchKbd");
    if (kbd) {
      var mac = /Mac|iPhone|iPad|iPod/.test(String(navigator.platform || navigator.userAgent || ""));
      kbd.textContent = mac ? "⌘K" : "Ctrl K";
    }
    var sbtn = document.getElementById("searchBtn");
    if (sbtn) sbtn.addEventListener("click", function () { openPalette(); });
  }

  /* ---------- command palette ---------- */
  function highlightMatch(text, q) {
    var s = String(text == null ? "" : text);
    if (!q) return esc(s);
    var lower = s.toLowerCase();
    var out = "";
    var i = 0;
    while (i <= s.length) {
      var at = lower.indexOf(q, i);
      if (at < 0) { out += esc(s.slice(i)); break; }
      out += esc(s.slice(i, at)) + "<mark>" + esc(s.slice(at, at + q.length)) + "</mark>";
      i = at + q.length;
      if (!q.length) break;
    }
    return out;
  }
  function fieldScore(text, q) {
    var t = String(text || "").toLowerCase();
    var at = t.indexOf(q);
    if (at < 0) return -1;
    if (at === 0) return 100;
    if (at <= 2) return 72;
    if (at <= 5) return 52;
    return 32;
  }
  function itemScore(fields, q) {
    var best = -1;
    fields.forEach(function (f) { var s = fieldScore(f, q); if (s > best) best = s; });
    return best;
  }
  function palettePageItems(q) {
    return PAGES.map(function (p, i) {
      return {
        group: q ? "页面" : "快速前往",
        kind: p.key === page ? "当前" : "页面",
        href: p.href,
        titleHtml: highlightMatch(p.label, q),
        subHtml: highlightMatch(p.desc, q),
        glyph: p.icon,
        score: q ? itemScore([p.label, p.desc], q) : (100 - i)
      };
    }).filter(function (x) { return x.score >= 0; });
  }
  function buildPaletteItems(raw) {
    var q = String(raw || "").trim().toLowerCase();
    if (!q || !INDEX || !DATA) return palettePageItems("");
    var groups = [];
    var tracks = Object.keys(INDEX.tracks).map(function (k) {
      var t = INDEX.tracks[k];
      var score = itemScore([t.name, t.artist, t.album], q);
      return { score: score, ms: t.ms || 0, item: {
        group: "歌曲", kind: "歌曲", href: detailHref("song", t.pid),
        titleHtml: highlightMatch(t.name, q),
        subHtml: highlightMatch((t.artist || "未知歌手") + (t.album ? " · " + t.album : ""), q),
        cover: t.cover, coverName: t.name
      } };
    }).filter(function (x) { return x.score >= 0; }).sort(function (a, b) { return b.score - a.score || b.ms - a.ms; }).slice(0, 4);
    groups = groups.concat(tracks.map(function (x) { return x.item; }));
    var albums = Object.keys(INDEX.albums).map(function (k) {
      var a = INDEX.albums[k];
      var score = itemScore([a.name, a.artist], q);
      return { score: score, ms: a.ms || 0, item: {
        group: "专辑", kind: "专辑", href: detailHref("album", a.pid),
        titleHtml: highlightMatch(a.name, q),
        subHtml: highlightMatch((a.artist || "未知歌手") + " · " + fmtCompact(a.ms), q),
        cover: a.cover, coverName: a.name
      } };
    }).filter(function (x) { return x.score >= 0; }).sort(function (a, b) { return b.score - a.score || b.ms - a.ms; }).slice(0, 3);
    groups = groups.concat(albums.map(function (x) { return x.item; }));
    var artists = Object.keys(INDEX.artists).map(function (k) {
      var a = INDEX.artists[k];
      var score = itemScore([a.name], q);
      return { score: score, ms: a.ms || 0, item: {
        group: "歌手", kind: "歌手", href: detailHref("artist", a.pid),
        titleHtml: highlightMatch(a.name, q),
        subHtml: highlightMatch("累计 " + fmtCompact(a.ms), q),
        cover: a.cover, coverName: a.name
      } };
    }).filter(function (x) { return x.score >= 0; }).sort(function (a, b) { return b.score - a.score || b.ms - a.ms; }).slice(0, 3);
    groups = groups.concat(artists.map(function (x) { return x.item; }));
    var yesterdayKey = dateKeyFromMs(Date.now() - 86400000);
    var days = (DATA.days || []).map(function (d, i) {
      var dt = parseDate(d.date);
      var label = longDate.format(dt);
      var extra = d.date === DATA.today ? "今天" : d.date === yesterdayKey ? "昨天" : dayStamp.format(dt);
      var score = itemScore([label, dayStamp.format(dt), d.date, extra], q);
      return { score: score, date: d.date, ms: d.ms || 0, item: {
        group: "日期", kind: "每日", href: dayHref(d.date),
        titleHtml: highlightMatch(label + " · " + extra, q),
        subHtml: fmtCompact(d.ms || 0) + " · " + fmtNum(d.uniqueTracks || 0) + " 首歌",
        glyph: ICON_DAY
      } };
    }).filter(function (x) { return x.score >= 0; }).sort(function (a, b) { return b.score - a.score || (a.date < b.date ? 1 : -1); }).slice(0, 2);
    groups = groups.concat(days.map(function (x) { return x.item; }));
    var pages = palettePageItems(q).sort(function (a, b) { return b.score - a.score; }).slice(0, 2);
    groups = groups.concat(pages);
    return groups.slice(0, 10);
  }
  function ensurePalette() {
    if (palette.built) return;
    palette.built = true;
    var wrap = document.createElement("div");
    wrap.className = "palette";
    wrap.id = "palette";
    wrap.hidden = true;
    wrap.innerHTML = '<div class="palette__scrim" data-palette-close></div>' +
      '<div class="palette__dialog" role="dialog" aria-modal="true" aria-label="快速搜索">' +
      '<div class="palette__top">' + ICON_SEARCH +
      '<input id="paletteInput" type="text" placeholder="搜索歌曲、专辑、歌手或日期…" autocomplete="off" spellcheck="false" aria-label="快速搜索" aria-controls="paletteList" aria-autocomplete="list">' +
      '<button class="palette__esc" type="button" data-palette-close>ESC</button></div>' +
      '<div class="palette__list" id="paletteList" role="listbox" aria-label="搜索结果"></div>' +
      '<div class="palette__foot"><span><kbd>↑</kbd><kbd>↓</kbd> 选择</span><span><kbd>↵</kbd> 打开</span><span><kbd>esc</kbd> 关闭</span><span class="palette__brand">Listening Archive</span></div>' +
      "</div>";
    document.body.appendChild(wrap);
    var input = wrap.querySelector("#paletteInput");
    input.addEventListener("input", function () {
      palette.index = 0;
      renderPalette();
    });
    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") { event.preventDefault(); movePalette(1); }
      else if (event.key === "ArrowUp") { event.preventDefault(); movePalette(-1); }
      else if (event.key === "Enter") {
        var it = palette.items[palette.index];
        if (it) { event.preventDefault(); location.href = it.href; }
      } else if (event.key === "Escape") { event.preventDefault(); closePalette(); }
    });
    wrap.addEventListener("click", function (event) {
      if (event.target.closest && event.target.closest("[data-palette-close]")) { event.preventDefault(); closePalette(); }
    });
    wrap.addEventListener("pointermove", function (event) {
      var el = event.target.closest ? event.target.closest(".palette__item") : null;
      if (!el) return;
      var idx = Number(el.getAttribute("data-idx"));
      if (isFinite(idx) && idx !== palette.index) { palette.index = idx; syncPaletteActive(false); }
    });
    wrap.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") return;
      var focusables = $$('input, button, a[href]', wrap).filter(function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    document.addEventListener("keydown", function (event) {
      if (palette.open && event.key === "Escape") { event.preventDefault(); closePalette(); }
    });
  }
  function renderPalette() {
    var list = document.getElementById("paletteList");
    var input = document.getElementById("paletteInput");
    if (!list || !input) return;
    palette.items = buildPaletteItems(input.value);
    if (!palette.items.length) {
      list.innerHTML = '<div class="palette__empty"><strong>没有找到相关内容</strong><span>试试歌曲名、歌手、专辑，或像「12月11日」这样的日期。</span></div>';
      input.removeAttribute("aria-activedescendant");
      return;
    }
    if (palette.index < 0 || palette.index >= palette.items.length) palette.index = 0;
    var html = "";
    var group = "";
    palette.items.forEach(function (it, i) {
      if (it.group !== group) {
        group = it.group;
        html += '<div class="palette__group"><span>' + esc(group) + "</span></div>";
      }
      var visual = it.glyph ? '<span class="palette__glyph" aria-hidden="true">' + it.glyph + "</span>" : cover(it.cover, it.coverName, "", 38);
      html += '<a class="palette__item" id="palette-opt-' + i + '" role="option" aria-selected="false" data-idx="' + i + '" href="' + it.href + '">' +
        visual + '<span class="palette__info"><span class="palette__name">' + it.titleHtml + '</span><span class="palette__sub">' + it.subHtml + "</span></span>" +
        '<span class="palette__kind">' + esc(it.kind) + "</span></a>";
    });
    list.innerHTML = html;
    list.scrollTop = 0;
    syncPaletteActive(false);
  }
  function syncPaletteActive(scroll) {
    var list = document.getElementById("paletteList");
    var input = document.getElementById("paletteInput");
    if (!list) return;
    $$(".palette__item", list).forEach(function (el, i) {
      var on = i === palette.index;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-selected", on ? "true" : "false");
      if (on) {
        if (input && el.id) input.setAttribute("aria-activedescendant", el.id);
        if (scroll && el.scrollIntoView) { try { el.scrollIntoView({ block: "nearest" }); } catch (e) { el.scrollIntoView(false); } }
      }
    });
  }
  function movePalette(delta) {
    if (!palette.items.length) return;
    palette.index = (palette.index + delta + palette.items.length) % palette.items.length;
    syncPaletteActive(true);
  }
  function openPalette() {
    ensurePalette();
    var wrap = document.getElementById("palette");
    if (!wrap) return;
    palette.lastFocus = document.activeElement;
    palette.open = true;
    palette.index = 0;
    wrap.hidden = false;
    document.body.classList.add("is-locked");
    var input = document.getElementById("paletteInput");
    if (input) input.value = "";
    renderPalette();
    if (input) {
      if (window.requestAnimationFrame) requestAnimationFrame(function () { input.focus(); });
      else input.focus();
    }
  }
  function closePalette() {
    if (!palette.open) return;
    palette.open = false;
    var wrap = document.getElementById("palette");
    if (wrap) wrap.hidden = true;
    document.body.classList.remove("is-locked");
    if (palette.lastFocus && palette.lastFocus.focus) {
      try { palette.lastFocus.focus({ preventScroll: true }); } catch (e) { palette.lastFocus.focus(); }
    }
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
        toast(auto ? "已开启自动刷新" : "已关闭自动刷新");
      });
    }
    var btn = document.getElementById("refresh");
    if (btn) btn.addEventListener("click", function () {
      if (missingState) { location.reload(); return; }
      refreshData(false);
    });
  }
  function scheduleRefresh() {
    clearInterval(window.__refreshTimer);
    if (missingState || !auto || REFRESH <= 0) return;
    window.__refreshTimer = setInterval(function () {
      if (document.visibilityState === "visible") refreshData(true);
    }, REFRESH * 1000);
  }
  function refreshData(silent) {
    var btn = document.getElementById("refresh");
    var label = document.getElementById("refreshLabel");
    var started = Date.now();
    if (!silent && btn) {
      btn.disabled = true;
      btn.classList.add("is-loading");
      if (label) label.textContent = "刷新中";
    }
    var prevAt = DATA && DATA.generatedAt;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var lyricBox = document.getElementById("lyrics");
    var lyricTop = lyricBox ? lyricBox.scrollTop : null;
    loadStats(function (data) {
      var changed = !!(data && data.generatedAt !== prevAt);
      if (data) {
        DATA = data;
        buildIndex();
        renderPage(false, true);
        renderChrome();
        if (scrollY) window.scrollTo(0, scrollY);
        if (lyricTop != null) {
          var newBox = document.getElementById("lyrics");
          if (newBox) newBox.scrollTop = lyricTop;
        }
      }
      if (!silent && btn) {
        setTimeout(function () {
          btn.disabled = false;
          btn.classList.remove("is-loading");
          if (label) label.textContent = "刷新";
          if (!data) toast("刷新失败，请重新打开统计页", "error");
          else toast(changed ? "数据已更新" : "已是最新数据");
        }, Math.max(0, 360 - (Date.now() - started)));
      }
    });
  }

  /* ---------- reveal ---------- */
  function observeReveals(instant) {
    if (window.__ltRevealIO) { window.__ltRevealIO.disconnect(); window.__ltRevealIO = null; }
    var els = $$(".panel");
    if (!els.length) return;
    if (instant || reduceMotion || !("IntersectionObserver" in window)) {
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
    }, { rootMargin: "0px 0px -4% 0px", threshold: 0.04 });
    els.forEach(function (el) { io.observe(el); });
    window.__ltRevealIO = io;
  }

  /* ---------- missing ---------- */
  function missing() {
    missingState = true;
    clearInterval(window.__refreshTimer);
    document.documentElement.setAttribute("data-booted", "1");
    var main = document.getElementById("main");
    if (!main) return;
    main.innerHTML = '<h1 class="sr-only">聆听档案 · 听歌统计</h1><div class="panel state-card is-in">' + stateHtml({
      icon: ICON_WARN,
      title: "还没有找到统计数据",
      desc: "请回到 YesPlayMusic 的插件设置，重新加载插件并点击「获取」打开统计页。统计文件 stats.js 会在插件首次生成时创建。",
      action: '<button class="state__action" type="button" id="retryStats">重新读取</button>'
    }) + "</div>";
    var retry = document.getElementById("retryStats");
    if (retry) retry.addEventListener("click", function () { location.reload(); });
  }

  /* ---------- boot ---------- */
  function boot() {
    buildIndex();
    lyricScale = normalizeLyricScale(readStore("lt.lyricSize", "1"));
    if (page !== "detail") {
      setupRange();
      setupSort();
    }
    renderChrome();
    renderTabs();
    bindTabs();
    bindToolbar();
    bindChartTip();
    var searchEl = document.getElementById("search");
    query = searchEl ? (searchEl.value || "") : "";
    renderPage(true);
    scheduleRefresh();
    document.documentElement.setAttribute("data-booted", "1");
  }

  page = document.body.getAttribute("data-page") || "dashboard";
  REFRESH = Math.max(0, Number(document.body.getAttribute("data-refresh")) || 0);
  setupTheme();
  setupChromeUI();
  bindShare();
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
      <div class="chart-stats" id="chartStats"></div>
      <div class="chart-wrap">
        <div class="chart" id="chart" role="group" aria-label="最近 30 天每日听歌时长，点击柱子查看当天详情"></div>
        <div class="chart__tip" id="chartTip" aria-hidden="true"></div>
      </div>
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

const SEARCH_FIELD = (placeholder, label) => `
      <div class="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
        <input id="search" type="search" placeholder="${placeholder}" autocomplete="off" spellcheck="false" aria-label="${label}">
        <kbd class="search__key" aria-hidden="true">/</kbd>
        <button class="search__clear" id="searchClear" type="button" aria-label="清除搜索" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button>
      </div>`;

const SORT_CONTROL = `
      <div class="sort" id="sort" role="group" aria-label="排序方式">
        <span class="sort__label" aria-hidden="true">排序</span>
        <button class="sortbtn is-active" type="button" data-sort="time" aria-pressed="true">时长</button>
        <button class="sortbtn" type="button" data-sort="plays" aria-pressed="false">次数</button>
        <button class="sortbtn" type="button" data-sort="recent" aria-pressed="false">最近</button>
        <button class="sortbtn" type="button" data-sort="name" aria-pressed="false">名称</button>
      </div>`;

const PAGE_HEAD = (cn, en, title, sub, range) => `
    <section class="page-head">
      <p class="eyebrow"><b>${cn}</b><span>· ${en}</span></p>
      <h1>${title}</h1>
      <p class="page-sub" id="pageSub">${sub}</p>
      <div class="tabs" id="tabs" role="group" aria-label="统计范围"></div>
    </section>`;

const MAIN_SONGS = `
    ${PAGE_HEAD("歌曲", "Songs", "歌曲榜", "按实际播放时长排序", "all")}

    <div class="toolbar">
      ${SEARCH_FIELD("搜索歌曲或歌手…", "搜索歌曲或歌手")}
      ${SORT_CONTROL}
      <span class="toolbar__count" id="count" role="status" aria-live="polite"></span>
    </div>

    <div class="podium" id="podium" aria-label="前三名"></div>
    <div class="list panel list-panel" id="list"></div>`;

const MAIN_ALBUMS = `
    ${PAGE_HEAD("专辑", "Albums", "专辑榜", "按实际播放时长排序", "all")}

    <div class="toolbar">
      ${SEARCH_FIELD("搜索专辑或歌手…", "搜索专辑或歌手")}
      ${SORT_CONTROL}
      <span class="toolbar__count" id="count" role="status" aria-live="polite"></span>
    </div>

    <div class="podium" id="podium" aria-label="前三名"></div>
    <div class="list panel list-panel" id="list"></div>`;

const MAIN_ARTISTS = `
    ${PAGE_HEAD("歌手", "Artists", "歌手榜", "按实际播放时长排序", "all")}

    <div class="toolbar">
      ${SEARCH_FIELD("搜索歌手…", "搜索歌手")}
      ${SORT_CONTROL}
      <span class="toolbar__count" id="count" role="status" aria-live="polite"></span>
    </div>

    <div class="podium" id="podium" aria-label="前三名"></div>
    <div class="list panel list-panel" id="list"></div>`;

const MAIN_RECENT = `
    ${PAGE_HEAD("最近", "Timeline", "最近播放", "按日期分组的完整播放记录", "all")}

    <div class="toolbar">
      ${SEARCH_FIELD("搜索记录…", "搜索播放记录")}
      <span class="toolbar__count" id="count" role="status" aria-live="polite"></span>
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
    return '<a class="' + cls + active + '" href="' + item.href + '" data-nav="' + item.key + '"' + current + ">" + item.icon + "<span>" + item.label + "</span></a>";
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
<meta name="theme-color" content="#f2efe7">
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
      <button class="searchbtn" id="searchBtn" type="button" aria-label="快速搜索" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>
        <span class="searchbtn__text">搜索</span>
        <kbd id="searchKbd">Ctrl K</kbd>
      </button>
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
      <button class="ghost refreshbtn" id="refresh" type="button" aria-label="刷新统计数据">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.6-4.5L4 8"></path><path d="M4 4v4h4"></path><path d="M4 13a8 8 0 0 0 14.6 4.5L20 16"></path><path d="M20 20v-4h-4"></path></svg>
        <span id="refreshLabel">刷新</span>
      </button>
      <label class="toggle"><input type="checkbox" id="auto" checked><span>自动刷新</span></label>
    </div>
  </footer>
</div>

<button class="totop" id="toTop" type="button" aria-label="回到顶部">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg>
</button>
<div class="toasts" id="toasts" role="status" aria-live="polite"></div>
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
