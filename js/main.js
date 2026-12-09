/* ==========================================================================
   VIBRANT INDIA TECH - CINEMATIC GSAP SCROLLTRIGGER ANIMATION ENGINE
   ========================================================================== */

// Global API base URL - always points to the Express server on port 5000
// Handles VS Code Live Server (5501), direct file://, and localhost:5000
const VITT_API_BASE = (window.location.port === '5000' || window.location.port === '')
  ? ''
  : 'http://localhost:5000';

document.addEventListener('DOMContentLoaded', () => {
  // Register GSAP Plugins
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Initialize Dark / Light Theme Switcher
  initThemeSwitcher();

  // Initialize Split Text for Character-by-Character reveal
  initSplitText();

  // Initialize Master Logo Assembly System
  initLogoAssembly();

  // Initialize 5-Services Executive Hero Carousel
  initHeroCarousel();

  // Initialize Bento Micro-Interactions
  initBentoInteractions();

  // Initialize Metric Counters
  initMetricCounters();

  // Initialize Mobile Drawer Navigation
  initMobileNav();

  // Initialize Interactive Cost Estimator Widget
  initCostEstimator();

  // Initialize Filterable Portfolio Grid
  initPortfolioFilter();

  // Initialize Testimonial Carousel Slider
  initTestimonialsCarousel();

  // Initialize Pricing Toggle Switch
  initPricingToggle();

  // Initialize Interactive FAQ Accordion
  initFAQAccordion();

  // Initialize Global Consultation Modal
  initConsultModal();

  // Initialize Easy Mouse Drag Scroll for Clients & Tech Sliders
  initMouseDragScroll();

  // Initialize Interactive Hiring Cards
  initHiringCards();

  // Initialize Floating Widget Scroll Visibility
  initScrollVisibility();

  // Fetch & Bind Dynamic Site Settings from CMS
  fetchSiteSettings();
});

/**
 * Toggle visibility of floating action widgets when scrolled beyond hero
 */
function initScrollVisibility() {
  const floatingActions = document.querySelector('.vitt-floating-action-group');
  const chatWidget = document.querySelector('.vitt-chat-widget');

  function handleScroll() {
    const isScrolled = window.scrollY > 350;
    if (floatingActions) floatingActions.classList.toggle('scrolled-visible', isScrolled);
    if (chatWidget) chatWidget.classList.toggle('scrolled-visible', isScrolled);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/**
 * Pixel-Perfect 3D Tilted Service Cards Hero Carousel Controller
 */
function initHeroCarousel() {
  const heroSection = document.querySelector('.vitt-hero-master-section') || document.querySelector('#hero');
  const cards = Array.from(document.querySelectorAll('.hero-tilt-card'));
  const prevBtn = document.getElementById('heroPrevBtn');
  const nextBtn = document.getElementById('heroNextBtn');
  const viewport = document.getElementById('heroCardsViewport');
  const dots = Array.from(document.querySelectorAll('.hero-dot'));

  if (!heroSection || cards.length === 0) return;

  const N = cards.length;
  let currentIndex = 0;
  let autoTimer = null;

  function updateCardPositions(newIndex) {
    currentIndex = (newIndex + N) % N;
    const width = window.innerWidth;

    // Responsive 3D offsets for fanned perspective look
    let sideX = 205;
    let sideY = 8;
    let sideScale = 0.88;
    let sideOpacity = 0.95;
    let sideRotateY = 18;
    let sideRotateZ = 2.2;

    if (width < 768) {
      sideX = 40;
      sideScale = 0.82;
      sideOpacity = 0.3;
      sideRotateY = 8;
      sideRotateZ = 1;
    } else if (width < 1024) {
      sideX = 150;
      sideScale = 0.85;
      sideOpacity = 0.88;
      sideRotateY = 14;
      sideRotateZ = 1.8;
    }

    cards.forEach((card, i) => {
      let diff = (i - currentIndex) % N;
      if (diff > N / 2) diff -= N;
      if (diff < -N / 2) diff += N;

      if (diff === 0) {
        // Center Active Card
        card.style.transform = 'translateX(0) translateY(0) scale(1) rotateY(0deg) rotateZ(0deg)';
        card.style.zIndex = '30';
        card.style.opacity = '1';
        card.style.pointerEvents = 'auto';
        card.classList.add('active');
      } else if (diff === -1) {
        // Left Overlapping Card
        card.style.transform = `translateX(${-sideX}px) translateY(${sideY}px) scale(${sideScale}) perspective(1000px) rotateY(${sideRotateY}deg) rotateZ(${-sideRotateZ}deg)`;
        card.style.zIndex = '20';
        card.style.opacity = String(sideOpacity);
        card.style.pointerEvents = 'auto';
        card.classList.remove('active');
      } else if (diff === 1) {
        // Right Overlapping Card
        card.style.transform = `translateX(${sideX}px) translateY(${sideY}px) scale(${sideScale}) perspective(1000px) rotateY(${-sideRotateY}deg) rotateZ(${sideRotateZ}deg)`;
        card.style.zIndex = '20';
        card.style.opacity = String(sideOpacity);
        card.style.pointerEvents = 'auto';
        card.classList.remove('active');
      } else if (diff < -1) {
        // Far Left
        card.style.transform = `translateX(${-sideX * 1.5}px) translateY(20px) scale(${sideScale * 0.8}) perspective(1000px) rotateY(25deg)`;
        card.style.zIndex = '10';
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.classList.remove('active');
      } else {
        // Far Right
        card.style.transform = `translateX(${sideX * 1.5}px) translateY(20px) scale(${sideScale * 0.8}) perspective(1000px) rotateY(-25deg)`;
        card.style.zIndex = '10';
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.classList.remove('active');
      }
    });

    // Update Dots Indicator
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  function goToSlide(index) {
    updateCardPositions(index);
    resetAutoPlay();
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  function resetAutoPlay() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      nextSlide();
    }, 6000);
  }

  // Button Listeners
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      prevSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      nextSlide();
    });
  }

  // Dots Direct Click
  dots.forEach((dot, index) => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      goToSlide(index);
    });
  });

  // Card Direct Click
  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      if (index !== currentIndex) {
        goToSlide(index);
      }
    });
  });

  // Touch & Mouse Drag / Swipe Handlers
  if (viewport) {
    let startX = 0;
    let isDragging = false;

    viewport.addEventListener('mousedown', (e) => {
      startX = e.clientX;
      isDragging = true;
    });

    window.addEventListener('mouseup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const diffX = e.clientX - startX;
      if (diffX > 40) {
        prevSlide();
      } else if (diffX < -40) {
        nextSlide();
      }
    });

    viewport.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        startX = e.touches[0].clientX;
        isDragging = true;
      }
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      isDragging = false;
      if (e.changedTouches.length > 0) {
        const diffX = e.changedTouches[0].clientX - startX;
        if (diffX > 40) {
          prevSlide();
        } else if (diffX < -40) {
          nextSlide();
        }
      }
    }, { passive: true });
  }

  // Window Resize Listener
  window.addEventListener('resize', () => {
    updateCardPositions(currentIndex);
  }, { passive: true });

  // Initial layout on Card 01
  updateCardPositions(0);
  resetAutoPlay();
}

