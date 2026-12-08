const WISHLIST_KEY = "stay_wishlist_v1";
const BOOKINGS_KEY = "stay_bookings_v1";

function formatMoney(amount) {
  return `${STORE_CONFIG.currencySymbol}${Number(amount).toLocaleString()}`;
}

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
  } catch {
    return [];
  }
}

function saveWishlist(ids) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
  updateBadges();
}

function toggleWishlist(id) {
  const list = getWishlist();
  const exists = list.includes(id);
  const updated = exists ? list.filter((item) => item !== id) : [...list, id];
  saveWishlist(updated);
  showToast(exists ? "Removed from saved stays" : "Saved to your wishlist");
  return !exists;
}

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveBooking(booking) {
  const current = getBookings();
  current.unshift(booking);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(current));
  updateBadges();
}

function updateBadges() {
  const wishCount = getWishlist().length;
  const tripCount = getBookings().length;
  document.querySelectorAll("[data-wishlist-count]").forEach((el) => {
    el.textContent = wishCount;
  });
  document.querySelectorAll("[data-trips-count]").forEach((el) => {
    el.textContent = tripCount;
  });
}

function showToast(message) {
  let toast = document.getElementById("globalToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "globalToast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function createListingCardHTML(item) {
  const saved = getWishlist().includes(item.id);
  return `
    <article class="listing-card">
      <div class="card-media">
        <a href="listing.html?id=${encodeURIComponent(item.id)}">
          <img src="${item.images[0]}" alt="${item.title}" loading="lazy">
        </a>
        ${item.superhost ? `<span class="superhost-badge">Superhost</span>` : ""}
        <button type="button" class="wish-btn ${saved ? "saved" : ""}" data-wish-id="${item.id}" aria-label="Save listing">
          ${saved ? "♥" : "♡"}
        </button>
      </div>
      <a href="listing.html?id=${encodeURIComponent(item.id)}">
        <div class="card-top-row">
          <span class="card-location">${item.location}</span>
          <span class="card-rating">★ ${item.rating} (${item.reviewsCount})</span>
        </div>
        <div class="card-title">${item.title} · ${item.guests} guests</div>
        <div class="card-price"><strong>${formatMoney(item.pricePerNight)}</strong> / night</div>
      </a>
    </article>
  `;
}

/* Home Page Controller */
function initHomePage() {
  const grid = document.getElementById("listingsGrid");
  if (!grid) return;

  let activeCategory = "all";
  const searchInput = document.getElementById("searchLocation");
  const guestSelect = document.getElementById("searchGuests");
  const searchBtn = document.getElementById("searchBtn");
  const resultsCount = document.getElementById("resultsCount");

  function render() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const minGuests = Number(guestSelect?.value || 1);

    const filtered = LISTINGS.filter((item) => {
      const matchCat = activeCategory === "all" || item.category === activeCategory;
      const matchQuery =
        !query ||
        item.location.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query);
      const matchGuests = item.guests >= minGuests;
      return matchCat && matchQuery && matchGuests;
    });

    if (resultsCount) {
      resultsCount.textContent = `${filtered.length} stay${filtered.length === 1 ? "" : "s"} available`;
    }

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">
        <h3>No stays match your filter</h3>
        <p style="margin-top:6px;">Try clearing your location search or reducing guest count.</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered.map(createListingCardHTML).join("");
    observeListingCards();
  }

  document.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      render();
    });
  });

  searchBtn?.addEventListener("click", render);
  searchInput?.addEventListener("input", render);
  guestSelect?.addEventListener("change", render);

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-wish-id]");
    if (!btn) return;
    const isSaved = toggleWishlist(btn.dataset.wishId);
    btn.classList.toggle("saved", isSaved);
    btn.textContent = isSaved ? "♥" : "♡";
  });

  render();
}

