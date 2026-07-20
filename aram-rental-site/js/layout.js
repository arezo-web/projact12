// Inject shared navbar and footer into each page
function renderLayout(active) {
  const navbar = `
  <nav class="navbar">
    <div class="container nav-inner">
      <a href="index.html" class="brand">
        <span class="brand-mark">A</span>
        <span>Aram</span>
      </a>
      <ul class="nav-links" id="navLinks">
        <li><a href="index.html" class="${active === 'home' ? 'active' : ''}" data-i18n="nav.home">Home</a></li>
        <li><a href="listing.html" class="${active === 'listing' ? 'active' : ''}" data-i18n="nav.listing">Listing</a></li>
        <li><a href="about.html" class="${active === 'about' ? 'active' : ''}" data-i18n="nav.about">About</a></li>
        <li><a href="contact.html" class="${active === 'contact' ? 'active' : ''}" data-i18n="nav.contact">Contact</a></li>
      </ul>
      <div class="nav-actions">
        <button class="lang-toggle" id="langToggle" onclick="toggleLang()">FA</button>
        <a href="listing.html" class="btn-nav-cta" data-i18n="nav.book">Book Now</a>
        <button class="mobile-toggle" onclick="document.getElementById('navLinks').classList.toggle('open')">☰</button>
      </div>
    </div>
  </nav>`;

  const footer = `
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-left">
        <div class="brand">
          <span class="brand-mark">A</span>
          <span>Aram</span>
        </div>
        <span class="copy" data-i18n="footer.copy">© 2026 by Aram Car Rental</span>
      </div>
      <ul class="footer-links">
        <li><a href="index.html" data-i18n="footer.links.0">Service</a></li>
        <li><a href="listing.html" data-i18n="footer.links.1">Portfolio</a></li>
        <li><a href="about.html" data-i18n="footer.links.2">About</a></li>
        <li><a href="contact.html" data-i18n="footer.links.3">Contact</a></li>
      </ul>
    </div>
  </footer>`;

  const navSlot = document.getElementById("navbar-slot");
  const footerSlot = document.getElementById("footer-slot");
  if (navSlot) navSlot.innerHTML = navbar;
  if (footerSlot) footerSlot.innerHTML = footer;
}