/**
 * Click & Touch Handling for Header Nav Dropdown Menus
 */
function initNavDropdowns() {
  const dropdownToggles = document.querySelectorAll('.nav-item-dropdown .dropdown-toggle');

  dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      // If clicking chevron or on touch screen, toggle dropdown active
      const parent = toggle.closest('.nav-item-dropdown');
      if (!parent) return;

      const isOpen = parent.classList.contains('active');

      // Close other dropdowns
      document.querySelectorAll('.nav-item-dropdown').forEach(item => {
        if (item !== parent) item.classList.remove('active');
      });

      if (!isOpen) {
        parent.classList.add('active');
      } else {
        parent.classList.remove('active');
      }
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item-dropdown')) {
      document.querySelectorAll('.nav-item-dropdown').forEach(item => {
        item.classList.remove('active');
      });
    }
  });
}

/**
 * Split Brand Title into wrapped character spans for individual GSAP reveal
 */
function initSplitText() {
  const brandTitle = document.getElementById('brandTitle');
  if (!brandTitle) return;

  const text = brandTitle.textContent.trim();
  brandTitle.innerHTML = '';

  const words = text.split(' ');
  words.forEach((word, wordIndex) => {
    const wordSpan = document.createElement('span');
    wordSpan.style.display = 'inline-block';
    wordSpan.style.whiteSpace = 'nowrap';

    for (let i = 0; i < word.length; i++) {
      const charSpan = document.createElement('span');
      charSpan.classList.add('char');
      charSpan.textContent = word[i];
      wordSpan.appendChild(charSpan);
    }

    brandTitle.appendChild(wordSpan);

    if (wordIndex < words.length - 1) {
      const spaceSpan = document.createElement('span');
      spaceSpan.classList.add('space');
      spaceSpan.innerHTML = '&nbsp;';
      brandTitle.appendChild(spaceSpan);
    }
  });

  brandTitle.style.opacity = '1';
}

/**
 * Executive Hero Entrance & Scroll Animation orchestrated with GSAP ScrollTrigger
 */
function initLogoAssembly() {
  const heroWrapper = document.querySelector('.hero-scroll-wrapper');
  const masterSvg = document.getElementById('masterSvg');
  const gradientSweep = document.getElementById('sweepGradientRect');
  const siteHeader = document.getElementById('siteHeader');
  const scrollIndicator = document.querySelector('.scroll-indicator');
  const brandName = document.getElementById('brandTitle');
  const heroHeadline = document.querySelector('.hero-headline');
  const trustBar = document.querySelector('.hero-trust-bar');
  const ctaGroup = document.querySelector('.hero-cta-group');

  if (!heroWrapper || !masterSvg) return;

  // Make navigation header visible immediately
  if (siteHeader) siteHeader.classList.add('visible');

  // 1. Initial Animated Entrance Timeline on Page Load
  const loadTL = gsap.timeline({ defaults: { ease: 'power3.out' } });

  loadTL
    .fromTo(masterSvg, { scale: 0.75, opacity: 0, y: -30 }, { scale: 1, opacity: 1, y: 0, duration: 0.9 })
    .add(() => {
      masterSvg.classList.add('glow-active');
      if (gradientSweep) {
        gsap.to(gradientSweep, { opacity: 1, x: '100%', duration: 0.8, ease: 'power2.inOut' });
      }
    }, '-=0.3')
    .fromTo(brandName, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.5')
    .fromTo(heroHeadline, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.5')
    .fromTo(trustBar, { opacity: 0, scale: 0.92, y: 15 }, { opacity: 1, scale: 1, y: 0, duration: 0.7 }, '-=0.5')
    .fromTo(ctaGroup, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.5');

  // 2. Smooth Scroll Parallax Transition into Capabilities
  gsap.timeline({
    scrollTrigger: {
      trigger: heroWrapper,
      start: 'top top',
      end: '+=100%',
      scrub: 0.5,
      onUpdate: (self) => {
        if (scrollIndicator) {
          scrollIndicator.style.opacity = self.progress > 0.08 ? '0' : '0.8';
        }
      }
    }
  })
    .to(masterSvg, { scale: 0.95, y: -20, opacity: 0.9, duration: 1 }, 0)
    .to(brandName, { y: -15, duration: 1 }, 0)
    .to(heroHeadline, { y: -10, duration: 1 }, 0)
    .to(trustBar, { y: -8, duration: 1 }, 0);
}

/**
 * Interactive 3D Card Tilt Effects for Bento Box items
 */
function initBentoInteractions() {
  const cards = document.querySelectorAll('.bento-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1000,
        duration: 0.4,
        ease: 'power2.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: 'power2.out'
      });
    });
  });
}

/**
 * Animate Metric Numbers when scrolled into view
 */
function initMetricCounters() {
  const metricItems = document.querySelectorAll('.metric-number');

  metricItems.forEach(item => {
    const targetVal = item.getAttribute('data-target');
    if (!targetVal) return;

    ScrollTrigger.create({
      trigger: item,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const isFloat = targetVal.includes('.');
        const numericVal = parseFloat(targetVal.replace(/[^0-9.]/g, ''));
        const suffix = targetVal.replace(/[0-9.,]/g, '');

        // Calculate precision dynamically based on decimal digits in data-target (e.g. 99.8% -> 1 decimal place)
        const decimalPlaces = isFloat ? ((targetVal.split('.')[1] || '').replace(/[^0-9]/g, '').length || 1) : 0;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: numericVal,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            if (isFloat) {
              item.textContent = obj.val.toFixed(decimalPlaces) + suffix;
            } else {
              item.textContent = (targetVal.includes(',') ? Math.floor(obj.val).toLocaleString('en-US') : Math.floor(obj.val)) + suffix;
            }
          }
        });
      }
    });
  });
}

/**
 * Mobile Drawer Navigation Handler
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-mobile-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const overlay = document.querySelector('.mobile-nav-overlay');
  const closeBtn = document.querySelector('.mobile-drawer-close');

  if (!toggleBtn || !drawer) return;

  function openDrawer() {
    drawer.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  const drawerLinks = drawer.querySelectorAll('.mobile-drawer-link');
  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/**
 * Interactive Cost Estimator Widget
 */
