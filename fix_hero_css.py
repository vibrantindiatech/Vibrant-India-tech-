
# Inject new hero CSS into style.css (prepend before old hero block)

NEW_CSS = """
/* ==========================================================================
   PREMIUM VIBRANTTECH HERO 2026 — FULL DESIGN SYSTEM
   ========================================================================== */

/* ── SECTION SHELL ─────────────────────────────────────────────────────── */
.vitt-hero {
  position: relative;
  min-height: 100vh;
  padding: 118px 0 0;
  background:
    radial-gradient(ellipse 700px 500px at 75% 38%, rgba(8,102,255,.09) 0%, transparent 68%),
    radial-gradient(ellipse 500px 360px at 18% 70%, rgba(8,102,255,.055) 0%, transparent 65%),
    #f5f8ff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.vhero-container {
  max-width: 1380px;
  width: 100%;
  margin: 0 auto;
  padding: 0 32px;
  position: relative;
  z-index: 10;
}

/* ── DECORATIVE BUBBLES ────────────────────────────────────────────────── */
.vhero-bubble {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  animation: bubbleFloat 8s ease-in-out infinite;
}
.vhero-b1 {
  width: 340px; height: 340px;
  top: -80px; left: -100px;
  background: radial-gradient(circle at 35% 35%, rgba(8,102,255,.18), rgba(8,102,255,.04) 70%);
  filter: blur(28px);
  animation-delay: 0s;
}
.vhero-b2 {
  width: 220px; height: 220px;
  bottom: 80px; left: 60px;
  background: radial-gradient(circle at 35% 35%, rgba(8,102,255,.14), rgba(8,102,255,.02) 70%);
  filter: blur(22px);
  animation-delay: -2.5s;
}
.vhero-b3 {
  width: 280px; height: 280px;
  top: -60px; right: -80px;
  background: radial-gradient(circle at 60% 30%, rgba(99,179,237,.22), rgba(8,102,255,.06) 70%);
  filter: blur(30px);
  animation-delay: -5s;
}
.vhero-b4 {
  width: 180px; height: 180px;
  bottom: 100px; right: 40px;
  background: radial-gradient(circle at 40% 40%, rgba(8,102,255,.12), transparent 70%);
  filter: blur(18px);
  animation-delay: -3.8s;
}
@keyframes bubbleFloat {
  0%,100% { transform: translateY(0) scale(1); }
  50%      { transform: translateY(-22px) scale(1.04); }
}
@media (prefers-reduced-motion: reduce) {
  .vhero-bubble { animation: none; }
}

/* ── TOP ROW: TEXT + VISUAL ────────────────────────────────────────────── */
.vhero-row {
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 20px;
  align-items: center;
  min-height: 540px;
}

/* ── LEFT TEXT COL ─────────────────────────────────────────────────────── */
.vhero-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.vhero-eyebrow {
  font-family: var(--font-main);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: .22em;
  color: #0866FF;
  text-transform: uppercase;
  margin: 0 0 20px;
  opacity: 0;
  transform: translateY(14px);
  animation: fadeUp .55s .12s forwards;
}
.edot { opacity: .6; margin: 0 2px; }

.vhero-heading {
  font-family: var(--font-main);
  font-size: clamp(2.9rem, 4.1vw, 4.55rem);
  font-weight: 900;
  line-height: 1.07;
  letter-spacing: -.035em;
  color: #10182D;
  margin: 0 0 22px;
  opacity: 0;
  transform: translateY(18px);
  animation: fadeUp .6s .26s forwards;
}
.vhero-accent { color: #0866FF; display: block; }

.vhero-sub {
  font-size: 1.02rem;
  line-height: 1.65;
  color: #4a5568;
  max-width: 410px;
  margin: 0 0 34px;
  font-weight: 450;
  opacity: 0;
  transform: translateY(14px);
  animation: fadeUp .6s .4s forwards;
}

.vhero-ctas {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
  opacity: 0;
  transform: translateY(12px);
  animation: fadeUp .6s .54s forwards;
}

.vhero-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 13px 30px;
  border-radius: 9999px;
  background: #0866FF;
  color: #fff;
  font-family: var(--font-main);
  font-weight: 700;
  font-size: .98rem;
  text-decoration: none;
  box-shadow: 0 10px 28px -4px rgba(8,102,255,.45);
  transition: all .24s cubic-bezier(.16,1,.3,1);
  border: none;
  cursor: pointer;
}
.vhero-btn-primary:hover {
  background: #0550cc;
  transform: translateY(-2px);
  box-shadow: 0 16px 36px -4px rgba(8,102,255,.55);
}
.vhero-arrow { transition: transform .22s ease; }
.vhero-btn-primary:hover .vhero-arrow { transform: translateX(4px); }

.vhero-btn-watch {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--font-main);
  font-size: .98rem;
  font-weight: 600;
  color: #10182D;
  padding: 0;
  transition: color .2s ease;
}
.vhero-btn-watch:hover { color: #0866FF; }
.vhero-play {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid rgba(15,23,42,.18);
  color: #10182D;
  background: #fff;
  box-shadow: 0 4px 14px rgba(0,0,0,.1);
  transition: all .22s ease;
  flex-shrink: 0;
}
.vhero-btn-watch:hover .vhero-play {
  border-color: #0866FF;
  color: #0866FF;
  box-shadow: 0 4px 18px rgba(8,102,255,.25);
}

/* ── VISUAL COL ────────────────────────────────────────────────────────── */
.vhero-visual {
  position: relative;
  width: 100%;
  height: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  animation: fadeIn .7s .38s forwards;
}

/* Glow orb */
.vhero-orb {
  position: absolute;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(8,102,255,.22) 0%, rgba(8,102,255,.06) 55%, transparent 75%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  filter: blur(12px);
  pointer-events: none;
  z-index: 0;
}

/* Paper plane */
.vhero-plane {
  position: absolute;
  top: 22px;
  right: 24px;
  z-index: 15;
  animation: planeDrift 5s ease-in-out infinite;
  filter: drop-shadow(0 6px 16px rgba(8,102,255,.35));
}
@keyframes planeDrift {
  0%,100% { transform: translate(0,0) rotate(-8deg); }
  50%      { transform: translate(6px,-10px) rotate(0deg); }
}
@media (prefers-reduced-motion: reduce) { .vhero-plane { animation: none; } }

/* ── SERVICE CARDS ─────────────────────────────────────────────────────── */
.vleft-cards,
.vright-cards {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 11px;
  z-index: 20;
}
.vleft-cards { left: 0; top: 50%; transform: translateY(-50%); }
.vright-cards { right: 0; top: 50%; transform: translateY(-50%); }

.vsvc {
  display: flex;
  align-items: center;
  gap: 11px;
  background: rgba(255,255,255,.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(226,232,240,.9);
  border-radius: 14px;
  padding: 10px 14px 10px 10px;
  box-shadow: 0 6px 22px -4px rgba(15,23,42,.1), 0 1px 4px rgba(15,23,42,.04);
  min-width: 200px;
  max-width: 220px;
  opacity: 0;
  transform: translateY(16px) scale(.95);
  transition: transform .28s ease, box-shadow .28s ease;
}
.vsvc:hover {
  transform: translateY(-3px) scale(1) !important;
  box-shadow: 0 14px 32px -6px rgba(8,102,255,.18);
}

/* Staggered entry animations */
#vs1 { animation: cardIn .5s .62s forwards; }
#vs2 { animation: cardIn .5s .78s forwards; }
#vs3 { animation: cardIn .5s .94s forwards; }
#vs4 { animation: cardIn .5s 1.1s forwards; }
#vs5 { animation: cardIn .5s 1.26s forwards; }
#vs6 { animation: cardIn .5s 1.42s forwards; }

@keyframes cardIn {
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.vsvc-ic {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.vsvc-ic.blue   { background: #0866FF; }
.vsvc-ic.purple { background: #7c3aed; }
.vsvc-ic.teal   { background: #0891b2; }
.vsvc-ic.orange { background: #f97316; }
.vsvc-ic.red    { background: #ef4444; }
.vsvc-ic.green  { background: #10b981; }

.vsvc-tx {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.vsvc-tx b {
  font-size: .82rem;
  font-weight: 700;
  color: #10182D;
  line-height: 1.25;
}
.vsvc-tx span {
  font-size: .72rem;
  color: #64748b;
  font-weight: 450;
  line-height: 1.3;
}

/* ── LAPTOP MOCKUP ─────────────────────────────────────────────────────── */
.vlaptop {
  position: relative;
  z-index: 10;
  filter: drop-shadow(0 30px 60px rgba(15,23,42,.2));
  animation: laptopRise .7s .44s both;
}
@keyframes laptopRise {
  from { opacity:0; transform: translateY(28px) scale(.96); }
  to   { opacity:1; transform: translateY(0) scale(1); }
}

.vlaptop-screen {
  width: 480px;
  background: #e2e8f0;
  border-radius: 16px 16px 0 0;
  overflow: hidden;
  border: 2px solid #cbd5e1;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.5);
}

/* Chrome bar */
.vlaptop-chrome {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f1f5f9;
  padding: 7px 12px;
  border-bottom: 1px solid #e2e8f0;
}
.vldots { display: flex; gap: 5px; }
.vldots span {
  width: 9px; height: 9px;
  border-radius: 50%;
  display: block;
}
.vldots .r { background: #ef4444; }
.vldots .y { background: #f59e0b; }
.vldots .g { background: #10b981; }
.vlurl {
  flex: 1;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: .68rem;
  color: #64748b;
  padding: 3px 10px;
  font-family: var(--font-mono);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.vlav {
  width: 24px; height: 24px;
  border-radius: 50%;
  background: #0866FF;
  color: #fff;
  font-size: .62rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Dashboard */
.vldash {
  display: flex;
  background: #fff;
  height: 310px;
}

/* Sidebar */
.vlsb {
  width: 36px;
  background: #f8fafc;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  flex-shrink: 0;
}
.vlsb-logo {
  width: 24px; height: 24px;
  background: #eff6ff;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}
.vlsb-i {
  width: 18px; height: 4px;
  background: #e2e8f0;
  border-radius: 2px;
}
.vlsb-i.a { background: #0866FF; border-radius: 2px; }

/* Main dashboard */
.vldash-main {
  flex: 1;
  padding: 12px 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.vldash-hd { margin-bottom: 2px; }
.vld-gr {
  font-size: .68rem;
  color: #94a3b8;
  font-weight: 500;
  margin: 0 0 2px;
}
.vld-ti {
  font-size: .9rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
  line-height: 1.2;
}

/* KPI cards */
.vldash-kpis {
  display: flex;
  gap: 8px;
}
.vlkpi {
  flex: 1;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 7px 9px;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.vlkv {
  font-size: .82rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1;
}
.vlkl {
  font-size: .6rem;
  color: #94a3b8;
}
.vlkb {
  font-size: .6rem;
  font-weight: 700;
  color: #10b981;
  margin-top: 2px;
}

/* Charts area */
.vldash-charts {
  display: flex;
  gap: 10px;
  flex: 1;
  min-height: 0;
}
.vldash-area {
  flex: 1;
  position: relative;
  min-height: 0;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  padding: 6px 6px 18px;
}
.vlchart-badge {
  position: absolute;
  top: 6px;
  right: 8px;
  background: rgba(16,185,129,.12);
  color: #10b981;
  font-size: .6rem;
  font-weight: 800;
  padding: 2px 6px;
  border-radius: 6px;
  z-index: 2;
}
.vlchart-svg {
  width: 100%;
  height: 80%;
  display: block;
}
.vlchart-lbl {
  display: flex;
  justify-content: space-between;
  padding: 0 4px;
  position: absolute;
  bottom: 4px;
  left: 6px;
  right: 6px;
}
.vlchart-lbl span {
  font-size: .54rem;
  color: #94a3b8;
}
.vldash-bars {
  width: 52px;
  display: flex;
  align-items: flex-end;
  gap: 4px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 8px 6px 6px;
}
.vlbar {
  flex: 1;
  background: linear-gradient(180deg, #93c5fd, #3b82f6);
  border-radius: 3px 3px 0 0;
  min-width: 5px;
  transition: height .6s ease;
}
.vlbar.hi {
  background: linear-gradient(180deg, #60a5fa, #0866FF);
  box-shadow: 0 0 8px rgba(8,102,255,.4);
}

/* Laptop base */
.vlaptop-base {
  width: 100%;
  height: 14px;
  background: linear-gradient(180deg, #cbd5e1, #e2e8f0);
  border-radius: 0 0 4px 4px;
  border: 2px solid #cbd5e1;
  border-top: none;
  display: flex;
  justify-content: center;
}
.vlaptop-hinge {
  width: 60px;
  height: 6px;
  background: #b8c4d4;
  border-radius: 0 0 4px 4px;
  margin-top: 4px;
}

/* ── SVG CONNECTOR ARROWS ──────────────────────────────────────────────── */
.vhero-arrows {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 5;
}
.varrow {
  stroke-dasharray: 5 4;
  animation: dashMove 2s linear infinite;
  opacity: .55;
}
@keyframes dashMove {
  to { stroke-dashoffset: -18; }
}
@media (prefers-reduced-motion: reduce) { .varrow { animation: none; } }

/* ── STATS BAR ─────────────────────────────────────────────────────────── */
.vhero-stats {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0;
  padding: 22px 32px;
  margin: 32px -32px 0;
  background: rgba(255,255,255,.85);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(226,232,240,.85);
  border-bottom: 1px solid rgba(226,232,240,.85);
  opacity: 0;
  animation: fadeIn .6s 1.55s forwards;
}
.vhstat {
  display: flex;
  align-items: center;
  gap: 12px;
}
.vhstat-ic {
  width: 44px;
  height: 44px;
  background: rgba(8,102,255,.07);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.vhstat-tx {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.vhstat-n {
  font-size: 1.32rem;
  font-weight: 900;
  color: #0f172a;
  line-height: 1;
  letter-spacing: -.02em;
}
.vhstat-l {
  font-size: .73rem;
  color: #64748b;
  font-weight: 500;
  white-space: nowrap;
}
.vhstat-div {
  width: 1px;
  height: 38px;
  background: rgba(15,23,42,.1);
}

/* ── TRUSTED BRANDS ────────────────────────────────────────────────────── */
.vhero-trusted {
  padding: 26px 0 32px;
  opacity: 0;
  animation: fadeIn .6s 1.75s forwards;
}
.vtrusted-hd {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}
.vtl {
  flex: 1;
  height: 1px;
  background: rgba(15,23,42,.1);
}
.vtt {
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .18em;
  color: #94a3b8;
  white-space: nowrap;
}
.vtrusted-logos {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.vtlogo {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border: 1px solid rgba(226,232,240,.85);
  border-radius: 12px;
  padding: 10px 18px;
  height: 56px;
  flex: 1;
  min-width: 90px;
  max-width: 160px;
  box-shadow: 0 2px 8px rgba(15,23,42,.04);
  transition: all .25s ease;
}
.vtlogo:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(8,102,255,.12);
  border-color: rgba(8,102,255,.2);
}
.vtlogo img {
  max-height: 34px;
  width: auto;
  object-fit: contain;
  filter: grayscale(30%);
  transition: filter .25s ease;
}
.vtlogo:hover img { filter: grayscale(0); }

/* ── SHARED KEYFRAMES ──────────────────────────────────────────────────── */
@keyframes fadeUp {
  to { opacity:1; transform: translateY(0); }
}
@keyframes fadeIn {
  to { opacity:1; }
}

/* ── RESPONSIVE ────────────────────────────────────────────────────────── */
@media (max-width: 1200px) {
  .vhero-row { grid-template-columns: 380px 1fr; }
  .vlaptop-screen { width: 420px; }
  .vleft-cards { left: -10px; }
  .vright-cards { right: -10px; }
}
@media (max-width: 1024px) {
  .vhero-row { grid-template-columns: 340px 1fr; gap: 12px; }
  .vlaptop-screen { width: 380px; }
  .vsvc { min-width: 176px; max-width: 196px; }
  .vleft-cards { left: -6px; }
  .vright-cards { right: -6px; }
}
@media (max-width: 900px) {
  .vhero-row {
    grid-template-columns: 1fr;
    text-align: left;
  }
  .vhero-visual {
    height: auto;
    flex-direction: column;
    gap: 16px;
  }
  .vleft-cards,
  .vright-cards {
    position: static;
    transform: none;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
  .vsvc { min-width: 155px; }
  .vlaptop { order: -1; }
  .vhero-arrows { display: none; }
  .vhero-plane { top: 8px; right: 8px; }
}
@media (max-width: 640px) {
  .vitt-hero { padding-top: 100px; }
  .vhero-heading { font-size: 2.4rem; }
  .vlaptop-screen { width: 100%; max-width: 340px; }
  .vldash { height: 240px; }
  .vhero-stats {
    flex-wrap: wrap;
    gap: 16px;
    justify-content: center;
    padding: 18px 20px;
    margin: 24px -20px 0;
  }
  .vhstat-div { display: none; }
  .vtrusted-logos { justify-content: center; }
  .vtlogo { min-width: 80px; flex: 0 0 calc(33% - 10px); }
}
"""

css_path = 'css/style.css'
with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

# Inject right before the old hero section marker
marker = '/* ==========================================================================\n   PIXEL-PERFECT HERO SECTION STYLES (MATCHING REFERENCE)\n   ========================================================================== */'
idx = css.find(marker)
if idx == -1:
    # append at end
    out = css + '\n' + NEW_CSS
    print('Appended CSS (marker not found)')
else:
    out = css[:idx] + NEW_CSS + '\n' + css[idx:]
    print(f'Injected CSS at position {idx}')

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(out)
print(f'CSS written: {len(css)} -> {len(out)} chars')