/* Single Listing Page Controller */
function initListingPage() {
  const container = document.getElementById("listingDetailContainer");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const item = LISTINGS.find((l) => l.id === id) || LISTINGS[0];

  document.title = `${item.title} — ${STORE_CONFIG.brandName}`;
  const isSaved = getWishlist().includes(item.id);

  container.innerHTML = `
    <div class="detail-header">
      <div>
        <h1>${item.title}</h1>
        <div class="detail-meta">★ ${item.rating} (${item.reviewsCount} reviews) · ${item.location}</div>
      </div>
      <button type="button" class="btn-outline" id="detailWishBtn">
        ${isSaved ? "♥ Saved" : "♡ Save"}
      </button>
    </div>

    <div class="gallery-grid">
      <img src="${item.images[0]}" alt="${item.title}">
      <div class="gallery-side">
        <img src="${item.images[1] || item.images[0]}" alt="${item.title}">
        <img src="${item.images[2] || item.images[0]}" alt="${item.title}">
      </div>
    </div>

    <div class="detail-columns">
      <div>
        <div class="section-block">
          <h2>Hosted by ${item.hostName} ${item.superhost ? "· Superhost" : ""}</h2>
          <p class="detail-meta">${item.guests} guests · ${item.bedrooms} bedroom · ${item.beds} bed · ${item.baths} bath</p>
        </div>

        <div class="section-block">
          <h3 style="margin-bottom:8px;">About this stay</h3>
          <p style="color:var(--muted);">${item.description}</p>
        </div>

        <div class="section-block" style="border-bottom:none;">
          <h3>What this place offers</h3>
          <ul class="amenities-list">
            ${item.amenities.map((a) => `<li>✓ ${a}</li>`).join("")}
          </ul>
        </div>
      </div>

      <aside class="booking-card">
        <div class="booking-price-head">
          <div><strong style="font-size:1.35rem;">${formatMoney(item.pricePerNight)}</strong> <span style="color:var(--muted);">/ night</span></div>
          <span style="font-size:0.88rem;font-weight:600;">★ ${item.rating}</span>
        </div>

        <form id="bookingForm">
          <div class="booking-inputs">
            <div class="date-pair">
              <div class="input-cell">
                <label for="checkIn">Check-in</label>
                <input type="date" id="checkIn" required>
              </div>
              <div class="input-cell">
                <label for="checkOut">Check-out</label>
                <input type="date" id="checkOut" required>
              </div>
            </div>
            <div class="input-cell">
              <label for="guestCount">Guests</label>
              <select id="guestCount">
                ${Array.from({ length: item.guests }, (_, i) => `<option value="${i + 1}">${i + 1} guest${i === 0 ? "" : "s"}</option>`).join("")}
              </select>
            </div>
          </div>

          <button type="submit" class="btn-primary" style="width:100%;">Reserve Stay</button>
        </form>

        <div class="price-breakdown" id="priceBreakdown"></div>
      </aside>
    </div>
  `;

  const relatedStays = LISTINGS
    .filter((l) => l.id !== item.id)
    .sort((a, b) => {
      const aSameCat = a.category === item.category ? 1 : 0;
      const bSameCat = b.category === item.category ? 1 : 0;
      if (aSameCat !== bSameCat) return bSameCat - aSameCat;
      const aPriceDiff = Math.abs(a.pricePerNight - item.pricePerNight);
      const bPriceDiff = Math.abs(b.pricePerNight - item.pricePerNight);
      return aPriceDiff - bPriceDiff;
    })
    .slice(0, 3);

  const relatedSection = document.createElement("section");
  relatedSection.className = "related-stays-section";
  relatedSection.innerHTML = `
    <div class="related-stays-head">
      <div>
        <h2>More stays you might like</h2>
        <p class="detail-meta">Similar spaces and nearby picks</p>
      </div>
      <a href="index.html" class="btn-outline">View all stays</a>
    </div>
    <div class="listings-grid related-grid">
      ${relatedStays.map(createListingCardHTML).join("")}
    </div>
  `;

  container.appendChild(relatedSection);
  observeListingCards();

  relatedSection.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-wish-id]");
    if (!btn) return;
    e.preventDefault();
    const isSaved = toggleWishlist(btn.dataset.wishId);
    btn.classList.toggle("saved", isSaved);
    btn.textContent = isSaved ? "♥" : "♡";
  });

  document.getElementById("detailWishBtn").addEventListener("click", (e) => {
    const savedNow = toggleWishlist(item.id);
    e.currentTarget.textContent = savedNow ? "♥ Saved" : "♡ Save";
  });

  const checkInEl = document.getElementById("checkIn");
  const checkOutEl = document.getElementById("checkOut");
  const breakdownEl = document.getElementById("priceBreakdown");

  const today = new Date();
  const inDate = new Date(today);
  inDate.setDate(today.getDate() + 3);
  const outDate = new Date(today);
  outDate.setDate(today.getDate() + 6);

  checkInEl.value = inDate.toISOString().split("T")[0];
  checkOutEl.value = outDate.toISOString().split("T")[0];

  function calcPrice() {
    const start = new Date(checkInEl.value);
    const end = new Date(checkOutEl.value);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    const nights = diff > 0 ? diff : 1;

    const staySubtotal = nights * item.pricePerNight;
    const serviceFee = Math.round(staySubtotal * STORE_CONFIG.serviceFeeRate);
    const total = staySubtotal + item.cleaningFee + serviceFee;

    breakdownEl.innerHTML = `
      <div class="price-row"><span>${formatMoney(item.pricePerNight)} × ${nights} night${nights > 1 ? "s" : ""}</span><span>${formatMoney(staySubtotal)}</span></div>
      <div class="price-row"><span>Cleaning fee</span><span>${formatMoney(item.cleaningFee)}</span></div>
      <div class="price-row"><span>Service fee</span><span>${formatMoney(serviceFee)}</span></div>
      <div class="price-row total"><span>Total</span><span>${formatMoney(total)}</span></div>
    `;

    return { nights, total };
  }

  checkInEl.addEventListener("change", calcPrice);
  checkOutEl.addEventListener("change", calcPrice);
  const initialCalc = calcPrice();
  let latestCalc = initialCalc;

  checkInEl.addEventListener("change", () => { latestCalc = calcPrice(); });
  checkOutEl.addEventListener("change", () => { latestCalc = calcPrice(); });

  document.getElementById("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    latestCalc = calcPrice();
    saveBooking({
      bookingRef: "STY-" + Math.floor(100000 + Math.random() * 900000),
      listingId: item.id,
      title: item.title,
      location: item.location,
      image: item.images[0],
      checkIn: checkInEl.value,
      checkOut: checkOutEl.value,
      guests: document.getElementById("guestCount").value,
      nights: latestCalc.nights,
      total: latestCalc.total
    });
    showToast("Reservation confirmed! Redirecting to Trips...");
    setTimeout(() => {
      window.location.href = "trips.html";
    }, 900);
  });
}