function initCostEstimator() {
  const calcContainer = document.getElementById('interactiveCalculator');
  if (!calcContainer) return;

  const priceDisplay = document.getElementById('calcPriceDisplay');
  const deliveryDisplay = document.getElementById('calcDeliveryDisplay');
  const featuresContainer = document.getElementById('calcFeaturesList');
  const quoteCta = document.getElementById('calcRequestQuoteBtn');

  let selectedType = { name: 'Business Web', basePrice: 25000, days: '7-10 Days' };
  let selectedScope = { name: 'Standard (5-8 Pages)', multiplier: 1.0, daysAdd: 0 };
  let selectedAddons = [];

  const typePills = calcContainer.querySelectorAll('[data-calc-type]');
  const scopePills = calcContainer.querySelectorAll('[data-calc-scope]');
  const addonPills = calcContainer.querySelectorAll('[data-calc-addon]');

  function updateCalculator() {
    let totalPrice = selectedType.basePrice * selectedScope.multiplier;
    let addonSum = selectedAddons.reduce((sum, item) => sum + item.price, 0);
    totalPrice += addonSum;

    if (priceDisplay) {
      priceDisplay.innerHTML = `&#8377;${totalPrice.toLocaleString('en-IN')}`;
    }

    if (deliveryDisplay) {
      deliveryDisplay.textContent = `Estimated Delivery: ${selectedType.days}`;
    }

    if (featuresContainer) {
      let itemsHTML = `
        <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> ${selectedType.name} Package</li>
        <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> ${selectedScope.name}</li>
      `;
      selectedAddons.forEach(addon => {
        itemsHTML += `<li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34D399" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> + ${addon.name}</li>`;
      });
      featuresContainer.innerHTML = itemsHTML;
    }
  }

  typePills.forEach(pill => {
    pill.addEventListener('click', () => {
      typePills.forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      selectedType = {
        name: pill.getAttribute('data-name') || 'Web App',
        basePrice: parseInt(pill.getAttribute('data-price')) || 25000,
        days: pill.getAttribute('data-days') || '7-12 Days'
      };
      updateCalculator();
    });
  });

  scopePills.forEach(pill => {
    pill.addEventListener('click', () => {
      scopePills.forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      selectedScope = {
        name: pill.getAttribute('data-name') || 'Standard',
        multiplier: parseFloat(pill.getAttribute('data-multiplier')) || 1.0
      };
      updateCalculator();
    });
  });

  addonPills.forEach(pill => {
    pill.addEventListener('click', () => {
      pill.classList.toggle('selected');
      const addonName = pill.getAttribute('data-name');
      const addonPrice = parseInt(pill.getAttribute('data-price'));

      if (pill.classList.contains('selected')) {
        selectedAddons.push({ name: addonName, price: addonPrice });
      } else {
        selectedAddons = selectedAddons.filter(a => a.name !== addonName);
      }
      updateCalculator();
    });
  });

  if (quoteCta) {
    quoteCta.addEventListener('click', (e) => {
      e.preventDefault();
      openConsultModal(`Custom Project Quote: ${selectedType.name} (Estimated &#8377;${(selectedType.basePrice * selectedScope.multiplier + selectedAddons.reduce((a, b) => a + b.price, 0)).toLocaleString('en-IN')})`);
    });
  }

  updateCalculator();
}

/**
 * Filterable Portfolio Showcase Grid & Modal
 */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.portfolio-filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-card');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = 'flex';
          if (typeof gsap !== 'undefined') {
            gsap.fromTo(item, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 });
          }
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Interactive Testimonials Slider / Carousel
 */
function initTestimonialsCarousel() {
  const track = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-prev-btn');
  const nextBtn = document.querySelector('.testimonial-next-btn');
  const dotsContainer = document.querySelector('.testimonial-dots');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let autoplayTimer = null;

  // Create dot indicators
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.classList.add('testimonial-dot');
      if (idx === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });
  }

  function goToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentIndex = index;

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    const dots = document.querySelectorAll('.testimonial-dot');
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === currentIndex);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      resetAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      resetAutoplay();
    });
  }

  function startAutoplay() {
    autoplayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  startAutoplay();
}

/**
 * Pricing Toggle Switch (Monthly vs Yearly 20% Discount)
 */
function initPricingToggle() {
  const pricingSwitch = document.querySelector('.pricing-switch');
  const planPrices = document.querySelectorAll('[data-monthly-price]');

  if (!pricingSwitch || planPrices.length === 0) return;

  const monthlyLabel = document.querySelector('.pricing-label-monthly');
  const yearlyLabel = document.querySelector('.pricing-label-yearly');

  pricingSwitch.addEventListener('click', () => {
    const isYearly = pricingSwitch.classList.toggle('active');

    if (monthlyLabel && yearlyLabel) {
      monthlyLabel.classList.toggle('active', !isYearly);
      yearlyLabel.classList.toggle('active', isYearly);
    }

    planPrices.forEach(priceEl => {
      const monthly = parseInt(priceEl.getAttribute('data-monthly-price'));
      const yearly = parseInt(priceEl.getAttribute('data-yearly-price')) || Math.round(monthly * 0.8 * 12);

      if (isYearly) {
        priceEl.innerHTML = `&#8377;${yearly.toLocaleString('en-IN')}`;
        const periodEl = priceEl.querySelector('.plan-period');
        if (periodEl) periodEl.textContent = '/year';
      } else {
        priceEl.innerHTML = `&#8377;${monthly.toLocaleString('en-IN')}`;
        const periodEl = priceEl.querySelector('.plan-period');
        if (periodEl) periodEl.textContent = '/project';
      }
    });
  });
}

/**
 * Global Consultation Modal Handler
 */
function initConsultModal() {
  const modalBackdrop = document.getElementById('consultModal');
  if (!modalBackdrop) return;

  const closeBtn = modalBackdrop.querySelector('.modal-close-btn');
  const form = modalBackdrop.querySelector('.modal-form');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalBackdrop.classList.remove('active');
    });
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.remove('active');
    }
  });

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      modalBackdrop.classList.remove('active');

      const name = form.querySelector('#consultName')?.value || '';
      const email = form.querySelector('#consultEmail')?.value || '';
      const phone = form.querySelector('#consultPhone')?.value || '';
      const subject = form.querySelector('#consultSubject')?.value || '';

      try {
        const res = await fetch(`${VITT_API_BASE}/api/consultation`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, phone, subject })
        });
        const data = await res.json();
        showToast(data.message || '⚡ Thank you! Consultation request received.', 'success');
      } catch (err) {
        showToast('⚡ Thank you! Your consultation request has been submitted. Our team will contact you within 2 hours.', 'success');
      }
      form.reset();
    });
  }

  // Attach to trigger buttons
  const triggers = document.querySelectorAll('.btn-open-consult');
  triggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const subject = btn.getAttribute('data-subject') || 'General Consultation';
      openConsultModal(subject);
    });
  });
}

function openConsultModal(subject = '') {
  const modalBackdrop = document.getElementById('consultModal');
  if (!modalBackdrop) return;

  const subjectInput = modalBackdrop.querySelector('#consultSubject');
  if (subjectInput && subject) {
    subjectInput.value = subject;
  }

  modalBackdrop.classList.add('active');
}

