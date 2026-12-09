# update_pixel_perfect.py
with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Update SVG arrows inside vhero-visual with exact 1000x580 coordinates
NEW_ARROWS = '''            <!-- Connecting Curved Arrows Overlay -->
            <svg class="vhero-arrows" aria-hidden="true" viewBox="0 0 1000 580" fill="none">
              <defs>
                <marker id="vArrowHead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0 0 L8 4 L0 8 Z" fill="#0866FF" fill-opacity="0.85" />
                </marker>
              </defs>
              <!-- Left 3 arrows pointing to laptop -->
              <path class="varrow-path" d="M 285 75 C 335 75, 365 115, 415 155" stroke="#0866FF" stroke-width="1.8" stroke-dasharray="6 5" marker-end="url(#vArrowHead)" />
              <path class="varrow-path" d="M 255 245 C 305 245, 340 248, 385 250" stroke="#0866FF" stroke-width="1.8" stroke-dasharray="6 5" marker-end="url(#vArrowHead)" />
              <path class="varrow-path" d="M 270 415 C 320 415, 355 385, 395 350" stroke="#0866FF" stroke-width="1.8" stroke-dasharray="6 5" marker-end="url(#vArrowHead)" />
              <!-- Right 3 arrows pointing to laptop -->
              <path class="varrow-path" d="M 740 85 C 690 85, 675 125, 650 160" stroke="#0866FF" stroke-width="1.8" stroke-dasharray="6 5" marker-end="url(#vArrowHead)" />
              <path class="varrow-path" d="M 765 255 C 720 255, 695 260, 665 265" stroke="#0866FF" stroke-width="1.8" stroke-dasharray="6 5" marker-end="url(#vArrowHead)" />
              <path class="varrow-path" d="M 745 425 C 700 425, 680 395, 655 365" stroke="#0866FF" stroke-width="1.8" stroke-dasharray="6 5" marker-end="url(#vArrowHead)" />
            </svg>'''

arrow_start = html.find('<!-- Connecting Curved Arrows Overlay -->')
arrow_end = html.find('</svg>', arrow_start) + 6
if arrow_start != -1 and arrow_end != -1:
    html = html[:arrow_start] + NEW_ARROWS + html[arrow_end:]
    print("Updated SVG arrows in index.html")

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)

# Update style.css
with open('css/style.css', 'r', encoding='utf-8') as f:
    css = f.read()

marker_start = '/* ==========================================================================\n   PREMIUM VIBRANTTECH 3D HERO SYSTEM 2026'
idx = css.find(marker_start)

