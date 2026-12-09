
# Hero section replacement script for VIBRANTTECH
import os, sys

HERO = (
    '  <main>\n'
    '    <!-- PREMIUM VIBRANTTECH HERO SECTION -->\n'
    '    <section class="vitt-hero" id="hero">\n'
    '      <div class="vhero-bubble vhero-b1"></div>\n'
    '      <div class="vhero-bubble vhero-b2"></div>\n'
    '      <div class="vhero-bubble vhero-b3"></div>\n'
    '      <div class="vhero-bubble vhero-b4"></div>\n'
    '      <div class="vhero-container">\n'

    # TOP ROW
    '        <div class="vhero-row">\n'

    # LEFT TEXT
    '          <div class="vhero-left" id="vhL">\n'
    '            <p class="vhero-eyebrow" id="vhEy">WEB <span class="edot">&bull;</span> APP <span class="edot">&bull;</span> DIGITAL <span class="edot">&bull;</span> SaaS</p>\n'
    '            <h1 class="vhero-heading" id="vhH">Digital Products<br>Built for<br><span class="vhero-accent">Real Growth.</span></h1>\n'
    '            <p class="vhero-sub" id="vhS">We design fast, thoughtful digital experiences for growing businesses. From websites to custom web applications, we help you turn ideas into impact.</p>\n'
    '            <div class="vhero-ctas" id="vhC">\n'
    '              <a href="contact.html" class="vhero-btn-primary" id="vhBP">Explore Our Work\n'
    '                <svg class="vhero-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>\n'
    '              </a>\n'
    '              <button class="vhero-btn-watch" id="vhBW">\n'
    '                <span class="vhero-play"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg></span>\n'
    '                Watch Video\n'
    '              </button>\n'
    '            </div>\n'
    '          </div>\n'

    # VISUAL ZONE
    '          <div class="vhero-visual" id="vhV">\n'
    '            <div class="vhero-orb"></div>\n'
    '            <div class="vhero-plane" id="vhPl" aria-hidden="true">\n'
    '              <svg width="50" height="50" viewBox="0 0 24 24" fill="none">\n'
    '                <path d="M22 2L11 13" stroke="#0866FF" stroke-width="2" stroke-linecap="round"/>\n'
    '                <path d="M22 2L15 22L11 13L2 9L22 2Z" fill="#0866FF" fill-opacity="0.9" stroke="#0866FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>\n'
    '              </svg>\n'
    '            </div>\n'

    # LEFT SERVICE CARDS
    '            <div class="vleft-cards">\n'
    '              <div class="vsvc" id="vs1">\n'
    '                <div class="vsvc-ic blue"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div>\n'
    '                <div class="vsvc-tx"><b>Website Development</b><span>Fast, responsive and SEO friendly</span></div>\n'
    '              </div>\n'
    '              <div class="vsvc" id="vs2">\n'
    '                <div class="vsvc-ic purple"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg></div>\n'
    '                <div class="vsvc-tx"><b>Mobile App Development</b><span>iOS, Android &amp; Cross Platform</span></div>\n'
    '              </div>\n'
    '              <div class="vsvc" id="vs3">\n'
    '                <div class="vsvc-ic teal"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg></div>\n'
    '                <div class="vsvc-tx"><b>Custom SaaS Solutions</b><span>Scalable &amp; Secure Web Applications</span></div>\n'
    '              </div>\n'
    '            </div>\n'

    # LAPTOP
    '            <div class="vlaptop" id="vhLap">\n'
    '              <div class="vlaptop-screen">\n'
    '                <div class="vlaptop-chrome">\n'
    '                  <div class="vldots"><span class="r"></span><span class="y"></span><span class="g"></span></div>\n'
    '                  <div class="vlurl">vibrantindiatech.com</div>\n'
    '                  <div class="vlav">VT</div>\n'
    '                </div>\n'
    '                <div class="vldash">\n'
    '                  <nav class="vlsb" aria-label="nav">\n'
    '                    <div class="vlsb-logo"><svg width="12" height="12" viewBox="0 0 24 24" fill="#0866FF"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div>\n'
    '                    <div class="vlsb-i a"></div><div class="vlsb-i"></div><div class="vlsb-i"></div><div class="vlsb-i"></div><div class="vlsb-i"></div>\n'
    '                  </nav>\n'
    '                  <div class="vldash-main">\n'
    '                    <div class="vldash-hd"><p class="vld-gr">Grow Your Business</p><h2 class="vld-ti">With Digital Solutions</h2></div>\n'
    '                    <div class="vldash-kpis">\n'
    '                      <div class="vlkpi"><span class="vlkv">14,281</span><span class="vlkl">Visitors</span><span class="vlkb">&#9650; 12%</span></div>\n'
    '                      <div class="vlkpi"><span class="vlkv">&#8377;49,520</span><span class="vlkl">Revenue</span><span class="vlkb">&#9650; 28%</span></div>\n'
    '                      <div class="vlkpi"><span class="vlkv">320</span><span class="vlkl">Projects</span><span class="vlkb">&#9650; 8%</span></div>\n'
    '                    </div>\n'
    '                    <div class="vldash-charts">\n'
    '                      <div class="vldash-area">\n'
    '                        <div class="vlchart-badge">+38%</div>\n'
    '                        <svg viewBox="0 0 260 80" class="vlchart-svg" preserveAspectRatio="none">\n'
    '                          <defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7c3aed" stop-opacity="0.4"/><stop offset="100%" stop-color="#7c3aed" stop-opacity="0"/></linearGradient></defs>\n'
    '                          <path d="M0 72 C30 64,50 56,70 48 S105 34,125 27 S160 15,182 10 S220 4,260 2 L260 80 L0 80Z" fill="url(#vg)"/>\n'
    '                          <path d="M0 72 C30 64,50 56,70 48 S105 34,125 27 S160 15,182 10 S220 4,260 2" fill="none" stroke="#7c3aed" stroke-width="2.2" stroke-linecap="round"/>\n'
    '                        </svg>\n'
    '                        <div class="vlchart-lbl"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div>\n'
    '                      </div>\n'
    '                      <div class="vldash-bars">\n'
    '                        <div class="vlbar" style="height:28%"></div>\n'
    '                        <div class="vlbar" style="height:46%"></div>\n'
    '                        <div class="vlbar" style="height:62%"></div>\n'
    '                        <div class="vlbar" style="height:50%"></div>\n'
    '                        <div class="vlbar" style="height:84%"></div>\n'
    '                        <div class="vlbar hi" style="height:100%"></div>\n'
    '                      </div>\n'
    '                    </div>\n'
    '                  </div>\n'
    '                </div>\n'
    '              </div>\n'
    '              <div class="vlaptop-base"><div class="vlaptop-hinge"></div></div>\n'
    '            </div>\n'

    # RIGHT SERVICE CARDS
    '            <div class="vright-cards">\n'
    '              <div class="vsvc" id="vs4">\n'
    '                <div class="vsvc-ic orange"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></div>\n'
    '                <div class="vsvc-tx"><b>UI/UX Design</b><span>Intuitive &amp; Modern Design</span></div>\n'
    '              </div>\n'
    '              <div class="vsvc" id="vs5">\n'
    '                <div class="vsvc-ic red"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></div>\n'
    '                <div class="vsvc-tx"><b>API Integration</b><span>Connect &amp; Automate Systems</span></div>\n'
    '              </div>\n'
    '              <div class="vsvc" id="vs6">\n'
    '                <div class="vsvc-ic green"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg></div>\n'
    '                <div class="vsvc-tx"><b>Ongoing Support</b><span>Reliable &amp; Long-term Partnership</span></div>\n'
    '              </div>\n'
    '            </div>\n'

    # SVG CONNECTOR ARROWS
    '            <svg class="vhero-arrows" aria-hidden="true" viewBox="0 0 900 460" fill="none">\n'
    '              <defs><marker id="ah" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="#0866FF" fill-opacity="0.65"/></marker></defs>\n'
    '              <path d="M190 85 C255 85,300 120,335 148" stroke="#0866FF" stroke-width="1.3" stroke-dasharray="5 4" stroke-linecap="round" marker-end="url(#ah)" class="varrow"/>\n'
    '              <path d="M195 205 C258 205,300 212,335 220" stroke="#0866FF" stroke-width="1.3" stroke-dasharray="5 4" stroke-linecap="round" marker-end="url(#ah)" class="varrow"/>\n'
    '              <path d="M195 318 C255 318,298 290,335 278" stroke="#0866FF" stroke-width="1.3" stroke-dasharray="5 4" stroke-linecap="round" marker-end="url(#ah)" class="varrow"/>\n'
    '              <path d="M558 148 C594 122,645 90,708 80" stroke="#0866FF" stroke-width="1.3" stroke-dasharray="5 4" stroke-linecap="round" marker-end="url(#ah)" class="varrow"/>\n'
    '              <path d="M558 220 C595 212,642 205,708 205" stroke="#0866FF" stroke-width="1.3" stroke-dasharray="5 4" stroke-linecap="round" marker-end="url(#ah)" class="varrow"/>\n'
    '              <path d="M558 278 C598 290,644 318,708 318" stroke="#0866FF" stroke-width="1.3" stroke-dasharray="5 4" stroke-linecap="round" marker-end="url(#ah)" class="varrow"/>\n'
    '            </svg>\n'

    '          </div>\n'  # end .vhero-visual
    '        </div>\n'   # end .vhero-row

    # STATS BAR
    '        <div class="vhero-stats" id="vhSt">\n'
    '          <div class="vhstat"><div class="vhstat-ic"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#0866FF" stroke-width="1.8" stroke-linecap="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg></div><div class="vhstat-tx"><span class="vhstat-n">5+</span><span class="vhstat-l">Years of Experience</span></div></div>\n'
    '          <div class="vhstat-div"></div>\n'
    '          <div class="vhstat"><div class="vhstat-ic"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#0866FF" stroke-width="1.8" stroke-linecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div><div class="vhstat-tx"><span class="vhstat-n">300+</span><span class="vhstat-l">Happy Clients</span></div></div>\n'
    '          <div class="vhstat-div"></div>\n'
    '          <div class="vhstat"><div class="vhstat-ic"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#0866FF" stroke-width="1.8" stroke-linecap="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div><div class="vhstat-tx"><span class="vhstat-n">500+</span><span class="vhstat-l">Projects Delivered</span></div></div>\n'
    '          <div class="vhstat-div"></div>\n'
    '          <div class="vhstat"><div class="vhstat-ic"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#0866FF" stroke-width="1.8" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><div class="vhstat-tx"><span class="vhstat-n">99%</span><span class="vhstat-l">Client Satisfaction</span></div></div>\n'
    '          <div class="vhstat-div"></div>\n'
    '          <div class="vhstat"><div class="vhstat-ic"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#0866FF" stroke-width="1.8" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div><div class="vhstat-tx"><span class="vhstat-n">24/7</span><span class="vhstat-l">Support &amp; Maintenance</span></div></div>\n'
    '        </div>\n'

    # TRUSTED BRANDS
    '        <div class="vhero-trusted">\n'
    '          <div class="vtrusted-hd"><span class="vtl"></span><span class="vtt">TRUSTED BY OUR BRANDS</span><span class="vtl"></span></div>\n'
    '          <div class="vtrusted-logos">\n'
    '            <div class="vtlogo" title="Green Craft"><img src="images/green_craft.png" alt="Green Craft" loading="lazy"/></div>\n'
    '            <div class="vtlogo" title="Janki Metal Works"><img src="images/janki_metal.png" alt="Janki Metal Works" loading="lazy"/></div>\n'
    '            <div class="vtlogo" title="Palak Selection"><img src="images/palak_selection.png" alt="Palak Selection" loading="lazy"/></div>\n'
    '            <div class="vtlogo" title="VIT Trade"><img src="images/vit_trade.png" alt="VIT Trade" loading="lazy"/></div>\n'
    '            <div class="vtlogo" title="Naroda Group"><img src="images/naroda_group.png" alt="Naroda Group" loading="lazy"/></div>\n'
    '          </div>\n'
    '        </div>\n'

    '      </div>\n'   # end .vhero-container
    '    </section>'
)

src = open('index.html', 'r', encoding='utf-8').read()
si = src.find('  <main>')
ei = src.find('    <!-- SECTION: OUR CLIENTS')
if si == -1 or ei == -1:
    print(f'MARKERS NOT FOUND si={si} ei={ei}'); sys.exit(1)
out = src[:si] + HERO + '\n\n    ' + src[ei:]
open('index.html', 'w', encoding='utf-8').write(out)
print(f'SUCCESS  old={len(src)}  new={len(out)}')