/**
 * Toast Notification System
 */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.classList.add('toast-container');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.classList.add('toast', `toast-${type}`);
  toast.innerHTML = `
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/**
 * Interactive Hiring & Position Selection Cards
 */
function initHiringCards() {
  const hiringCards = document.querySelectorAll('.hiring-card');
  if (hiringCards.length === 0) return;

  hiringCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // If clicking directly on apply button, button click handler opens modal
      if (e.target.classList.contains('hiring-apply-btn')) return;

      const isAlreadySelected = card.classList.contains('selected');
      hiringCards.forEach(c => c.classList.remove('selected'));

      if (!isAlreadySelected) {
        card.classList.add('selected');
      }
    });
  });

  const applyBtns = document.querySelectorAll('.hiring-apply-btn');
  applyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const jobTitle = btn.getAttribute('data-job-title') || 'Developer Position';
      openJobApplyModal(jobTitle);
    });
  });
}

/**
 * Open Job Application Modal pre-filled with specific Role
 */
function openJobApplyModal(jobTitle) {
  let modal = document.getElementById('jobApplyModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'jobApplyModal';
    modal.classList.add('modal-backdrop');
    modal.innerHTML = `
      <div class="modal-window">
        <div class="modal-header">
          <h3 class="modal-title">Apply for <span id="jobTitleSpan">${jobTitle}</span></h3>
          <button class="modal-close-btn" onclick="document.getElementById('jobApplyModal').classList.remove('active')" aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div class="modal-body">
          <form class="modal-form" id="jobApplyForm">
            <div class="modal-form-group">
              <label>Full Name</label>
              <input type="text" class="modal-input" placeholder="e.g. Rahul Sharma" required />
            </div>
            <div class="modal-form-group">
              <label>Email Address</label>
              <input type="email" class="modal-input" placeholder="name@company.com" required />
            </div>
            <div class="modal-form-group">
              <label>Phone Number / WhatsApp</label>
              <input type="tel" class="modal-input" placeholder="+91 98765 43210" required />
            </div>
            <div class="modal-form-group">
              <label>Years of Experience</label>
              <select class="modal-input" required>
                <option value="">Select experience level</option>
                <option value="0-1">0 - 1 Year (Junior / Intern)</option>
                <option value="1-3">1 - 3 Years (Mid-Level Developer)</option>
                <option value="3-5">3 - 5 Years (Senior Developer)</option>
                <option value="5+">5+ Years (Tech Lead)</option>
              </select>
            </div>
            <div class="modal-form-group">
              <label>Portfolio / GitHub / LinkedIn URL</label>
              <input type="url" class="modal-input" placeholder="https://github.com/yourprofile" required />
            </div>
            <div class="modal-form-group" style="background: rgba(37,99,235,0.04); padding: 14px; border-radius: 12px; border: 1px dashed rgba(37,99,235,0.25);">
              <label style="color: var(--accent-blue);">📄 Attach CV / Resume (PDF, DOC, DOCX)</label>
              <input type="file" id="jobCvFile" class="modal-input" accept=".pdf,.doc,.docx" style="padding: 8px; background: #ffffff;" />
              <div style="text-align: center; margin: 8px 0; font-size: 0.78rem; color: var(--text-muted); font-weight: 700;">— OR PASTE LINK —</div>
              <input type="url" id="jobCvUrl" class="modal-input" placeholder="Google Drive / Dropbox / Cloud Resume Link" />
            </div>
            <button type="submit" class="modal-submit-btn">
              <span>🚀 Submit Application &amp; CV</span>
            </button>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#jobApplyForm').addEventListener('submit', async (evt) => {
      evt.preventDefault();
      modal.classList.remove('active');
      const currentTitle = modal.querySelector('#jobTitleSpan').textContent;
      const inputs = modal.querySelectorAll('.modal-input');

      const name = inputs[0]?.value || '';
      const email = inputs[1]?.value || '';
      const phone = inputs[2]?.value || '';
      const experience = inputs[3]?.value || '';
      const portfolio = inputs[4]?.value || '';

      const fileInput = modal.querySelector('#jobCvFile');
      const cvUrlInput = modal.querySelector('#jobCvUrl');

      let cvFileName = '';
      let cvDataUrl = '';
      let cvUrl = cvUrlInput?.value || '';

      if (fileInput && fileInput.files && fileInput.files[0]) {
        const file = fileInput.files[0];
        cvFileName = file.name;
        try {
          cvDataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        } catch (err) {
          console.error('CV File reading error:', err);
        }
      }

      try {
        const res = await fetch(`${VITT_API_BASE}/api/careers/apply`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jobTitle: currentTitle,
            name,
            email,
            phone,
            experience,
            portfolio,
            cvFileName,
            cvDataUrl,
            cvUrl
          })
        });
        const data = await res.json();
        showToast(data.message || `🎉 Application & CV for ${currentTitle} submitted successfully!`, 'success');
      } catch (err) {
        showToast(`🎉 Application for ${currentTitle} submitted successfully! Our HR team will contact you within 24 hours.`, 'success');
      }
      modal.querySelector('#jobApplyForm').reset();
    });

    modal.addEventListener('click', (evt) => {
      if (evt.target === modal) modal.classList.remove('active');
    });
  } else {
    modal.querySelector('#jobTitleSpan').textContent = jobTitle;
  }

  modal.classList.add('active');
}

/**
 * Fetch and bind dynamic CMS site settings across frontend
 */
async function fetchSiteSettings() {
  try {
    const res = await fetch(`${VITT_API_BASE}/api/site-settings`);
    const data = await res.json();
    if (!data.success || !data.settings) return;

    const s = data.settings;

    // 1. Dynamically Render Hiring Cards Grid if jobPositions exists
    if (Array.isArray(s.jobPositions) && s.jobPositions.length > 0) {
      const hiringGrids = document.querySelectorAll('.hiring-cards-grid');
      hiringGrids.forEach(grid => {
        const openPositions = s.jobPositions.filter(p => p.isOpen !== false);
        if (openPositions.length > 0) {
          grid.innerHTML = openPositions.map(p => {
            const tagsHtml = Array.isArray(p.techTags)
              ? p.techTags.map(tag => `<span class="hiring-tech-tag">${tag}</span>`).join('')
              : '';

            return `
              <div class="hiring-card" data-job-id="${p.id}" data-job-title="${p.title}">
                <div>
                  <div class="hiring-card-badge">${p.badge || 'Engineering'}</div>
                  <h3 class="hiring-card-title">${p.title}</h3>
                  <div class="hiring-meta-pills">
                    ${p.experience ? `<span class="hiring-meta-pill">⏳ ${p.experience}</span>` : ''}
                    ${p.location ? `<span class="hiring-meta-pill">📍 ${p.location}</span>` : ''}
                    ${p.type ? `<span class="hiring-meta-pill">⏰ ${p.type}</span>` : ''}
                    ${p.salary ? `<span class="hiring-meta-pill">💰 ${p.salary}</span>` : ''}
                  </div>
                  <p class="hiring-card-desc">${p.description || ''}</p>
                  <div class="hiring-tech-tags">
                    ${tagsHtml}
                  </div>
                </div>
                <div class="hiring-card-footer">
                  <div class="hiring-status-badge">
                    <span class="status-pulse-dot"></span>
                    <span>🔥 ${p.vacancies || 1} Positions Required</span>
                  </div>
                  <button class="hiring-apply-btn" data-job-title="${p.title}">
                    ⚡ Apply Now
                  </button>
                </div>
              </div>
            `;
          }).join('');
        }
      });

      // Re-initialize click handlers for dynamically generated cards
      initHiringCards();
    }

    // 2. Render Announcement Banner if Active
    if (s.bannerActive && s.bannerText) {
      let banner = document.querySelector('.site-announcement-bar');
      if (!banner) {
        banner = document.createElement('div');
        banner.className = 'site-announcement-bar';
        banner.innerHTML = `
          <div class="announcement-content">
            <span>${s.bannerText}</span>
            <button onclick="this.parentElement.parentElement.remove()" aria-label="Close banner">✕</button>
          </div>
        `;
        document.body.prepend(banner);
      } else {
        const span = banner.querySelector('.announcement-content span');
        if (span) span.textContent = s.bannerText;
      }
    }

    // 3. Dynamically Render Esteemed Clients & Brand Partners
    if (Array.isArray(s.clients) && s.clients.length > 0) {
      window.vittClients = s.clients;
      const activeClients = s.clients.filter(c => c.isActive !== false);
      const sliderTrack = document.getElementById('clientsSliderTrack');
      if (sliderTrack && activeClients.length > 0) {
        const clientCardHTML = (c) => `
          <div class="client-logo-card">
            <img src="${c.logo}" alt="${c.name}" class="client-logo-img" />
            <span class="client-name">${c.name}</span>
          </div>
        `;
        // Set 1 + Set 2 duplicated for seamless infinite loop scroll
        const set1 = activeClients.map(clientCardHTML).join('');
        const set2 = activeClients.map(clientCardHTML).join('');
        sliderTrack.innerHTML = set1 + set2;
        initMouseDragScroll();
      }
    }

    // 4. Dynamically Render Blog Articles Grid on blog.html / homepage
    if (Array.isArray(s.blogs) && s.blogs.length > 0) {
      window.vittBlogs = s.blogs;
      const publishedBlogs = s.blogs.filter(b => b.isPublished !== false);
      const blogGrids = document.querySelectorAll('.blog-grid');
      blogGrids.forEach(grid => {
        if (publishedBlogs.length > 0) {
          grid.innerHTML = publishedBlogs.map(b => `
            <article class="blog-card" data-blog-id="${b.id}">
              <div class="blog-card-img-wrapper">
                <img src="${b.image}" class="blog-card-img" alt="${b.title}" />
              </div>
              <div class="blog-card-body">
                <div class="blog-card-tag">${b.category || 'Tech Insight'}</div>
                <h3>${b.title}</h3>
                <p>${b.excerpt || ''}</p>
                <div class="blog-card-meta">
                  <span>⏱️ ${b.readTime || '5 min read'} ${b.date ? `• ${b.date}` : ''}</span>
                  <button type="button" class="blog-read-link" onclick="openBlogReaderModal('${b.id}')" style="background:none; border:none; padding:0; font:inherit; cursor:pointer; color:var(--accent-blue); font-weight:700;">Read More &rarr;</button>
                </div>
              </div>
            </article>
          `).join('');
        }
      });
    }
  } catch (err) {
    console.warn('Site settings fetch skipped (running static or offline):', err);
  }
}

