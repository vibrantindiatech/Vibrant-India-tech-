import os

# 1. Update index.html
with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Add Catalog button if missing
if 'nav-catalog-btn' not in html:
    cat_btn = '''        <a href="brochure/" class="nav-catalog-btn" title="Download Catalog">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          <span>Catalog</span>
        </a>\n'''
    html = html.replace('<div class="nav-action-wrapper">\n        <a href="#hire-talent"', '<div class="nav-action-wrapper">\n' + cat_btn + '        <a href="#hire-talent"')

# Hero visual section
NEW_HERO_VISUAL = '''          <div class="vhero-visual" id="vhV">
            <div class="vhero-backdrop-glow"></div>

            <!-- Central 3D Perspective Laptop with Dashboard -->
            <div class="vhero-laptop-wrap" id="vhLap">
              <img src="images/vitt_3d_laptop.jpg" alt="VibrantTech 3D SaaS Platform and Analytics" class="vhero-laptop-3d-img" id="vhLapImg" />
            </div>

            <!-- Floating 3D Staggered Service Cards -->
            <div class="vhero-card vcard-left vcard-1" id="vs1">
              <div class="vcard-icon icon-blue">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </div>
              <div class="vcard-info">
                <h3 class="vcard-title">Website Development</h3>
                <p class="vcard-desc">Fast, responsive and SEO friendly</p>
              </div>
            </div>

            <div class="vhero-card vcard-left vcard-2" id="vs2">
              <div class="vcard-icon icon-purple">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
                </svg>
              </div>
              <div class="vcard-info">
                <h3 class="vcard-title">Mobile App Development</h3>
                <p class="vcard-desc">iOS, Android &amp; Cross Platform</p>
              </div>
            </div>

            <div class="vhero-card vcard-left vcard-3" id="vs3">
              <div class="vcard-icon icon-teal">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
                </svg>
              </div>
              <div class="vcard-info">
                <h3 class="vcard-title">Custom SaaS Solutions</h3>
                <p class="vcard-desc">Scalable &amp; Secure Web Applications</p>
              </div>
            </div>

            <div class="vhero-card vcard-right vcard-4" id="vs4">
              <div class="vcard-icon icon-orange">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
              </div>
              <div class="vcard-info">
                <h3 class="vcard-title">UI/UX Design</h3>
                <p class="vcard-desc">Intuitive &amp; Modern Design</p>
              </div>
            </div>

            <div class="vhero-card vcard-right vcard-5" id="vs5">
              <div class="vcard-icon icon-pink">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
              </div>
              <div class="vcard-info">
                <h3 class="vcard-title">API Integration</h3>
                <p class="vcard-desc">Connect &amp; Automate Systems</p>
              </div>
            </div>

            <div class="vhero-card vcard-right vcard-6" id="vs6">
              <div class="vcard-icon icon-cyan">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
              </div>
              <div class="vcard-info">
                <h3 class="vcard-title">Ongoing Support</h3>
                <p class="vcard-desc">Reliable &amp; Long-term Partnership</p>
              </div>
            </div>

            <!-- Connecting Curved Arrows Overlay -->
            <svg class="vhero-arrows" aria-hidden="true" viewBox="0 0 920 540" fill="none">
              <defs>
                <marker id="vArrowHead" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0 0 L7 3.5 L0 7 Z" fill="#0866FF" fill-opacity="0.8" />
                </marker>
              </defs>
              <path class="varrow-path" d="M220 115 C 270 115, 305 145, 345 180" stroke="#0866FF" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#vArrowHead)" />
              <path class="varrow-path" d="M220 235 C 265 235, 295 240, 335 248" stroke="#0866FF" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#vArrowHead)" />
              <path class="varrow-path" d="M220 355 C 270 355, 305 330, 335 315" stroke="#0866FF" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#vArrowHead)" />
              <path class="varrow-path" d="M700 150 C 650 150, 615 180, 580 210" stroke="#0866FF" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#vArrowHead)" />
              <path class="varrow-path" d="M700 265 C 655 265, 625 260, 590 255" stroke="#0866FF" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#vArrowHead)" />
              <path class="varrow-path" d="M700 375 C 650 375, 620 345, 590 320" stroke="#0866FF" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#vArrowHead)" />
            </svg>
          </div>'''

vis_start = html.find('<div class="vhero-visual" id="vhV">')
vis_end = html.find('<div class="vhero-stats" id="vhSt">')
if vis_start != -1 and vis_end != -1:
    html = html[:vis_start] + NEW_HERO_VISUAL + '\n        </div>\n        ' + html[vis_end:]
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(html)
    print("index.html updated successfully!")
else:
    print(f"Error finding visual section: {vis_start}, {vis_end}")