PERFECT_CSS = '''/* ==========================================================================
   PREMIUM VIBRANTTECH 3D HERO SYSTEM 2026
   ========================================================================== */

/* ── CATALOG PILL BUTTON (NAVBAR) ────────────────────────────────────────── */
.nav-catalog-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 22px;
  background: #edf5ff;
  color: #0866FF;
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.90rem;
  font-weight: 600;
  border-radius: 999px;
  text-decoration: none;
  transition: all 0.25s ease;
  border: 1px solid rgba(8, 102, 255, 0.12);
}
.nav-catalog-btn:hover {
  background: #dbeafe;
  transform: translateY(-1px);
  color: #0052cc;
  box-shadow: 0 4px 12px rgba(8, 102, 255, 0.15);
}

/* ── SECTION SHELL ─────────────────────────────────────────────────────── */
.vitt-hero {
  position: relative;
  min-height: 100vh;
  padding: 110px 0 24px;
  background:
    radial-gradient(ellipse 1000px 700px at 70% 36%, rgba(8, 102, 255, 0.08) 0%, transparent 68%),
    radial-gradient(ellipse 700px 500px at 15% 65%, rgba(8, 102, 255, 0.05) 0%, transparent 65%),
    #ffffff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.vhero-container {
  max-width: 1560px;
  width: 100%;
  margin: 0 auto;
  padding: 0 40px;
  position: relative;
  z-index: 10;
}

/* ── DECORATIVE 3D AMBIENT BUBBLES ─────────────────────────────────────── */
.vhero-bubble {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
  animation: vBubbleFloat 9s ease-in-out infinite;
}
.vhero-b1 {
  width: 440px; height: 440px;
  top: -80px; left: -100px;
  background: radial-gradient(circle at 35% 35%, rgba(8, 102, 255, 0.15), rgba(8, 102, 255, 0.02) 70%);
  filter: blur(38px);
  animation-delay: 0s;
}
.vhero-b2 {
  width: 300px; height: 300px;
  bottom: 100px; left: 30px;
  background: radial-gradient(circle at 35% 35%, rgba(8, 102, 255, 0.12), rgba(8, 102, 255, 0.02) 70%);
  filter: blur(32px);
  animation-delay: -3s;
}
.vhero-b3 {
  width: 380px; height: 380px;
  top: -60px; right: -80px;
  background: radial-gradient(circle at 60% 30%, rgba(59, 130, 246, 0.18), rgba(8, 102, 255, 0.04) 70%);
  filter: blur(38px);
  animation-delay: -5.5s;
}
.vhero-b4 {
  width: 260px; height: 260px;
  bottom: 60px; right: 40px;
  background: radial-gradient(circle at 40% 40%, rgba(8, 102, 255, 0.12), transparent 70%);
  filter: blur(30px);
  animation-delay: -2s;
}
@keyframes vBubbleFloat {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-22px) scale(1.04); }
}

/* ── TOP HERO ROW (GRID) ───────────────────────────────────────────────── */
.vhero-row {
  display: grid;
  grid-template-columns: 480px 1fr;
  gap: 30px;
  align-items: center;
  min-height: 580px;
  position: relative;
}

/* ── LEFT COLUMN ───────────────────────────────────────────────────────── */
.vhero-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  z-index: 15;
}

.vhero-eyebrow {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: #0866FF;
  text-transform: uppercase;
  margin: 0 0 18px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.vhero-eyebrow .edot {
  color: #0866FF;
  font-size: 1.1rem;
  line-height: 0;
}

.vhero-heading {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 4.1rem;
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.035em;
  color: #10182D;
  margin: 0 0 20px;
}
.vhero-heading .vhero-accent {
  color: #0866FF;
  display: inline-block;
  position: relative;
}

.vhero-sub {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 1.08rem;
  line-height: 1.62;
  color: #556987;
  margin: 0 0 32px;
  max-width: 460px;
}

.vhero-ctas {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.vhero-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  background: #0866FF;
  color: #ffffff !important;
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.98rem;
  font-weight: 600;
  border-radius: 999px;
  text-decoration: none;
  box-shadow: 0 10px 24px rgba(8, 102, 255, 0.32);
  transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}
.vhero-btn-primary:hover {
  background: #0052cc;
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(8, 102, 255, 0.42);
  color: #ffffff !important;
}
.vhero-btn-primary .vhero-arrow {
  transition: transform 0.25s ease;
}
.vhero-btn-primary:hover .vhero-arrow {
  transform: translateX(4px);
}

.vhero-btn-watch {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  background: transparent;
  color: #10182D;
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.98rem;
  font-weight: 600;
  border: 1px solid rgba(16, 24, 45, 0.14);
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.25s ease;
}
.vhero-btn-watch:hover {
  background: #f0f6ff;
  border-color: #0866FF;
  color: #0866FF;
  transform: translateY(-2px);
}
.vhero-play {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #edf5ff;
  color: #0866FF;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 2px;
}

/* ── RIGHT VISUAL: 3D LAPTOP & FLOATING CARDS ──────────────────────────── */
.vhero-visual {
  position: relative;
  width: 100%;
  min-height: 580px;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
}

.vhero-backdrop-glow {
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(8, 102, 255, 0.16) 0%, rgba(8, 102, 255, 0) 70%);
  filter: blur(48px);
  z-index: 1;
  pointer-events: none;
}

.vhero-laptop-wrap {
  position: relative;
  z-index: 8;
  width: 100%;
  max-width: 780px;
  margin: 0 auto;
  transition: transform 0.4s ease;
}
.vhero-laptop-wrap:hover {
  transform: translateY(-5px);
}

.vhero-laptop-3d-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  filter: drop-shadow(0 25px 50px rgba(8, 102, 255, 0.18));
}

/* ── 3D FLOATING SERVICE CARDS ─────────────────────────────────────────── */
.vhero-card {
  position: absolute;
  z-index: 25;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 13px 22px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(246, 250, 255, 0.92) 100%);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  border: 1.5px solid rgba(255, 255, 255, 0.98);
  box-shadow: 0 20px 42px -10px rgba(8, 102, 255, 0.14), 0 4px 12px rgba(0, 0, 0, 0.04), inset 0 2px 3px rgba(255, 255, 255, 1);
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease;
  transform-style: preserve-3d;
  user-select: none;
}
.vhero-card:hover {
  transform: translateY(-8px) scale(1.05) !important;
  box-shadow: 0 28px 56px -12px rgba(8, 102, 255, 0.25), 0 8px 20px rgba(0, 0, 0, 0.06);
  border-color: rgba(8, 102, 255, 0.45);
}

/* Precise card coordinates around laptop matching reference */
.vcard-1 {
  top: 25px;
  left: 20px;
  transform: perspective(900px) rotateY(6deg) translateY(0);
}
.vcard-2 {
  top: 195px;
  left: -10px;
  transform: perspective(900px) rotateY(6deg) translateY(0);
}
.vcard-3 {
  bottom: 35px;
  left: 5px;
  transform: perspective(900px) rotateY(6deg) translateY(0);
}

.vcard-4 {
  top: 30px;
  right: 15px;
  transform: perspective(900px) rotateY(-6deg) translateY(0);
}
.vcard-5 {
  top: 200px;
  right: -10px;
  transform: perspective(900px) rotateY(-6deg) translateY(0);
}
.vcard-6 {
  bottom: 40px;
  right: 10px;
  transform: perspective(900px) rotateY(-6deg) translateY(0);
}

.vcard-icon {
  width: 50px;
  height: 50px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  flex-shrink: 0;
}
.icon-blue   { background: linear-gradient(135deg, #3b82f6, #0866ff); box-shadow: 0 10px 22px rgba(8, 102, 255, 0.40); }
.icon-purple { background: linear-gradient(135deg, #a855f7, #7c3aed); box-shadow: 0 10px 22px rgba(124, 58, 237, 0.40); }
.icon-teal   { background: linear-gradient(135deg, #10b981, #059669); box-shadow: 0 10px 22px rgba(16, 185, 129, 0.40); }
.icon-orange { background: linear-gradient(135deg, #fb923c, #ea580c); box-shadow: 0 10px 22px rgba(234, 88, 12, 0.40); }
.icon-pink   { background: linear-gradient(135deg, #f43f5e, #e11d48); box-shadow: 0 10px 22px rgba(225, 29, 72, 0.40); }
.icon-cyan   { background: linear-gradient(135deg, #06b6d4, #0284c7); box-shadow: 0 10px 22px rgba(6, 182, 212, 0.40); }

.vcard-info {
  display: flex;
  flex-direction: column;
}
.vcard-title {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.94rem;
  font-weight: 700;
  color: #10182D;
  margin: 0 0 3px;
  line-height: 1.25;
}
.vcard-desc {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.75rem;
  color: #64748B;
  margin: 0;
  line-height: 1.3;
  white-space: nowrap;
}

/* ── CONNECTING ARROWS SVG ─────────────────────────────────────────────── */
.vhero-arrows {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 12;
}
.varrow-path {
  stroke: #0866FF;
  stroke-width: 1.8;
  stroke-dasharray: 6 5;
  stroke-linecap: round;
  animation: varrowPulse 3s linear infinite;
}
@keyframes varrowPulse {
  to { stroke-dashoffset: -44; }
}

/* ── 5 STATS BAR ───────────────────────────────────────────────────────── */
.vhero-stats {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 36px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-radius: 20px;
  border: 1px solid rgba(8, 102, 255, 0.08);
  box-shadow: 0 10px 30px rgba(8, 102, 255, 0.05);
  margin-top: 30px;
}
.vhstat {
  display: flex;
  align-items: center;
  gap: 14px;
}
.vhstat-ic {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #edf5ff;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0866FF;
  flex-shrink: 0;
}
.vhstat-tx {
  display: flex;
  flex-direction: column;
}
.vhstat-n {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 1.45rem;
  font-weight: 800;
  color: #10182D;
  line-height: 1.1;
}
.vhstat-l {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.82rem;
  color: #64748B;
  font-weight: 500;
}
.vhstat-div {
  width: 1px;
  height: 40px;
  background: rgba(8, 102, 255, 0.1);
}

/* ── TRUSTED BRANDS STRIP ──────────────────────────────────────────────── */
.vhero-trusted {
  margin-top: 35px;
  padding-bottom: 20px;
}
.vtrusted-hd {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 22px;
}
.vtl {
  flex: 1;
  max-width: 180px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(8, 102, 255, 0.2), transparent);
}
.vtt {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #64748B;
  text-transform: uppercase;
}
.vtrusted-logos {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  flex-wrap: wrap;
}
.vtlogo {
  height: 54px;
  padding: 8px 24px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(8, 102, 255, 0.08);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(8, 102, 255, 0.03);
  transition: all 0.25s ease;
}
.vtlogo:hover {
  transform: translateY(-2px);
  border-color: rgba(8, 102, 255, 0.25);
  box-shadow: 0 8px 20px rgba(8, 102, 255, 0.08);
}
.vtlogo img {
  max-height: 36px;
  max-width: 130px;
  object-fit: contain;
}

/* ── RESPONSIVE DESIGN ─────────────────────────────────────────────────── */
@media (max-width: 1380px) {
  .vhero-row {
    grid-template-columns: 440px 1fr;
  }
  .vhero-heading { font-size: 3.5rem; }
  .vcard-1 { left: 5px; }
  .vcard-2 { left: -20px; }
  .vcard-3 { left: 0px; }
  .vcard-4 { right: 5px; }
  .vcard-5 { right: -20px; }
  .vcard-6 { right: 0px; }
}

@media (max-width: 1080px) {
  .vhero-row {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }
  .vhero-left {
    align-items: center;
    max-width: 640px;
    margin: 0 auto;
  }
  .vhero-sub { max-width: 580px; }
  .vhero-ctas { justify-content: center; }
  .vhero-visual {
    min-height: auto;
    flex-direction: column;
    gap: 20px;
  }
  .vhero-laptop-wrap { max-width: 580px; }
  .vhero-card {
    position: static;
    transform: none !important;
  }
  .vcard-left, .vcard-right {
    position: static;
  }
  .vhero-arrows { display: none; }
}

@media (max-width: 768px) {
  .vitt-hero { padding-top: 90px; }
  .vhero-heading { font-size: 2.6rem; }
  .vhero-stats {
    flex-wrap: wrap;
    gap: 16px;
    justify-content: center;
    padding: 20px;
  }
  .vhstat-div { display: none; }
  .vhstat { min-width: 140px; }
}
'''

if idx != -1:
    old_end = css.find('/* ==========================================================================\n   PIXEL-PERFECT HERO SECTION STYLES')
    if old_end != -1:
        css = css[:idx] + PERFECT_CSS + '\n' + css[old_end:]
    else:
        css = css[:idx] + PERFECT_CSS
else:
    css = css + '\n' + PERFECT_CSS

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(css)
print('style.css updated successfully!')