/**
 * Global Button Click Delegator
 * Ensures 100% of buttons on every page (Consultation, Plan Select, Apply Now, Smooth Scroll) work perfectly!
 */
function initGlobalButtonHandlers() {
  document.addEventListener('click', (e) => {
    const target = e.target.closest('a, button, .btn-plan-select, .btn-open-consult, .hiring-apply-btn, .btn-primary-hero, .btn-secondary-hero');
    if (!target) return;

    // 1. Hero Explore Services Button -> Redirect to services.html
    if (target.id === 'heroExploreBtn' || (target.classList.contains('btn-primary-hero') && target.getAttribute('href') === 'services.html')) {
      window.location.href = 'services.html';
      return;
    }

    // 2. Hero Consult Now & Consultation Modal Triggers -> Open Consultation Modal
    if (target.id === 'heroConsultBtn' || target.classList.contains('btn-open-consult') || target.classList.contains('nav-cta-btn')) {
      e.preventDefault();
      const subject = target.getAttribute('data-subject') || 'Executive Strategy Consultation';
      openConsultModal(subject);
      return;
    }

    // 3. Plan Selection Buttons -> Open Consultation Modal pre-filled
    if (target.classList.contains('btn-plan-select') || target.classList.contains('plan-btn')) {
      e.preventDefault();
      const planName = target.getAttribute('data-plan') || target.closest('.pricing-card, .plan-card')?.querySelector('.plan-name, .pricing-title')?.textContent?.trim() || 'Custom Plan';
      openConsultModal(`Inquiry for Plan: ${planName}`);
      return;
    }

    // 4. General Smooth Scroll Links (#contact, #capabilities, #pricing, etc.)
    const href = target.getAttribute('href');
    if (href && href.startsWith('#') && href.length > 1) {
      const section = document.querySelector(href);
      if (section) {
        e.preventDefault();
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
}

// Call global button handler registration immediately
initGlobalButtonHandlers();

/* ==========================================================================
   ENTERPRISE PLATFORM FEATURE INITIALIZERS
   ========================================================================== */

// 1. Keep the public site aligned with its light visual design.
function initThemeSwitcher() {
  document.documentElement.setAttribute('data-theme', 'light');
}

// 2. Reading Scroll Progress Bar
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
  });
}

// 3. Floating Back to Top Button
function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 3.5. Interactive Pricing Toggle Switch (One-Time Project vs Annual Retainer)
function initPricingToggle() {
  const wrappers = document.querySelectorAll('.pricing-toggle-wrapper');
  if (!wrappers.length) return;

  wrappers.forEach(wrapper => {
    const switchBtn = wrapper.querySelector('.pricing-switch');
    const labelMonthly = wrapper.querySelector('.pricing-label-monthly');
    const labelYearly = wrapper.querySelector('.pricing-label-yearly');
    const container = wrapper.closest('.section-plans, section, body') || document;
    const priceElements = container.querySelectorAll('.plan-price');

    function formatNumber(num) {
      return new Intl.NumberFormat('en-IN').format(num);
    }

    function setPricing(isYearly) {
      if (switchBtn) {
        switchBtn.classList.toggle('active', isYearly);
      }
      if (labelMonthly) {
        labelMonthly.classList.toggle('active', !isYearly);
      }
      if (labelYearly) {
        labelYearly.classList.toggle('active', isYearly);
      }

      priceElements.forEach(priceEl => {
        const monthlyVal = priceEl.getAttribute('data-monthly-price');
        const yearlyVal = priceEl.getAttribute('data-yearly-price');
        if (!monthlyVal && !yearlyVal) return;

        const val = isYearly ? (yearlyVal || monthlyVal) : (monthlyVal || yearlyVal);
        const periodText = isYearly ? '/year' : '/project';
        const formatted = formatNumber(parseInt(val, 10));

        priceEl.innerHTML = `<span class="plan-currency">&#8377;</span>${formatted}<span class="plan-period">${periodText}</span>`;
      });
    }

    // Event Listeners
    if (switchBtn) {
      switchBtn.addEventListener('click', () => {
        const isCurrentlyYearly = switchBtn.classList.contains('active');
        setPricing(!isCurrentlyYearly);
      });
    }

    if (labelMonthly) {
      labelMonthly.style.cursor = 'pointer';
      labelMonthly.addEventListener('click', () => setPricing(false));
    }

    if (labelYearly) {
      labelYearly.style.cursor = 'pointer';
      labelYearly.addEventListener('click', () => setPricing(true));
    }
  });
}

// 3.6. Interactive FAQ Accordion System
function initFAQAccordion() {
  document.addEventListener('click', (e) => {
    const questionBtn = e.target.closest('.faq-question');
    if (!questionBtn) return;

    e.preventDefault();
    e.stopPropagation();

    const currentItem = questionBtn.closest('.faq-item');
    if (!currentItem) return;

    const container = currentItem.closest('.faq-container, section, body') || document;
    const isActive = currentItem.classList.contains('active');

    // Close other FAQ items smoothly
    container.querySelectorAll('.faq-item').forEach(item => {
      if (item !== currentItem) {
        item.classList.remove('active');
      }
    });

    // Toggle clicked item
    currentItem.classList.toggle('active', !isActive);
  });
}

// 4. Floating Live AI Chat Widget
function initLiveChatWidget() {
  const toggleBtn = document.getElementById('chatToggleBtn');
  const closeBtn = document.getElementById('chatCloseBtn');
  const chatWindow = document.getElementById('chatWindow');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');

  if (!toggleBtn || !chatWindow) return;

  toggleBtn.addEventListener('click', () => chatWindow.classList.toggle('open'));
  closeBtn.addEventListener('click', () => chatWindow.classList.remove('open'));

  // Quick Chips Click Event
  document.querySelectorAll('.quick-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const text = chip.getAttribute('data-query');
      if (text) {
        handleUserMessage(text);
      }
    });
  });

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value.trim();
    if (!val) return;
    handleUserMessage(val);
    chatInput.value = '';
  });

  function handleUserMessage(msgText) {
    // Append User Message
    appendMessage(msgText, 'user');

    // Bot Response Logic
    setTimeout(() => {
      let botResponse = "Thank you for reaching out! A senior engineer from Vibrant India Tech will assist you shorty. Would you like to schedule a strategy call?";
      const lower = msgText.toLowerCase();

      if (lower.includes('price') || lower.includes('pricing') || lower.includes('cost') || lower.includes('package')) {
        botResponse = "💰 Our web development packages start at ₹25,000 for business sites and ₹35,000 for custom Shopify stores. Use our instant ROI Cost Estimator on page or book a quick strategy call!";
      } else if (lower.includes('shopify') || lower.includes('e-commerce') || lower.includes('store')) {
        botResponse = "🛍️ We specialize in Shopify Plus custom Liquid theme development, speed optimization, custom apps, and zero-downtime migrations that increase conversion rates!";
      } else if (lower.includes('seo') || lower.includes('traffic') || lower.includes('google')) {
        botResponse = "📈 Our SEO campaigns average 4.8x ROI with sub-1.5s page load optimization and guaranteed first-page keyword rankings on Google!";
      } else if (lower.includes('consultation') || lower.includes('call') || lower.includes('book') || lower.includes('strategy')) {
        botResponse = "⚡ I can book a 1-on-1 strategy call with our tech lead immediately! Please use the 'Consult Now' button at the top or leave your contact details here.";
      }

      appendMessage(botResponse, 'bot');
    }, 600);
  }

  function appendMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}

