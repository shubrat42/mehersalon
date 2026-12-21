/* ==========================================================================
   MEHER SALON & SPA — Shared interactions
   Header/footer components, navigation, gallery, sliders, validation
   ========================================================================== */
(function () {
  'use strict';

  const PHONE_DISPLAY = '+91 98200 12345';
  const PHONE_RAW = '+919820012345';
  const WHATSAPP_RAW = '919820012345';
  const ADDRESS = '14 Turner Road, Bandra West, Mumbai 400050';
  const WA_BASE = 'https://wa.me/' + WHATSAPP_RAW + '?text=';

  /* ---------- Inline SVG icon sprite ---------- */
  const sprite = `
  <svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">
    <symbol id="i-phone" viewBox="0 0 20 20"><path d="M6.6 2.5c.4 0 .8.3.9.7l.9 3a1 1 0 0 1-.3 1L6.6 8.7a11 11 0 0 0 4.7 4.7l1.5-1.5a1 1 0 0 1 1-.3l3 .9c.4.1.7.5.7.9V16a2 2 0 0 1-2 2C8.6 18 2 11.4 2 4.5a2 2 0 0 1 2-2z"/></symbol>
    <symbol id="i-whatsapp" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></symbol>
    <symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></symbol>
    <symbol id="i-chevron-left" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></symbol>
    <symbol id="i-chevron-right" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></symbol>
    <symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></symbol>
    <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
    <symbol id="i-zoom" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M16 16l4.5 4.5M11 8v6M8 11h6"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></symbol>
    <symbol id="i-check-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16 9.5"/></symbol>
    <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/></symbol>
    <symbol id="i-gift" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M12 8v13M12 8C10 8 7 7.4 7 5a2.2 2.2 0 0 1 4-1.3L12 8zm0 0c2 0 5-.6 5-3a2.2 2.2 0 0 0-4-1.3L12 8z"/></symbol>
    <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></symbol>
    <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></symbol>
    <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.2a3.2 3.2 0 0 1 0 6.2M17.5 14.4c2.1.6 3.5 2.5 3.5 5.1"/></symbol>
    <symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="8" r="5.5"/><path d="M8.5 12.5L7 22l5-3 5 3-1.5-9.5"/></symbol>
    <symbol id="i-gem" viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3L8 9l4 12 4-12-2-6"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v5c0 5-3.5 8.2-8 10-4.5-1.8-8-5-8-10V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/></symbol>
    <symbol id="i-leaf" viewBox="0 0 24 24"><path d="M20 4C10 4 4 9 4 17c0 1.5.3 2.6.7 3.5C6 14 10 11 15 9c-4 3-8 6-9.5 12C14 21 20 15 20 4z"/></symbol>
    <symbol id="i-flower" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.4"/><path d="M12 9.6c-2.6-4.5-.4-7.6 0-7.6s2.6 3.1 0 7.6zM14.4 12c4.5-2.6 7.6-.4 7.6 0s-3.1 2.6-7.6 0zM12 14.4c2.6 4.5.4 7.6 0 7.6s-2.6-3.1 0-7.6zM9.6 12C5.1 14.6 2 12.4 2 12s3.1-2.6 7.6 0zM13.7 10.3c3.5-3.5 6.6-2.7 6.6-2.7s.8 3.1-2.7 6.6M10.3 13.7c-3.5 3.5-6.6 2.7-6.6 2.7s-.8-3.1 2.7-6.6M13.7 13.7c3.5 3.5 2.7 6.6 2.7 6.6s-3.1.8-6.6-2.7M10.3 10.3C6.8 6.8 7.6 3.7 7.6 3.7s3.1-.8 6.6 2.7"/></symbol>
    <symbol id="i-sparkles" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></symbol>
    <symbol id="i-scissors" viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 8l12 10M8 16L20 6"/></symbol>
    <symbol id="i-droplet" viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5c.2 1.5 1.2 2.5 2.5 2.7"/></symbol>
    <symbol id="i-brush" viewBox="0 0 24 24"><path d="M18 2l4 4-9 9-4-4zM9 11l-5 5c-.8.8-.8 2.2 0 3s2.2.8 3 0l5-5"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></symbol>
    <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></symbol>
    <symbol id="i-wind" viewBox="0 0 24 24"><path d="M3 8h10a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5"/></symbol>
    <symbol id="i-crown" viewBox="0 0 24 24"><path d="M3 19h18M4 8l4 4 4-7 4 7 4-4-1.5 9h-13z"/></symbol>
    <symbol id="i-instagram" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor" stroke="none"/></symbol>
    <symbol id="i-facebook" viewBox="0 0 24 24"><path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></symbol>
    <symbol id="i-youtube" viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2l5 2.8-5 2.8z"/></symbol>
    <symbol id="i-send" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></symbol>
    <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/></symbol>
    <symbol id="i-arrow-up-right" viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></symbol>
  </svg>`;

  /* ---------- Brand lockup ---------- */
  const brandMark = `
  <svg viewBox="0 0 64 72" fill="none" aria-hidden="true">
    <path d="M32 53C18 47 13 34 18 22c7 2 12 9 14 18 2-9 7-16 14-18 5 12 0 25-14 31Z" stroke="#D98A7D" stroke-width="1.7"/>
    <path d="M32 53c-7-9-8-19-4-28 2 8 3 18 4 28Z" stroke="#D98A7D" stroke-width="1.3"/>
    <path d="M32 53c7-9 8-19 4-28-2 8-3 18-4 28Z" stroke="#D98A7D" stroke-width="1.3"/>
    <path d="M32 54c-9-3-15-9-18-17 8 1 14 7 18 17Z" stroke="#C6A27C" stroke-width="1.2"/>
    <path d="M32 54c9-3 15-9 18-17-8 1-14 7-18 17Z" stroke="#C6A27C" stroke-width="1.2"/>
    <circle cx="32" cy="13" r="3" fill="#D98A7D"/>
    <path d="M19 62h26" stroke="#C6A27C" stroke-width="1.2"/>
  </svg>`;
  const brandHTML = `
  <a href="index.html" class="brand" aria-label="Meher Salon and Spa — Home">
    ${brandMark}
    <span class="brand-text">
      <span class="brand-name">MEHER</span>
      <span class="brand-sub">Salon &amp; Spa</span>
    </span>
  </a>`;

  /* ---------- Header ---------- */
  const headerHTML = `
  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      ${brandHTML}
      <nav class="main-nav" id="mainNav" aria-label="Primary navigation">
        <ul class="nav-list">
          <li><a href="index.html" data-nav="home">Home</a></li>
          <li><a href="about.html" data-nav="about">About Us</a></li>
          <li class="has-dropdown">
            <a href="services.html" data-nav="services">Services <svg class="icon chev"><use href="#i-chevron-down"></use></svg></a>
            <ul class="dropdown">
              <li class="dd-title">Hair</li>
              <li><a href="services.html#hair">Hair Styling &amp; Cuts</a></li>
              <li><a href="services.html#colour">Hair Colouring</a></li>
              <li><a href="services.html#hairspa">Hair Spa &amp; Treatments</a></li>
              <li class="dd-title">Skin &amp; Bridal</li>
              <li><a href="services.html#facials">Facials &amp; Clean-ups</a></li>
              <li><a href="services.html#skincare">Advanced Skincare</a></li>
              <li><a href="services.html#bridal">Bridal Makeup</a></li>
              <li class="dd-title">Nails &amp; Wellness</li>
              <li><a href="services.html#nails">Manicure &amp; Pedicure</a></li>
              <li><a href="services.html#spa">Spa &amp; Body Therapies</a></li>
            </ul>
          </li>
          <li class="has-dropdown">
            <a href="experts-gallery.html" data-nav="experts">Experts &amp; Gallery <svg class="icon chev"><use href="#i-chevron-down"></use></svg></a>
            <ul class="dropdown">
              <li><a href="experts-gallery.html#experts">Meet Our Experts</a></li>
              <li><a href="experts-gallery.html#gallery">Gallery</a></li>
              <li><a href="experts-gallery.html#gallery">Bridal Transformations</a></li>
              <li><a href="about.html#facilities">Our Salon Spaces</a></li>
            </ul>
          </li>
          <li><a href="pricing-contact.html" data-nav="pricing">Pricing &amp; Contact</a></li>
        </ul>
        <div class="mobile-nav-extra">
          <a class="btn btn-primary" href="pricing-contact.html#book"><svg class="icon"><use href="#i-calendar"></use></svg> Book Appointment</a>
          <div class="mobile-contact">
            <a href="tel:${PHONE_RAW}"><svg class="icon" style="fill:currentColor;stroke:none"><use href="#i-phone"></use></svg> ${PHONE_DISPLAY}</a>
            <a href="mailto:hello@mehersalon.in"><svg class="icon"><use href="#i-mail"></use></svg> hello@mehersalon.in</a>
            <span style="font-size:12.5px;color:#9b8f89">${ADDRESS}</span>
          </div>
        </div>
      </nav>
      <div class="header-actions">
        <a class="header-phone" href="tel:${PHONE_RAW}">
          <span class="phone-dot"><svg class="icon"><use href="#i-phone"></use></svg></span>
          ${PHONE_DISPLAY}
        </a>
        <a class="btn btn-primary btn-sm header-book" href="pricing-contact.html#book">Book Appointment</a>
        <button class="menu-toggle" id="menuToggle" type="button" aria-label="Open navigation menu" aria-controls="mainNav" aria-expanded="false">
          <svg class="icon" id="menuIcon"><use href="#i-menu"></use></svg>
        </button>
      </div>
    </div>
  </header>`;

  /* ---------- Footer ---------- */
  const footerHTML = `
  <footer class="site-footer" id="contact">
    <div class="newsletter">
      <div class="container newsletter-inner">
        <div>
          <span class="script-label" style="font-size:2rem;margin-bottom:-2px">Stay in the glow</span>
          <h3>Join the Meher Circle</h3>
          <p>Seasonal offers, skincare notes and first access to festive appointments.</p>
        </div>
        <form class="newsletter-form" id="newsletterForm" novalidate>
          <label class="sr-only" for="newsletterEmail" style="position:absolute;left:-9999px">Email address</label>
          <input type="email" id="newsletterEmail" name="newsletter_email" placeholder="Your email address" autocomplete="email" aria-describedby="newsMsg">
          <button class="btn btn-primary" type="submit">Subscribe <svg class="icon"><use href="#i-arrow-right"></use></svg></button>
          <p class="news-msg" id="newsMsg" role="status" aria-live="polite"></p>
        </form>
      </div>
    </div>
    <div class="container" style="padding-top:70px">
      <div class="footer-grid">
        <div class="footer-brand">
          ${brandHTML}
          <p>A premium Indian salon and spa in Bandra West, Mumbai. We blend time-honoured rituals with modern craft so every guest leaves feeling seen, rested and radiant.</p>
          <div class="footer-socials" aria-label="Follow Meher on social media">
            <a href="https://www.instagram.com/explore/tags/indiansalon/" target="_blank" rel="noopener" aria-label="Meher on Instagram"><svg class="icon"><use href="#i-instagram"></use></svg></a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Meher on Facebook"><svg class="icon"><use href="#i-facebook"></use></svg></a>
            <a href="https://www.youtube.com/results?search_query=indian+bridal+makeup" target="_blank" rel="noopener" aria-label="Meher on YouTube"><svg class="icon"><use href="#i-youtube"></use></svg></a>
            <a href="${WA_BASE}${encodeURIComponent('Hello Meher Salon & Spa, I would like to know more about your services.')}" target="_blank" rel="noopener" aria-label="Chat with Meher on WhatsApp"><svg class="icon" style="fill:currentColor;stroke:none"><use href="#i-whatsapp"></use></svg></a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Explore</h4>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="services.html">Services &amp; Treatments</a></li>
            <li><a href="experts-gallery.html">Experts &amp; Gallery</a></li>
            <li><a href="pricing-contact.html">Pricing &amp; Contact</a></li>
            <li><a href="pricing-contact.html#book">Book Appointment</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Our Rituals</h4>
          <ul class="footer-links">
            <li><a href="services.html#hair">Hair Couture</a></li>
            <li><a href="services.html#facials">Facials &amp; Skincare</a></li>
            <li><a href="services.html#bridal">Bridal Makeup</a></li>
            <li><a href="services.html#nails">Nails &amp; Grooming</a></li>
            <li><a href="services.html#spa">Spa &amp; Body Therapies</a></li>
            <li><a href="index.html#gift-cards">Gift Cards</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Visit Meher</h4>
          <ul class="footer-contact">
            <li><svg class="icon"><use href="#i-pin"></use></svg><span>14 Turner Road, Bandra West,<br>Mumbai 400050, Maharashtra</span></li>
            <li><svg class="icon"><use href="#i-phone" style="fill:currentColor;stroke:none"></use></svg><a href="tel:${PHONE_RAW}">${PHONE_DISPLAY}</a></li>
            <li><svg class="icon"><use href="#i-mail"></use></svg><a href="mailto:hello@mehersalon.in">hello@mehersalon.in</a></li>
          </ul>
          <div class="footer-hours">
            <strong>Mon – Fri:</strong> 10:00 AM – 8:00 PM<br>
            <strong>Sat – Sun:</strong> 9:00 AM – 9:00 PM
          </div>
          <div class="footer-insta" aria-label="Meher gallery previews">
            <a href="experts-gallery.html#gallery" aria-label="View bridal gallery"><img src="images/gallery-1.jpg" alt="Bridal eye makeup at Meher"></a>
            <a href="experts-gallery.html#gallery" aria-label="View nail art gallery"><img src="images/gallery-4.jpg" alt="Traditional Indian bridal look"></a>
            <a href="experts-gallery.html#gallery" aria-label="View spa gallery"><img src="images/gallery-8.jpg" alt="Relaxing facial ritual at Meher"></a>
            <a href="experts-gallery.html#gallery" aria-label="View hair gallery"><img src="images/gallery-5.jpg" alt="Nail care at Meher salon"></a>
            <a href="experts-gallery.html#gallery" aria-label="View salon gallery"><img src="images/gallery-12.jpg" alt="Meher salon interior"></a>
            <a href="experts-gallery.html#gallery" aria-label="View makeup gallery"><img src="images/gallery-3.jpg" alt="Bridal jewellery and makeup"></a>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom-footer">
      <div class="container bottom-footer-inner">
        <p style="margin:0">&copy; <span id="year"></span> Meher Salon &amp; Spa. All rights reserved.</p>
        <div class="bottom-links">
          <a href="pricing-contact.html#faq"><svg class="icon"><use href="#i-shield"></use></svg> Cancellation &amp; Privacy</a>
          <a href="https://www.instagram.com/explore/tags/indiansalon/" target="_blank" rel="noopener"><svg class="icon"><use href="#i-instagram"></use></svg> @mehersalon</a>
        </div>
      </div>
    </div>
  </footer>
  <a class="wa-float" href="${WA_BASE}${encodeURIComponent('Hello Meher Salon & Spa, I would like to book an appointment.')}" target="_blank" rel="noopener" aria-label="Chat with Meher Salon and Spa on WhatsApp">
    <svg class="icon"><use href="#i-whatsapp"></use></svg>
  </a>
  <div class="toast" id="siteToast" role="status" aria-live="polite"><svg class="icon"><use href="#i-check-circle"></use></svg><span id="toastText"></span></div>`;

  /* ---------- Inject components ---------- */
  document.body.insertAdjacentHTML('afterbegin', sprite);
  const headerMount = document.getElementById('site-header');
  const footerMount = document.getElementById('site-footer');
  if (headerMount) headerMount.outerHTML = headerHTML;
  if (footerMount) footerMount.outerHTML = footerHTML;

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Toast ---------- */
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById('siteToast');
    const text = document.getElementById('toastText');
    if (!toast || !text) return;
    text.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  /* ---------- Header behaviour ---------- */
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const menuIcon = document.getElementById('menuIcon');

  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 20);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const page = document.body.dataset.page;
  if (page) {
    const active = document.querySelector('.nav-list > li > a[data-nav="' + page + '"]');
    if (active) active.classList.add('active');
  }

  function closeMenu() {
    if (!mainNav || !menuToggle) return;
    mainNav.classList.remove('open');
    document.body.classList.remove('nav-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    if (menuIcon) menuIcon.innerHTML = '<use href="#i-menu"></use>';
  }
  function openMenu() {
    if (!mainNav || !menuToggle) return;
    mainNav.classList.add('open');
    document.body.classList.add('nav-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    if (menuIcon) menuIcon.innerHTML = '<use href="#i-x"></use>';
  }
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.contains('open') ? closeMenu() : openMenu();
    });
  }
  if (mainNav) {
    mainNav.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMenu();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) closeMenu();
  });

  /* ---------- Reveal on scroll ---------- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
        const duration = 1500;
        const start = performance.now();
        const step = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const value = target * eased;
          el.textContent = (decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString('en-IN')) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach((el) => {
      el.textContent = el.dataset.count + (el.dataset.suffix || '');
    });
  }

  /* ---------- Testimonials slider ---------- */
  const track = document.querySelector('.t-track');
  if (track) {
    const prev = document.querySelector('.t-prev');
    const next = document.querySelector('.t-next');
    const dotsWrap = document.querySelector('.t-dots');
    let pages = 1;

    function getStep() {
      const slide = track.querySelector('.t-slide');
      if (!slide) return track.clientWidth;
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 0) || 0;
      return slide.getBoundingClientRect().width + gap;
    }
    function buildDots() {
      if (!dotsWrap) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      pages = Math.max(1, Math.round(maxScroll / track.clientWidth) + 1);
      dotsWrap.innerHTML = '';
      for (let i = 0; i < pages; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to testimonial group ' + (i + 1));
        b.addEventListener('click', () => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }));
        dotsWrap.appendChild(b);
      }
      updateDots();
      if (prev) prev.disabled = false;
      if (next) next.disabled = false;
    }
    function updateDots() {
      if (!dotsWrap) return;
      const idx = pages <= 1 ? 0 : Math.round(track.scrollLeft / track.clientWidth);
      [...dotsWrap.children].forEach((d, i) => {
        d.classList.toggle('active', i === Math.min(idx, pages - 1));
        d.setAttribute('aria-current', i === Math.min(idx, pages - 1) ? 'true' : 'false');
      });
    }
    if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -getStep(), behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => track.scrollBy({ left: getStep(), behavior: 'smooth' }));
    let scrollRaf;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(updateDots);
    }, { passive: true });
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(buildDots, 180);
    });
    buildDots();
  }

  /* ---------- Gallery lightbox + filters ---------- */
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.id = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Gallery image viewer');
  lb.innerHTML = `
    <button class="lb-btn lb-close" type="button" aria-label="Close gallery viewer"><svg class="icon"><use href="#i-x"></use></svg></button>
    <div class="lightbox-inner">
      <button class="lb-btn lb-prev" type="button" aria-label="Previous image"><svg class="icon"><use href="#i-chevron-left"></use></svg></button>
      <div class="lightbox-img-wrap">
        <span class="lb-count" id="lbCount"></span>
        <img id="lbImage" src="" alt="">
      </div>
      <button class="lb-btn lb-next" type="button" aria-label="Next image"><svg class="icon"><use href="#i-chevron-right"></use></svg></button>
      <div class="lightbox-caption" id="lbCaption"></div>
    </div>`;
  document.body.appendChild(lb);

  const lbImage = document.getElementById('lbImage');
  const lbCaption = document.getElementById('lbCaption');
  const lbCount = document.getElementById('lbCount');
  const lbClose = lb.querySelector('.lb-close');
  const lbPrev = lb.querySelector('.lb-prev');
  const lbNext = lb.querySelector('.lb-next');
  let lbItems = [];
  let lbIndex = 0;
  let lastFocus = null;

  function visibleGalleryItems() {
    return [...document.querySelectorAll('.g-item')].filter((el) => !el.hidden && el.offsetParent !== null);
  }
  function renderLightbox() {
    const item = lbItems[lbIndex];
    if (!item) return;
    const img = item.querySelector('img');
    lbImage.src = item.dataset.full || (img ? img.currentSrc || img.src : '');
    lbImage.alt = img ? img.alt : '';
    const title = item.querySelector('.g-title, h3');
    const cat = item.querySelector('.g-caption > span:not(.g-title)');
    lbCaption.innerHTML = (title ? title.textContent : '') + (cat ? '<span>' + cat.textContent.trim() + '</span>' : '');
    lbCount.textContent = (lbIndex + 1) + ' / ' + lbItems.length;
    lbPrev.style.visibility = lbItems.length > 1 ? 'visible' : 'hidden';
    lbNext.style.visibility = lbItems.length > 1 ? 'visible' : 'hidden';
  }
  function openLightbox(item) {
    lbItems = visibleGalleryItems();
    lbIndex = lbItems.indexOf(item);
    if (lbIndex < 0) lbIndex = 0;
    lastFocus = document.activeElement;
    renderLightbox();
    lb.classList.add('open');
    document.body.classList.add('modal-open');
    lbClose.focus();
  }
  function closeLightbox() {
    lb.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }
  function stepLightbox(dir) {
    if (!lbItems.length) return;
    lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
    renderLightbox();
  }
  document.querySelectorAll('.g-item').forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      openLightbox(item);
    });
  });
  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => stepLightbox(-1));
  lbNext.addEventListener('click', () => stepLightbox(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        const filter = btn.dataset.filter;
        let shown = 0;
        document.querySelectorAll('.gallery-page-grid .g-item').forEach((item) => {
          const show = filter === 'all' || item.dataset.category === filter;
          item.hidden = !show;
          if (show) shown++;
        });
        const empty = document.querySelector('.gallery-empty');
        if (empty) empty.style.display = shown ? 'none' : 'block';
      });
    });
  }

  /* ==========================================================================
     FORM VALIDATION
     ========================================================================== */
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRe = /^(\+?91)?[6-9]\d{9}$/;
  const cleanPhoneNumber = (value) => value.trim().replace(/[\s\-()]/g, '');

  function setError(fieldEl, message) {
    if (!fieldEl) return;
    const wrap = fieldEl.closest('.field') || fieldEl.closest('.check-field');
    if (!wrap) return;
    wrap.classList.add('invalid');
    let msg = wrap.querySelector('.error-msg');
    if (!msg) {
      msg = document.createElement('span');
      msg.className = 'error-msg';
      wrap.appendChild(msg);
    }
    if (message) msg.textContent = message;
    fieldEl.setAttribute('aria-invalid', 'true');
  }
  function clearError(fieldEl) {
    if (!fieldEl) return;
    const wrap = fieldEl.closest('.field') || fieldEl.closest('.check-field');
    if (!wrap) return;
    wrap.classList.remove('invalid');
    fieldEl.removeAttribute('aria-invalid');
  }
  document.addEventListener('input', (e) => {
    if (e.target.matches('input, select, textarea')) clearError(e.target);
  });
  document.addEventListener('change', (e) => {
    if (e.target.matches('input, select, textarea')) clearError(e.target);
  });

  function formatDateLong(value) {
    if (!value) return '';
    const parts = value.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  /* ---------- Appointment form ---------- */
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    const dateInput = document.getElementById('bk-date');
    const today = new Date();
    const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    if (dateInput) {
      dateInput.min = iso(today);
      const max = new Date(today); max.setDate(max.getDate() + 120);
      dateInput.max = iso(max);
    }
    const successPanel = document.getElementById('bookingSuccess');
    const formCard = document.getElementById('bookingFormCard');

    function validateBooking() {
      let valid = true;
      const name = document.getElementById('bk-name');
      const phone = document.getElementById('bk-phone');
      const email = document.getElementById('bk-email');
      const service = document.getElementById('bk-service');
      const date = document.getElementById('bk-date');
      const time = document.getElementById('bk-time');
      const consent = document.getElementById('bk-consent');

      if (!name.value.trim() || name.value.trim().length < 2) { setError(name, 'Please enter your full name.'); valid = false; }
      const cleanPhone = cleanPhoneNumber(phone.value);
      if (!cleanPhone) { setError(phone, 'Please enter your mobile number.'); valid = false; }
      else if (!phoneRe.test(cleanPhone)) { setError(phone, 'Enter a valid 10-digit Indian mobile number.'); valid = false; }
      if (!email.value.trim()) { setError(email, 'Please enter your email address.'); valid = false; }
      else if (!emailRe.test(email.value.trim())) { setError(email, 'Enter a valid email address, e.g. name@example.com.'); valid = false; }
      if (!service.value) { setError(service, 'Please choose a service.'); valid = false; }
      if (!date.value) { setError(date, 'Please pick a preferred date.'); valid = false; }
      else if (date.value < iso(today)) { setError(date, 'Please choose today or a future date.'); valid = false; }
      if (!time.value) { setError(time, 'Please choose a preferred time.'); valid = false; }
      if (!consent.checked) { setError(consent, 'Please allow us to contact you about this request.'); valid = false; }
      return valid;
    }

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateBooking()) {
        const firstInvalid = bookingForm.querySelector('.invalid input, .invalid select');
        if (firstInvalid) firstInvalid.focus();
        showToast('Please check the highlighted fields.');
        return;
      }
      const name = document.getElementById('bk-name').value.trim();
      const phone = document.getElementById('bk-phone').value.trim();
      const email = document.getElementById('bk-email').value.trim();
      const service = document.getElementById('bk-service');
      const serviceText = service.options[service.selectedIndex].textContent;
      const date = document.getElementById('bk-date').value;
      const time = document.getElementById('bk-time').value;
      const notes = document.getElementById('bk-notes').value.trim();
      const ref = 'MH-' + Math.floor(10000 + Math.random() * 89999);
      const prettyDate = formatDateLong(date);

      const msg = [
        'Hello Meher Salon & Spa, I would like to request an appointment.',
        'Name: ' + name,
        'Mobile: ' + phone,
        'Email: ' + email,
        'Service: ' + serviceText,
        'Preferred date: ' + prettyDate,
        'Preferred time: ' + time,
        notes ? 'Notes: ' + notes : '',
        'Reference: ' + ref
      ].filter(Boolean).join('\n');

      document.getElementById('bsName').textContent = name.split(' ')[0];
      document.getElementById('bsRef').textContent = 'Reference ' + ref;
      document.getElementById('bsSummary').textContent = serviceText + ' · ' + prettyDate + ' · ' + time;
      const waLink = document.getElementById('bsWhatsApp');
      waLink.href = WA_BASE + encodeURIComponent(msg);

      bookingForm.reset();
      bookingForm.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
      if (formCard) formCard.classList.add('hidden-form');
      if (successPanel) {
        successPanel.classList.add('show');
        successPanel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        const heading = successPanel.querySelector('h3');
        if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
      }
      showToast('Appointment request ready to confirm.');
    });

    const again = document.getElementById('bookingAgain');
    if (again) {
      again.addEventListener('click', () => {
        if (successPanel) successPanel.classList.remove('show');
        if (formCard) formCard.classList.remove('hidden-form');
        if (formCard) formCard.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        const name = document.getElementById('bk-name');
        if (name) name.focus({ preventScroll: true });
      });
    }
  }

  /* ---------- General enquiry form ---------- */
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    const success = document.getElementById('enquirySuccess');
    const card = document.getElementById('enquiryFormCard');
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const name = document.getElementById('enq-name');
      const email = document.getElementById('enq-email');
      const phone = document.getElementById('enq-phone');
      const subject = document.getElementById('enq-subject');
      const message = document.getElementById('enq-message');
      const consent = document.getElementById('enq-consent');

      if (!name.value.trim() || name.value.trim().length < 2) { setError(name, 'Please enter your name.'); valid = false; }
      if (!email.value.trim()) { setError(email, 'Please enter your email address.'); valid = false; }
      else if (!emailRe.test(email.value.trim())) { setError(email, 'Enter a valid email address.'); valid = false; }
      if (phone.value.trim() && !phoneRe.test(cleanPhoneNumber(phone.value))) { setError(phone, 'Enter a valid 10-digit Indian mobile number or leave this blank.'); valid = false; }
      if (!subject.value) { setError(subject, 'Please choose a subject.'); valid = false; }
      if (!message.value.trim() || message.value.trim().length < 10) { setError(message, 'Please write a message of at least 10 characters.'); valid = false; }
      if (!consent.checked) { setError(consent, 'Please allow us to reply to your enquiry.'); valid = false; }
      if (!valid) {
        const firstInvalid = enquiryForm.querySelector('.invalid input, .invalid select, .invalid textarea');
        if (firstInvalid) firstInvalid.focus();
        showToast('Please check the highlighted fields.');
        return;
      }
      const subjSelect = document.getElementById('enq-subject');
      const subjText = subjSelect.options[subjSelect.selectedIndex].textContent;
      const msg = [
        'Hello Meher Salon & Spa,',
        'Name: ' + name.value.trim(),
        'Email: ' + email.value.trim(),
        phone.value.trim() ? 'Mobile: ' + phone.value.trim() : '',
        'Subject: ' + subjText,
        'Message: ' + message.value.trim()
      ].filter(Boolean).join('\n');
      const wa = document.getElementById('enqWhatsApp');
      if (wa) wa.href = WA_BASE + encodeURIComponent(msg);
      const enqName = document.getElementById('enqSuccessName');
      if (enqName) enqName.textContent = name.value.trim().split(' ')[0];
      enquiryForm.reset();
      enquiryForm.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
      if (card) card.classList.add('hidden-form');
      if (success) {
        success.classList.add('show');
        success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
      showToast('Thank you — your message is ready to send.');
    });
    const again = document.getElementById('enquiryAgain');
    if (again) {
      again.addEventListener('click', () => {
        if (success) success.classList.remove('show');
        if (card) card.classList.remove('hidden-form');
        if (card) card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      });
    }
  }

  /* ---------- Newsletter form ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    const email = document.getElementById('newsletterEmail');
    const msg = document.getElementById('newsMsg');
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = email.value.trim();
      msg.classList.remove('error', 'valid');
      if (!emailRe.test(value)) {
        msg.textContent = 'Please enter a valid email address.';
        msg.classList.add('show', 'error');
        email.setAttribute('aria-invalid', 'true');
        email.focus();
        return;
      }
      email.removeAttribute('aria-invalid');
      msg.textContent = 'You are on the list. Watch your inbox for a little glow.';
      msg.classList.add('show', 'valid');
      newsletterForm.reset();
      showToast('Welcome to the Meher Circle.');
    });
  }

  /* ---------- Package shortcuts prefill the booking form ---------- */
  document.querySelectorAll('[data-package]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const packageName = trigger.dataset.package;
      const service = document.getElementById('bk-service');
      const notes = document.getElementById('bk-notes');
      const formCard = document.getElementById('bookingFormCard');
      const successPanel = document.getElementById('bookingSuccess');
      if (formCard) formCard.classList.remove('hidden-form');
      if (successPanel) successPanel.classList.remove('show');
      if (service) {
        service.value = packageName === 'Bridal Consultation' ? 'Bridal Makeup & Styling' : 'Bridal Package';
        clearError(service);
      }
      if (notes) {
        notes.value = 'Interested in: ' + packageName;
        clearError(notes);
      }
    });
  });

  /* ---------- Mark external/placeholder links safely ---------- */
  document.querySelectorAll('a[target="_blank"]').forEach((a) => {
    if (!a.hasAttribute('rel')) a.setAttribute('rel', 'noopener');
  });
})();
