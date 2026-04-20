// =============================================
// PROPERTY LISTINGS — MagicBricks Integration
// =============================================
// Add properties here. Each entry renders as a card.
// Clicking a card opens the MagicBricks listing.
const PROPERTIES = [
  {
    id: 1,
    title: "2 BHK Furnished House — Ready to Move",
    location: "Kathghariya, Haldwani",
    type: "house",
    badge: "For Sale",
    badgeClass: "badge-sale",
    beds: 2,
    baths: 2,
    area: 1000,
    areaLabel: "1,000 sq.ft",
    price: 6250000,
    priceLabel: "₹62.5 Lakhs",
    furnished: "Furnished",
    facing: "East",
    floor: "1 of 2",
    parking: "1 Covered",
    ownership: "Freehold",
    age: "Less than 5 years",
    status: "Ready to Move",
    transaction: "Resale",
    image: "https://img.staticmb.com/mbphoto/property/cropped_images/2026/Apr/20/Photo_h600_w900/84318395_1_Entrance_600_900.jpg",
    magicbricksUrl: "https://www.magicbricks.com/propertyDetails/2-BHK-1000-Sq-ft-Residential-House-Kathghariya-in-Haldwani&from=postPropertyConfirmation&id=4d423834333138333935"
  }
];

// =============================================
// SEARCH & FILTER ENGINE
// =============================================
function getFilteredProperties() {
  const searchText = (document.getElementById('search-text')?.value || '').toLowerCase();
  const typeFilter = document.getElementById('filter-type')?.value || 'all';
  const bedsFilter = document.getElementById('filter-beds')?.value || 'all';
  const priceFilter = document.getElementById('filter-price')?.value || 'all';
  const statusFilter = document.getElementById('filter-status')?.value || 'all';

  return PROPERTIES.filter(p => {
    // Text search — matches title, location, furnished, facing
    if (searchText && !(
      p.title.toLowerCase().includes(searchText) ||
      p.location.toLowerCase().includes(searchText) ||
      (p.furnished && p.furnished.toLowerCase().includes(searchText)) ||
      (p.facing && p.facing.toLowerCase().includes(searchText))
    )) return false;

    // Type filter
    if (typeFilter !== 'all' && p.type !== typeFilter) return false;

    // Beds filter
    if (bedsFilter !== 'all' && p.beds !== parseInt(bedsFilter)) return false;

    // Price filter
    if (priceFilter !== 'all') {
      if (priceFilter === '30' && p.price > 3000000) return false;
      if (priceFilter === '30-60' && (p.price < 3000000 || p.price > 6000000)) return false;
      if (priceFilter === '60-100' && (p.price < 6000000 || p.price > 10000000)) return false;
      if (priceFilter === '100' && p.price < 10000000) return false;
    }

    // Status filter
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;

    return true;
  });
}

// Render property cards into the grid
function renderProperties() {
  const grid = document.getElementById('properties-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const filtered = getFilteredProperties();
  const countEl = document.getElementById('results-count');
  if (countEl) countEl.textContent = filtered.length + ' propert' + (filtered.length === 1 ? 'y' : 'ies') + ' found';

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="no-results"><p>No properties match your filters. Try adjusting your search.</p></div>';
    return;
  }

  filtered.forEach(prop => {
    const features = [];
    if (prop.beds) features.push('<span>\u{1F6CF} ' + prop.beds + ' Beds</span>');
    if (prop.baths) features.push('<span>\u{1F6BF} ' + prop.baths + ' Baths</span>');
    features.push('<span>\u{1F4D0} ' + prop.areaLabel + '</span>');
    if (prop.furnished) features.push('<span>\u{1F3E0} ' + prop.furnished + '</span>');

    const card = document.createElement('div');
    card.className = 'property-card fade-in visible';
    card.dataset.type = prop.type;
    card.innerHTML =
      '<a href="' + prop.magicbricksUrl + '" target="_blank" rel="noopener noreferrer" class="card-link">' +
        '<div class="card-image">' +
          '<img src="' + prop.image + '" alt="' + prop.title + '">' +
          '<span class="badge ' + prop.badgeClass + '">' + prop.badge + '</span>' +
          '<span class="mb-source">MagicBricks</span>' +
        '</div>' +
        '<div class="card-body">' +
          '<div class="card-location">\u{1F4CD} ' + prop.location + '</div>' +
          '<h3 class="card-title">' + prop.title + '</h3>' +
          '<div class="card-features">' + features.join('') + '</div>' +
          '<div class="card-meta">' +
            (prop.facing ? '<span>Facing: ' + prop.facing + '</span>' : '') +
            (prop.floor ? '<span>Floor: ' + prop.floor + '</span>' : '') +
            (prop.status ? '<span>' + prop.status + '</span>' : '') +
          '</div>' +
          '<div class="card-footer">' +
            '<div class="card-price">' + prop.priceLabel + '</div>' +
            '<span class="btn btn-sm">View on MagicBricks \u2197</span>' +
          '</div>' +
        '</div>' +
      '</a>';

    grid.appendChild(card);
  });
}

// Attach search & filter listeners
function initSearchFilters() {
  var ids = ['search-text', 'filter-type', 'filter-beds', 'filter-price', 'filter-status'];
  ids.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', renderProperties);
  });

  var resetBtn = document.getElementById('reset-filters');
  if (resetBtn) {
    resetBtn.addEventListener('click', function() {
      ids.forEach(function(id) {
        var el = document.getElementById(id);
        if (el) el.value = el.tagName === 'INPUT' ? '' : 'all';
      });
      renderProperties();
    });
  }
}

// Initial render
renderProperties();
initSearchFilters();

// Rotating text effect
(function() {
  const words = document.querySelectorAll('.rotating-word');
  if (!words.length) return;
  let current = 0;
  setInterval(() => {
    const prev = current;
    current = (current + 1) % words.length;
    words[prev].classList.add('fade-out');
    words[prev].classList.remove('active');
    words[current].classList.add('active');
    setTimeout(() => {
      words[prev].classList.remove('fade-out');
    }, 600);
  }, 2500);
})();

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Filter tabs — now uses renderProperties
// (tabs removed, replaced by search/filter bar)

// Contact form
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const message = form.querySelector('textarea[name="message"]').value.trim();
    if (!name || !email || !message) { alert('Please fill in all fields.'); return; }
    alert('Thank you, ' + name + '! We will get back to you soon.');
    form.reset();
  });
}

// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', function() {
    navLinks.classList.toggle('open');
    mobileToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
  });
  // Close menu when a link is tapped
  navLinks.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      navLinks.classList.remove('open');
      mobileToggle.textContent = '☰';
    });
  });
}

// Scroll animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.property-card, .feature-card, .testimonial-card').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});