// 5. Interactive Project ROI & Cost Estimator Modal
function initCostEstimator() {
  const modal = document.getElementById('estimatorModal');
  const closeBtn = document.getElementById('closeEstimatorBtn');
  const totalDisplay = document.getElementById('estimatorTotalAmount');
  const submitProposalBtn = document.getElementById('submitEstimatorProposalBtn');

  if (!modal) return;

  let basePrice = 25000;
  let selectedCategory = 'Web Development';
  let selectedAddons = [];

  // Bind Calc Request Quote Button to open Estimator Modal
  const calcReqBtn = document.getElementById('calcRequestQuoteBtn');
  if (calcReqBtn) {
    calcReqBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
    });
  }

  closeBtn.addEventListener('click', () => modal.classList.remove('active'));

  // Category Selection
  document.querySelectorAll('#estimatorCategoryGrid .estimator-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('#estimatorCategoryGrid .estimator-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      basePrice = parseInt(opt.getAttribute('data-base')) || 25000;
      selectedCategory = opt.getAttribute('data-category');
      recalculateTotal();
    });
  });

  // Addon Selection
  document.querySelectorAll('#estimatorAddonsGrid .estimator-option').forEach(opt => {
    opt.addEventListener('click', () => {
      opt.classList.toggle('selected');
      const addon = opt.getAttribute('data-addon');
      if (opt.classList.contains('selected')) {
        if (!selectedAddons.includes(addon)) selectedAddons.push(addon);
      } else {
        selectedAddons = selectedAddons.filter(a => a !== addon);
      }
      recalculateTotal();
    });
  });

  function recalculateTotal() {
    let total = basePrice;
    document.querySelectorAll('#estimatorAddonsGrid .estimator-option.selected').forEach(opt => {
      total += parseInt(opt.getAttribute('data-cost')) || 0;
    });
    totalDisplay.textContent = `₹${total.toLocaleString('en-IN')}`;
  }

  submitProposalBtn.addEventListener('click', async () => {
    const totalEst = totalDisplay.textContent;
    try {
      const res = await fetch(`${VITT_API_BASE}/api/quote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory,
          scope: 'Custom ROI Estimator Scope',
          addons: selectedAddons,
          totalEstimate: totalEst
        })
      });
      const data = await res.json();
      showToast(data.message || '🚀 Proposal request recorded! Opening consultation details...', 'success');
      modal.classList.remove('active');
      openConsultModal(`Proposal Request for ${selectedCategory} (${totalEst})`);
    } catch (err) {
      showToast('🚀 Proposal request recorded! Opening consultation details...', 'success');
      modal.classList.remove('active');
      openConsultModal(`Proposal Request for ${selectedCategory} (${totalEst})`);
    }
  });
}

// 6. Searchable Interactive FAQ Accordion
function initFAQSearch() {
  const searchInput = document.getElementById('faqSearchInput');
  const faqItems = document.querySelectorAll('.faq-item');

  if (!faqItems.length) return;

  // Toggle Accordion Click
  faqItems.forEach(item => {
    const q = item.querySelector('.faq-question');
    if (q) {
      q.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    }
  });

  // Search Input Filter
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.toLowerCase().trim();
      faqItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        const keywords = item.getAttribute('data-keywords') || '';
        if (text.includes(term) || keywords.includes(term)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }
}

// 7. Free Website & SEO Audit Request Form Handler
function initAuditForm() {
  const form = document.getElementById('auditForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const websiteUrl = document.getElementById('auditWebsiteUrl').value;
    const email = document.getElementById('auditEmail').value;

    try {
      const res = await fetch(`${VITT_API_BASE}/api/audit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ websiteUrl, email })
      });
      const data = await res.json();
      showToast(data.message || `⚡ Audit request received for ${websiteUrl}! Check your email shortly.`, 'success');
      form.reset();
    } catch (err) {
      showToast(`⚡ Audit request received for ${websiteUrl}! Our team will email your report within 4 hours.`, 'success');
      form.reset();
    }
  });
}

// 8. Career Job Role Category Filter Tabs
function initCareerFilter() {
  const filterBtns = document.querySelectorAll('#careerFilterBar .job-filter-btn');
  const cards = document.querySelectorAll('#hiringCardsContainer .hiring-card');

  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-role-filter');
      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeInCard 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Initialize all enterprise features when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
  initScrollProgress();
  initBackToTop();
  initLiveChatWidget();
  initCostEstimator();
  initFAQSearch();
  initAuditForm();
  initCareerFilter();
  fetchSiteSettings();
  initHireModal();
});

