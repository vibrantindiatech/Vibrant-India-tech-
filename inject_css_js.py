# inject_css_js.py
import re

# 1. Update style.css
with open('css/style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Read the new CSS from a clean block
HERO_CSS = '''/* ==========================================================================
   PREMIUM VIBRANTTECH 3D HERO SYSTEM 2026
   ========================================================================== */

/* ── CATALOG PILL BUTTON (NAVBAR) ────────────────────────────────────────── */
.nav-catalog-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 20px;
  background: #edf5ff;
  color: #0866FF;
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.88rem;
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
  padding: 110px 0 30px;
  background:
    radial-gradient(ellipse 950px 650px at 70% 38%, rgba(8, 102, 255, 0.08) 0%, transparent 68%),
    radial-gradient(ellipse 650px 450px at 15% 65%, rgba(8, 102, 255, 0.05) 0%, transparent 65%),
    #ffffff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.vhero-container {
  max-width: 1440px;
  width: 100%;
  margin: 0 auto;
  padding: 0 32px;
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
  width: 380px; height: 380px;
  top: -80px; left: -100px;
  background: radial-gradient(circle at 35% 35%, rgba(8, 102, 255, 0.16), rgba(8, 102, 255, 0.02) 70%);
  filter: blur(32px);
  animation-delay: 0s;
}
.vhero-b2 {
  width: 260px; height: 260px;
  bottom: 120px; left: 40px;
  background: radial-gradient(circle at 35% 35%, rgba(8, 102, 255, 0.12), rgba(8, 102, 255, 0.02) 70%);
  filter: blur(28px);
  animation-delay: -3s;
}
.vhero-b3 {
  width: 340px; height: 340px;
  top: -50px; right: -80px;
  background: radial-gradient(circle at 60% 30%, rgba(59, 130, 246, 0.18), rgba(8, 102, 255, 0.04) 70%);
  filter: blur(34px);
  animation-delay: -5.5s;
}
.vhero-b4 {
  width: 220px; height: 220px;
  bottom: 80px; right: 50px;
  background: radial-gradient(circle at 40% 40%, rgba(8, 102, 255, 0.12), transparent 70%);
  filter: blur(24px);
  animation-delay: -2s;
}
@keyframes vBubbleFloat {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-20px) scale(1.04); }
}

/* ── TOP HERO ROW (GRID) ───────────────────────────────────────────────── */
.vhero-row {
  display: grid;
  grid-template-columns: 460px 1fr;
  gap: 20px;
  align-items: center;
  min-height: 560px;
  position: relative;
}

/* ── LEFT COLUMN ───────────────────────────────────────────────────────── */
.vhero-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  z-index: 12;
}

.vhero-eyebrow {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.84rem;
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
  font-size: 3.85rem;
  font-weight: 800;
  line-height: 1.08;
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
  max-width: 440px;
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
  min-height: 560px;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1200px;
}

.vhero-backdrop-glow {
  position: absolute;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(8, 102, 255, 0.16) 0%, rgba(8, 102, 255, 0) 70%);
  filter: blur(42px);
  z-index: 1;
  pointer-events: none;
}

.vhero-laptop-wrap {
  position: relative;
  z-index: 8;
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
  transition: transform 0.4s ease;
}
.vhero-laptop-wrap:hover {
  transform: translateY(-4px);
}

.vhero-laptop-3d-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  filter: drop-shadow(0 20px 45px rgba(8, 102, 255, 0.16));
}

/* ── 3D FLOATING SERVICE CARDS ─────────────────────────────────────────── */
.vhero-card {
  position: absolute;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 12px 18px;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0 18px 36px rgba(8, 102, 255, 0.10), 0 3px 10px rgba(0, 0, 0, 0.04), inset 0 1px 1px rgba(255, 255, 255, 0.9);
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease;
  transform-style: preserve-3d;
  user-select: none;
}
.vhero-card:hover {
  transform: translateY(-7px) scale(1.04) !important;
  box-shadow: 0 24px 50px rgba(8, 102, 255, 0.20), 0 6px 16px rgba(0, 0, 0, 0.06);
  border-color: rgba(8, 102, 255, 0.4);
}

/* Precise card coordinates around laptop */
.vcard-1 {
  top: 35px;
  left: 0px;
  transform: perspective(900px) rotateY(6deg) translateY(0);
}
.vcard-2 {
  top: 195px;
  left: -25px;
  transform: perspective(900px) rotateY(6deg) translateY(0);
}
.vcard-3 {
  bottom: 45px;
  left: -15px;
  transform: perspective(900px) rotateY(6deg) translateY(0);
}

.vcard-4 {
  top: 45px;
  right: -5px;
  transform: perspective(900px) rotateY(-6deg) translateY(0);
}
.vcard-5 {
  top: 205px;
  right: -25px;
  transform: perspective(900px) rotateY(-6deg) translateY(0);
}
.vcard-6 {
  bottom: 50px;
  right: -10px;
  transform: perspective(900px) rotateY(-6deg) translateY(0);
}

.vcard-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  flex-shrink: 0;
}
.icon-blue   { background: linear-gradient(135deg, #3b82f6, #0866ff); box-shadow: 0 8px 18px rgba(8, 102, 255, 0.35); }
.icon-purple { background: linear-gradient(135deg, #a855f7, #7c3aed); box-shadow: 0 8px 18px rgba(124, 58, 237, 0.35); }
.icon-teal   { background: linear-gradient(135deg, #10b981, #059669); box-shadow: 0 8px 18px rgba(16, 185, 129, 0.35); }
.icon-orange { background: linear-gradient(135deg, #fb923c, #ea580c); box-shadow: 0 8px 18px rgba(234, 88, 12, 0.35); }
.icon-pink   { background: linear-gradient(135deg, #f43f5e, #e11d48); box-shadow: 0 8px 18px rgba(225, 29, 72, 0.35); }
.icon-cyan   { background: linear-gradient(135deg, #06b6d4, #0284c7); box-shadow: 0 8px 18px rgba(6, 182, 212, 0.35); }

.vcard-info {
  display: flex;
  flex-direction: column;
}
.vcard-title {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.92rem;
  font-weight: 700;
  color: #10182D;
  margin: 0 0 3px;
  line-height: 1.25;
}
.vcard-desc {
  font-family: var(--font-main, 'Plus Jakarta Sans', sans-serif);
  font-size: 0.74rem;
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
  z-index: 5;
}
.varrow-path {
  stroke: #0866FF;
  stroke-width: 1.6;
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
@media (max-width: 1280px) {
  .vhero-row {
    grid-template-columns: 420px 1fr;
  }
  .vhero-heading { font-size: 3.2rem; }
  .vcard-1 { left: -10px; }
  .vcard-2 { left: -30px; }
  .vcard-3 { left: -15px; }
  .vcard-4 { right: -10px; }
  .vcard-5 { right: -30px; }
  .vcard-6 { right: -15px; }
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

# Find the start of the previous hero styles and replace
marker = '/* ==========================================================================\n   PREMIUM VIBRANTTECH HERO 2026 — FULL DESIGN SYSTEM'
idx = css.find(marker)
if idx != -1:
    # also find where the old marker ended or old hero styles
    old_end = css.find('/* ==========================================================================\n   PIXEL-PERFECT HERO SECTION STYLES')
    if old_end != -1:
        css = css[:idx] + HERO_CSS + '\n' + css[old_end:]
    else:
        css = css[:idx] + HERO_CSS
else:
    css = css + '\n' + HERO_CSS

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(css)
print('style.css updated successfully!')

# 2. Add GSAP animation to js/main.js
with open('js/main.js', 'r', encoding='utf-8') as f:
    js = f.read()

GSAP_HERO_ANIMATION = '''
// ==========================================================================
// VIBRANTTECH 3D HERO GSAP SEQUENTIAL ENTRANCE ANIMATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // 1. Navbar
    tl.fromTo('#siteHeader', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 });

    // 2. Eyebrow, Heading, Sub, CTAs
    tl.fromTo('#vhEy', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.4')
      .fromTo('#vhH', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.3')
      .fromTo('#vhS', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
      .fromTo('#vhC a, #vhC button', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.12 }, '-=0.3');

    // 3. Central 3D Laptop
    tl.fromTo('#vhLap', { scale: 0.88, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 0.9, ease: 'back.out(1.4)' }, '-=0.5');

    // 4. Staggered 3D Service Cards (sequential 1 by 1)
    tl.fromTo('.vhero-card', 
      { scale: 0.75, opacity: 0, y: 25 }, 
      { scale: 1, opacity: 1, y: 0, duration: 0.65, stagger: 0.14, ease: 'back.out(1.5)' }, 
      '-=0.4'
    );

    // 5. Connecting Arrows draw in
    tl.fromTo('.varrow-path', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.2');

    // 6. Stats & Trusted strip
    tl.fromTo('#vhSt', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.3')
      .fromTo('.vhero-trusted', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.2');
  }
});
'''

if 'VIBRANTTECH 3D HERO GSAP' not in js:
    js = js + '\n' + GSAP_HERO_ANIMATION
    with open('js/main.js', 'w', encoding='utf-8') as f:
        f.write(js)
    print('js/main.js updated with GSAP animations!')