/* Host Page Estimator */
function initHostPage() {
  const slider = document.getElementById("nightsSlider");
  if (!slider) return;

  const nightsOut = document.getElementById("nightsValue");
  const earningsOut = document.getElementById("earningsValue");
  const rateSelect = document.getElementById("propertyTier");

  function updateEstimate() {
    const nights = Number(slider.value);
    const rate = Number(rateSelect.value);
    nightsOut.textContent = `${nights} night${nights === 1 ? "" : "s"}`;
    earningsOut.textContent = formatMoney(nights * rate);
  }

  slider.addEventListener("input", updateEstimate);
  rateSelect.addEventListener("change", updateEstimate);
  updateEstimate();

  document.getElementById("hostLeadForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Host application received! Our team will reach out.");
    e.target.reset();
  });
}

/* Trips & Wishlist Page */
function initTripsPage() {
  const tripsList = document.getElementById("bookingsList");
  const wishGrid = document.getElementById("savedWishlistGrid");
  if (!tripsList || !wishGrid) return;

  const bookings = getBookings();
  if (!bookings.length) {
    tripsList.innerHTML = `<div class="empty-state">
      <h3>No upcoming trips booked yet</h3>
      <p style="margin:6px 0 14px;">Explore verified short-lets and reserve your next getaway.</p>
      <a href="index.html" class="btn-primary" style="display:inline-block;">Explore Stays</a>
    </div>`;
  } else {
    tripsList.innerHTML = bookings
      .map(
        (b) => `
      <div class="panel-box" style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:14px;">
        <div>
          <span style="font-size:0.75rem;font-weight:700;color:var(--accent);">CONFIRMED · ${b.bookingRef}</span>
          <h3 style="margin:4px 0;">${b.title}</h3>
          <p style="color:var(--muted);font-size:0.9rem;">${b.location} · ${b.checkIn} to ${b.checkOut} (${b.nights} nights, ${b.guests} guests)</p>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:800;font-size:1.1rem;">${formatMoney(b.total)}</div>
          <a href="listing.html?id=${encodeURIComponent(b.listingId)}" style="font-size:0.85rem;text-decoration:underline;">View property</a>
        </div>
      </div>
    `
      )
      .join("");
  }

  const savedIds = getWishlist();
  const savedItems = LISTINGS.filter((item) => savedIds.includes(item.id));
  if (!savedItems.length) {
    wishGrid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
      <p>Tap the heart icon on any property to save it to your wishlist.</p>
    </div>`;
  } else {
    wishGrid.innerHTML = savedItems.map(createListingCardHTML).join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateBadges();
  initHomePage();
  initListingPage();
  initHostPage();
  initTripsPage();
});