/**
 * Hire Developers Modal Controller
 */
function initHireModal() {
  const modalOverlay = document.getElementById('hireDeveloperModal');
  const openBtns = document.querySelectorAll('.btn-open-hire, .nav-hire-btn');
  const closeBtn = document.getElementById('closeHireModalBtn');
  const hireForm = document.getElementById('hireForm');

  if (!modalOverlay) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const role = btn.getAttribute('data-role');
      if (role && document.getElementById('hireRoleSelect')) {
        document.getElementById('hireRoleSelect').value = role;
      }
      modalOverlay.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });

  if (hireForm) {
    hireForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('hireName')?.value || 'Client';
      const email = document.getElementById('hireEmail')?.value || '';
      const role = document.getElementById('hireRoleSelect')?.value || 'Full Stack Developer';
      const model = document.getElementById('hireModelSelect')?.value || 'Full-Time Dedicated';
      const details = document.getElementById('hireDetails')?.value || 'Inquiry';

      const waMsg = `Hi Vibrant India Tech, I want to hire a ${role} on a ${model} basis.\nName: ${name}\nEmail: ${email}\nDetails: ${details}`;
      const waUrl = `https://api.whatsapp.com/send?phone=919924488938&text=${encodeURIComponent(waMsg)}`;

      window.open(waUrl, '_blank');
      modalOverlay.classList.remove('active');
      hireForm.reset();
    });
  }
}

/**
 * Easy Mouse Drag & Horizontal Scroll Handler
 */
function initMouseDragScroll() {
  const wrappers = document.querySelectorAll('.clients-slider-wrapper, .tech-slider-wrapper');
  wrappers.forEach(slider => {
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      slider.classList.add('is-dragging');
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
      isDown = false;
      slider.classList.remove('is-dragging');
    });

    slider.addEventListener('mouseup', () => {
      isDown = false;
      slider.classList.remove('is-dragging');
    });

    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2;
      slider.scrollLeft = scrollLeft - walk;
    });
  });
}

/**
 * Global Consultation Modal Controller & Dynamic Creation
 */
function openConsultModal(subjectText = '') {
  let modal = document.getElementById('consultModal');

  // If modal doesn't exist in DOM, create it dynamically!
  if (!modal) {
    const modalHTML = `
    <div class="modal-backdrop" id="consultModal">
      <div class="modal-window">
        <div class="modal-header">
          <h3 class="modal-title">Request Expert Consultation</h3>
          <button class="modal-close-btn" aria-label="Close Modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div class="modal-body">
          <form class="modal-form">
            <div class="modal-form-group">
              <label for="consultName">Your Name</label>
              <input type="text" id="consultName" class="modal-input" placeholder="e.g. Rahul Sharma" required />
            </div>
            <div class="modal-form-group">
              <label for="consultEmail">Email Address</label>
              <input type="email" id="consultEmail" class="modal-input" placeholder="name@company.com" required />
            </div>
            <div class="modal-form-group">
              <label for="consultPhone">Phone Number / WhatsApp</label>
              <input type="tel" id="consultPhone" class="modal-input" placeholder="+91 98765 43210" required />
            </div>
            <div class="modal-form-group">
              <label for="consultSubject">Requirement / Service Interested In</label>
              <input type="text" id="consultSubject" class="modal-input" placeholder="Web Dev, SEO, E-Commerce, etc." />
            </div>
            <button type="submit" class="modal-submit-btn">
              <span>🚀 Book Free Strategy Call</span>
            </button>
          </form>
        </div>
      </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    modal = document.getElementById('consultModal');
    initConsultModalEvents(modal);
  }

  // Pre-fill subject if provided
  const subjInput = modal.querySelector('#consultSubject');
  if (subjInput && subjectText) {
    subjInput.value = subjectText;
  }

  modal.classList.add('active');
}

function initConsultModalEvents(modal) {
  if (!modal) return;
  const closeBtn = modal.querySelector('.modal-close-btn');
  const form = modal.querySelector('.modal-form');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = modal.querySelector('#consultName')?.value || 'Client';
      const email = modal.querySelector('#consultEmail')?.value || '';
      const phone = modal.querySelector('#consultPhone')?.value || '';
      const subject = modal.querySelector('#consultSubject')?.value || 'General Inquiry';

      const waMsg = `Hi Vibrant India Tech, I'd like to request a strategy call.\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nRequirement: ${subject}`;
      const waUrl = `https://api.whatsapp.com/send?phone=919924488938&text=${encodeURIComponent(waMsg)}`;

      window.open(waUrl, '_blank');
      modal.classList.remove('active');
      form.reset();
    });
  }
}

function initConsultModal() {
  const modal = document.getElementById('consultModal');
  if (modal) {
    initConsultModalEvents(modal);
  }
}

/**
 * Interactive Full Blog Post Reader Modal Window
 */
function openBlogReaderModal(blogId) {
  const blogs = window.vittBlogs || [];
  const b = blogs.find(item => item.id === blogId) || {
    title: 'Blog Article',
    category: 'Technology',
    readTime: '5 min read',
    image: 'images/blog_ai_business.png',
    excerpt: 'Detailed tech insight article.',
    content: 'Full article content.',
    date: 'Aug 2026'
  };

  let modal = document.getElementById('blogReaderModal');
  if (!modal) {
    const modalHTML = `
    <div class="modal-backdrop" id="blogReaderModal" style="z-index: 9999;">
      <div class="modal-window" style="max-width: 760px; max-height: 90vh; overflow-y: auto; padding: 0;">
        <div style="position: relative;">
          <img id="blogModalImg" src="" alt="Blog Cover" style="width: 100%; height: 260px; object-fit: cover; border-top-left-radius: 20px; border-top-right-radius: 20px;" />
          <button class="modal-close-btn" id="closeBlogModalBtn" aria-label="Close Modal" style="position: absolute; top: 16px; right: 16px; background: rgba(0,0,0,0.6); color: #fff; border: none; border-radius: 50%; width: 36px; height: 36px; cursor: pointer; display: flex; align-items: center; justify-content: center;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div style="padding: 32px;">
          <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 12px; flex-wrap: wrap;">
            <span id="blogModalTag" class="portfolio-category-badge" style="background: rgba(37,99,235,0.1); color: var(--accent-blue); padding: 4px 12px; border-radius: 100px; font-weight: 700; font-size: 0.8rem;">Category</span>
            <span id="blogModalMeta" style="font-size: 0.85rem; color: var(--text-muted);">⏱️ 5 min read</span>
          </div>
          <h2 id="blogModalTitle" style="font-size: 1.8rem; font-weight: 800; color: var(--text-primary); margin-bottom: 16px; line-height: 1.3;">Article Title</h2>
          <p id="blogModalExcerpt" style="font-size: 1.05rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 24px; border-left: 4px solid var(--accent-blue); padding-left: 16px; line-height: 1.6;">Short excerpt</p>
          <div id="blogModalContent" style="font-size: 0.98rem; color: var(--text-primary); line-height: 1.8; white-space: pre-line; margin-bottom: 32px; border-top: 1px solid var(--border-subtle); padding-top: 20px;">
            Full content...
          </div>
          <div style="display: flex; gap: 16px; justify-content: space-between; align-items: center; background: var(--bg-dark); padding: 20px; border-radius: 16px; border: 1px solid var(--border-subtle);">
            <div>
              <strong style="display: block; color: var(--text-primary);">Want to build AI & Cloud solutions for your brand?</strong>
              <span style="font-size: 0.85rem; color: var(--text-secondary);">Consult with Vibrant India Tech engineering team today.</span>
            </div>
            <button type="button" class="modal-submit-btn btn-open-consult" style="padding: 10px 20px; font-size: 0.88rem; width: auto;" onclick="document.getElementById('blogReaderModal').classList.remove('active'); openConsultModal('Tech & Strategy Call from Blog');">
              🚀 Book Strategy Call
            </button>
          </div>
        </div>
      </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    modal = document.getElementById('blogReaderModal');

    const closeBtn = modal.querySelector('#closeBlogModalBtn');
    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  }

  modal.querySelector('#blogModalImg').src = b.image || 'images/blog_ai_business.png';
  modal.querySelector('#blogModalTag').textContent = b.category || 'Tech Insight';
  modal.querySelector('#blogModalMeta').textContent = `⏱️ ${b.readTime || '5 min read'} ${b.date ? `• ${b.date}` : ''}`;
  modal.querySelector('#blogModalTitle').textContent = b.title || 'Blog Article';
  modal.querySelector('#blogModalExcerpt').textContent = b.excerpt || '';
  modal.querySelector('#blogModalContent').textContent = b.content || b.excerpt || '';

  modal.classList.add('active');
}

window.openBlogReaderModal = openBlogReaderModal;


// ==========================================================================
// VIBRANTTECH 3D HERO GSAP SEQUENTIAL ENTRANCE ANIMATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // 1. Navbar
    tl.fromTo('#siteHeader', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 });

    // 2. Eyebrow, Heading, Sub, CTAs
    tl.fromTo('#vhEy', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.4')
      .fromTo('#vhH', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.3')
      .fromTo('#vhS', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
      .fromTo('#vhC a, #vhC button', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.12 }, '-=0.3');

    // 3. Central 3D Laptop
    tl.fromTo('#vhLap', { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.5');

    // 4. Staggered 3D Service Cards (sequential 1 by 1)
    tl.fromTo('.vhero-card', 
      { opacity: 0 }, 
      { opacity: 1, duration: 0.5, stagger: 0.08 }, 
      '-=0.4'
    );

    // 5. Connecting Arrows draw in
    tl.fromTo('.varrow-path', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.2');

    // 6. Trusted brand strip
    tl.fromTo('.vhero-trusted', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.3');
  }
});


// Scale the complete visual together; connect cards to the image silhouette.
document.addEventListener('DOMContentLoaded', () => {
  const visual = document.querySelector('.vhero-visual');
  if (!visual) return;
  const scene = visual.querySelector('.vhero-scene');
  const laptop = scene.querySelector('.vhero-laptop-wrap');
  const image = laptop.querySelector('img');
  const arrows = scene.querySelector('.vhero-arrows');
  const cards = [...scene.querySelectorAll('.vhero-card')];
  const paths = [...arrows.querySelectorAll('.varrow-path')];
  // Normalized points on the existing laptop image's screen and keyboard edges.
  const targets = [[.37,.22],[.32,.52],[.30,.91],[.92,.14],[.92,.52],[.92,.91]];
  const layout = () => {
    const desktop = window.matchMedia('(min-width: 1101px)').matches;
    if (!desktop) {
      visual.style.removeProperty('height');
      scene.style.removeProperty('--visual-scale');
      return;
    }
    const scale = Math.min(1, visual.clientWidth / 1040);
    scene.style.setProperty('--visual-scale', scale);
    visual.style.height = (625 * scale) + 'px';
    arrows.setAttribute('viewBox', '0 0 1040 625');
    const marker = arrows.querySelector('#vArrowHead');
    marker.setAttribute('markerWidth', 9 / scale);
    marker.setAttribute('markerHeight', 8 / scale);
    marker.setAttribute('viewBox', '0 0 9 8');
    cards.forEach((card, i) => {
      const left = i < 3;
      const bottom = i % 3 === 2;
      const endX = laptop.offsetLeft + laptop.offsetWidth * targets[i][0];
      const endY = laptop.offsetTop + laptop.offsetHeight * targets[i][1];
      const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
      // Project the laptop endpoint onto the facing card edge.
      // Stay off the rounded corners so the connector visibly meets the border.
      const x = bottom
        ? clamp(endX, card.offsetLeft + 16, card.offsetLeft + card.offsetWidth - 16)
        : card.offsetLeft + (left ? card.offsetWidth : 0);
      const y = bottom
        ? card.offsetTop
        : clamp(endY, card.offsetTop + 16, card.offsetTop + card.offsetHeight - 16);
      const dx = endX - x;
      const dy = endY - y;
      const distance = Math.hypot(dx, dy);
      // One shallow quadratic curve, with no prescribed path length.
      // A tiny perpendicular offset keeps the entire path direct and monotonic.
      const bend = Math.min(3, distance * 0.06);
      const controlX = (x + endX) / 2 - dy / Math.max(1, distance) * bend;
      const controlY = (y + endY) / 2 + dx / Math.max(1, distance) * bend;
      paths[i].setAttribute('d', 'M ' + x + ' ' + y +
        ' Q ' + controlX + ' ' + controlY + ' ' + endX + ' ' + endY);
    });
  };
  const observer = new ResizeObserver(layout);
  [visual, laptop, ...cards].forEach(element => observer.observe(element));
  image.addEventListener('load', layout);
  window.addEventListener('resize', layout, { passive: true });
  layout();
});


// Homepage enquiry form: show success only after the API accepts the request.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('homeContactForm');
  if (!form) return;
  const status = document.getElementById('homeContactStatus');
  const button = form.querySelector('[type="submit"]');
  let pending = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    const payload = Object.fromEntries(new FormData(form));
    Object.keys(payload).forEach(key => { payload[key] = payload[key].trim(); });
    if (!payload.name || !payload.message) {
      status.dataset.state = 'error';
      status.textContent = 'Please enter your name and a few details about your project.';
      return;
    }
    pending = true;
    const originalButton = button.innerHTML;
    button.disabled = true;
    button.textContent = 'Sending...';
    form.setAttribute('aria-busy', 'true');
    status.dataset.state = 'pending';
    status.textContent = 'Sending your enquiry...';
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const endpoint = window.location.protocol === 'file:'
        ? 'http://localhost:5000/api/contact'
        : VITT_API_BASE + '/api/contact';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Enquiry was not accepted');
      status.dataset.state = 'success';
      status.textContent = 'Thank you! Your enquiry has been received. Our team will be in touch soon.';
      form.reset();
    } catch (error) {
      status.dataset.state = 'error';
      status.textContent = 'We could not send your enquiry. Please try again, or email info@vibrantindiatech.com. Your details are still here.';
    } finally {
      window.clearTimeout(timeout);
      pending = false;
      button.disabled = false;
      button.innerHTML = originalButton;
      form.removeAttribute('aria-busy');
    }
  });
});
