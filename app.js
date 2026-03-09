const STORAGE_KEY = "smartTravelManagerDataV1";

const COUNTRY_DATA = {
  Australia: {
    capital: "Canberra",
    currency: "Australian Dollar (AUD)",
    language: "English",
    lat: -35.2809,
    lng: 149.13,
    famous: [
      { name: "Sydney Opera House", image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=800&q=80" },
      { name: "Great Barrier Reef", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" },
      { name: "Uluru", image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  Brazil: {
    capital: "Brasilia",
    currency: "Brazilian Real (BRL)",
    language: "Portuguese",
    lat: -15.7939,
    lng: -47.8828,
    famous: [
      { name: "Christ the Redeemer", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=800&q=80" },
      { name: "Iguazu Falls", image: "https://images.unsplash.com/photo-1580508174046-170816f65662?auto=format&fit=crop&w=800&q=80" },
      { name: "Sugarloaf Mountain", image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  France: {
    capital: "Paris",
    currency: "Euro (EUR)",
    language: "French",
    lat: 48.8566,
    lng: 2.3522,
    famous: [
      { name: "Eiffel Tower", image: "https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=800&q=80" },
      { name: "Louvre Museum", image: "https://images.unsplash.com/photo-1499856871958-5b9357976b82?auto=format&fit=crop&w=800&q=80" },
      { name: "Mont Saint-Michel", image: "https://images.unsplash.com/photo-1478391679764-b2d8b3cd1e94?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  India: {
    capital: "New Delhi",
    currency: "Indian Rupee (INR)",
    language: "Hindi, English",
    lat: 28.6139,
    lng: 77.209,
    famous: [
      { name: "Taj Mahal", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80" },
      { name: "Jaipur", image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=800&q=80" },
      { name: "Kerala Backwaters", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  Japan: {
    capital: "Tokyo",
    currency: "Japanese Yen (JPY)",
    language: "Japanese",
    lat: 35.6762,
    lng: 139.6503,
    famous: [
      { name: "Mount Fuji", image: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=800&q=80" },
      { name: "Fushimi Inari Shrine", image: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=800&q=80" },
      { name: "Tokyo Tower", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "United Arab Emirates": {
    capital: "Abu Dhabi",
    currency: "UAE Dirham (AED)",
    language: "Arabic",
    lat: 24.4539,
    lng: 54.3773,
    famous: [
      { name: "Burj Khalifa", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80" },
      { name: "Sheikh Zayed Mosque", image: "https://images.unsplash.com/photo-1546412414-8035e1776c9a?auto=format&fit=crop&w=800&q=80" },
      { name: "Palm Jumeirah", image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "United Kingdom": {
    capital: "London",
    currency: "Pound Sterling (GBP)",
    language: "English",
    lat: 51.5072,
    lng: -0.1276,
    famous: [
      { name: "Big Ben", image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=800&q=80" },
      { name: "Tower Bridge", image: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=800&q=80" },
      { name: "Stonehenge", image: "https://images.unsplash.com/photo-1583241800391-6f9f293b1c55?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "United States": {
    capital: "Washington, D.C.",
    currency: "US Dollar (USD)",
    language: "English",
    lat: 38.9072,
    lng: -77.0369,
    famous: [
      { name: "Statue of Liberty", image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=800&q=80" },
      { name: "Grand Canyon", image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=800&q=80" },
      { name: "Golden Gate Bridge", image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=800&q=80" }
    ]
  }
};

const GALLERY_DATA = [
  { id: "g1", country: "France", title: "Paris Sunrise", image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=1200&q=80" },
  { id: "g2", country: "Japan", title: "Tokyo Nights", image: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1200&q=80" },
  { id: "g3", country: "United States", title: "Grand Canyon Edge", image: "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?auto=format&fit=crop&w=1200&q=80" },
  { id: "g4", country: "India", title: "Golden Taj View", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80" },
  { id: "g5", country: "Australia", title: "Sydney Harbour", image: "https://images.unsplash.com/photo-1524293581917-878a6d017c71?auto=format&fit=crop&w=1200&q=80" },
  { id: "g6", country: "Brazil", title: "Rio Skyline", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=1200&q=80" },
  { id: "g7", country: "United Arab Emirates", title: "Dubai Dunes", image: "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1200&q=80" },
  { id: "g8", country: "United Kingdom", title: "London Twilight", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80" }
];

function createDefaultData() {
  return {
    trips: [],
    transport: [],
    travelers: [],
    places: [],
    expenses: [],
    galleryFavorites: [],
    theme: "light"
  };
}

let state = loadState();
let map;
let marker;
let expensePieChart;
let transportPieChart;

const els = {
  sections: document.querySelectorAll(".section"),
  navLinks: document.querySelectorAll(".nav-link"),
  sectionTitle: document.getElementById("sectionTitle"),
  menuBtn: document.getElementById("menuBtn"),
  sidebar: document.getElementById("sidebar"),
  themeToggle: document.getElementById("themeToggle"),
  themeLabel: document.getElementById("themeLabel"),

  totalTrips: document.getElementById("totalTrips"),
  upcomingTrips: document.getElementById("upcomingTrips"),
  totalTravelers: document.getElementById("totalTravelers"),
  budgetSummary: document.getElementById("budgetSummary"),
  recentTrips: document.getElementById("recentTrips"),
  topDestination: document.getElementById("topDestination"),
  avgSpendPerTraveler: document.getElementById("avgSpendPerTraveler"),
  visitedRatio: document.getElementById("visitedRatio"),

  countrySelect: document.getElementById("countrySelect"),
  countryCapital: document.getElementById("countryCapital"),
  countryCurrency: document.getElementById("countryCurrency"),
  countryLanguage: document.getElementById("countryLanguage"),
  famousPlaces: document.getElementById("famousPlaces"),

  tripForm: document.getElementById("tripForm"),
  tripName: document.getElementById("tripName"),
  tripCountry: document.getElementById("tripCountry"),
  startDate: document.getElementById("startDate"),
  endDate: document.getElementById("endDate"),
  tripBudget: document.getElementById("tripBudget"),
  tripNotes: document.getElementById("tripNotes"),
  tripSearch: document.getElementById("tripSearch"),
  tripTableBody: document.getElementById("tripTableBody"),

  transportForm: document.getElementById("transportForm"),
  transportTrip: document.getElementById("transportTrip"),
  transportType: document.getElementById("transportType"),
  transportName: document.getElementById("transportName"),
  transportNumber: document.getElementById("transportNumber"),
  transportTime: document.getElementById("transportTime"),
  transportSeat: document.getElementById("transportSeat"),
  transportFrom: document.getElementById("transportFrom"),
  transportTo: document.getElementById("transportTo"),
  transportDetailOneLabel: document.getElementById("transportDetailOneLabel"),
  transportDetailTwoLabel: document.getElementById("transportDetailTwoLabel"),
  transportDetailOne: document.getElementById("transportDetailOne"),
  transportDetailTwo: document.getElementById("transportDetailTwo"),
  transportStatus: document.getElementById("transportStatus"),
  ticketPrice: document.getElementById("ticketPrice"),
  transportTableBody: document.getElementById("transportTableBody"),

  travelerForm: document.getElementById("travelerForm"),
  travelerTrip: document.getElementById("travelerTrip"),
  travelerName: document.getElementById("travelerName"),
  travelerAge: document.getElementById("travelerAge"),
  passport: document.getElementById("passport"),
  contact: document.getElementById("contact"),
  email: document.getElementById("email"),
  emergency: document.getElementById("emergency"),
  travelerTableBody: document.getElementById("travelerTableBody"),

  placeForm: document.getElementById("placeForm"),
  placeTrip: document.getElementById("placeTrip"),
  placeName: document.getElementById("placeName"),
  placeImage: document.getElementById("placeImage"),
  placeRating: document.getElementById("placeRating"),
  placeVisited: document.getElementById("placeVisited"),
  myPlaces: document.getElementById("myPlaces"),

  expenseForm: document.getElementById("expenseForm"),
  expenseTrip: document.getElementById("expenseTrip"),
  expenseType: document.getElementById("expenseType"),
  expenseAmount: document.getElementById("expenseAmount"),
  expenseNote: document.getElementById("expenseNote"),
  expenseTableBody: document.getElementById("expenseTableBody"),

  sumTotalBudget: document.getElementById("sumTotalBudget"),
  sumTransportCost: document.getElementById("sumTransportCost"),
  sumFoodCost: document.getElementById("sumFoodCost"),
  sumHotelCost: document.getElementById("sumHotelCost"),
  sumMiscCost: document.getElementById("sumMiscCost"),
  sumTotalExpenses: document.getElementById("sumTotalExpenses"),
  sumRemainingBudget: document.getElementById("sumRemainingBudget"),
  travelGallery: document.getElementById("travelGallery"),
  galleryFilter: document.getElementById("galleryFilter"),
  expensePieChart: document.getElementById("expensePieChart"),
  transportPieChart: document.getElementById("transportPieChart"),
  passengerCards: document.getElementById("passengerCards"),
  passengerCountBadge: document.getElementById("passengerCountBadge"),

  downloadPdfBtn: document.getElementById("downloadPdfBtn")
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultData();
    const parsed = JSON.parse(raw);
    const defaults = createDefaultData();
    return {
      ...defaults,
      ...parsed,
      trips: parsed.trips || [],
      transport: parsed.transport || [],
      travelers: parsed.travelers || [],
      places: parsed.places || [],
      expenses: parsed.expenses || [],
      galleryFavorites: parsed.galleryFavorites || []
    };
  } catch {
    return createDefaultData();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function money(value) {
  return `$${Number(value || 0).toFixed(2)}`;
}

function generateId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeRating(value) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 1;
  return Math.max(1, Math.min(5, Math.round(parsed)));
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function initCountryOptions() {
  const countries = Object.keys(COUNTRY_DATA).sort();
  els.countrySelect.innerHTML = countries.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  els.tripCountry.innerHTML = countries.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
}

function initGalleryFilter() {
  const countries = ["All", ...Object.keys(COUNTRY_DATA).sort()];
  els.galleryFilter.innerHTML = countries
    .map((country) => `<option value="${escapeHtml(country)}">${escapeHtml(country === "All" ? "All Countries" : country)}</option>`)
    .join("");
}

function updateTransportFieldLabels(type) {
  if (type === "Flight") {
    els.transportDetailOneLabel.textContent = "Terminal";
    els.transportDetailTwoLabel.textContent = "Gate";
    els.transportDetailOne.placeholder = "T3";
    els.transportDetailTwo.placeholder = "A12";
    els.transportSeat.placeholder = "12A (Seat)";
    return;
  }
  if (type === "Train") {
    els.transportDetailOneLabel.textContent = "Platform";
    els.transportDetailTwoLabel.textContent = "Train Class";
    els.transportDetailOne.placeholder = "Platform 5";
    els.transportDetailTwo.placeholder = "First AC / Sleeper";
    els.transportSeat.placeholder = "Coach B2 / Seat 23";
    return;
  }

  els.transportDetailOneLabel.textContent = "Bus Type";
  els.transportDetailTwoLabel.textContent = "Boarding Point";
  els.transportDetailOne.placeholder = "AC Sleeper / Volvo";
  els.transportDetailTwo.placeholder = "Main Terminal";
  els.transportSeat.placeholder = "12A";
}

function initMap() {
  if (!window.L) {
    const mapEl = document.getElementById("countryMap");
    mapEl.classList.add("empty-state");
    mapEl.textContent = "Map unavailable. Check internet connection and reload.";
    return;
  }
  map = L.map("countryMap", { zoomControl: true }).setView([20, 0], 2);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);
}

function renderCountry(countryName) {
  const info = COUNTRY_DATA[countryName];
  if (!info) return;

  els.countryCapital.textContent = info.capital;
  els.countryCurrency.textContent = info.currency;
  els.countryLanguage.textContent = info.language;

  if (map) {
    map.setView([info.lat, info.lng], 5);
    if (marker) marker.remove();
    marker = L.marker([info.lat, info.lng]).addTo(map).bindPopup(`${countryName} - ${info.capital}`).openPopup();
  }

  els.famousPlaces.innerHTML = info.famous
    .map(
      (place) => `
        <article class="place-card">
          <img src="${escapeHtml(place.image)}" alt="${escapeHtml(place.name)}" loading="lazy" />
          <div class="place-body">
            <strong>${escapeHtml(place.name)}</strong>
            <span>${escapeHtml(countryName)}</span>
          </div>
        </article>
      `
    )
    .join("");
}

function fillTripSelects() {
  const tripOptions = state.trips
    .map((trip) => `<option value="${trip.id}">${escapeHtml(trip.name)} (${escapeHtml(trip.country)})</option>`)
    .join("");

  const fallback = '<option value="">No trips available</option>';
  [els.transportTrip, els.travelerTrip, els.placeTrip, els.expenseTrip].forEach((select) => {
    select.innerHTML = tripOptions || fallback;
    select.disabled = !tripOptions;
  });
}

function getTripName(tripId) {
  const trip = state.trips.find((t) => t.id === tripId);
  return trip ? trip.name : "Unknown Trip";
}

function renderDashboard() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = state.trips.filter((trip) => trip.startDate >= today).length;

  const totalBudget = state.trips.reduce((sum, t) => sum + Number(t.budget || 0), 0);
  const totalExpenses = state.transport.reduce((sum, t) => sum + Number(t.price || 0), 0)
    + state.expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

  els.totalTrips.textContent = state.trips.length;
  els.upcomingTrips.textContent = upcoming;
  els.totalTravelers.textContent = state.travelers.length;
  els.budgetSummary.textContent = money(totalBudget);

  const byCountry = state.trips.reduce((acc, trip) => {
    acc[trip.country] = (acc[trip.country] || 0) + 1;
    return acc;
  }, {});
  const top = Object.entries(byCountry).sort((a, b) => b[1] - a[1])[0];
  const visitedCount = state.places.filter((place) => place.visited).length;
  const visitedPercent = state.places.length ? Math.round((visitedCount / state.places.length) * 100) : 0;
  const avgSpend = state.travelers.length ? totalExpenses / state.travelers.length : 0;

  els.topDestination.textContent = top ? `${top[0]} (${top[1]} trips)` : "-";
  els.avgSpendPerTraveler.textContent = money(avgSpend);
  els.visitedRatio.textContent = `${visitedPercent}%`;

  if (!state.trips.length) {
    els.recentTrips.className = "simple-list empty-state";
    els.recentTrips.textContent = "No trips added yet.";
    return;
  }

  const sorted = [...state.trips].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
  els.recentTrips.className = "simple-list";
  els.recentTrips.innerHTML = sorted
    .map(
      (trip) => `
      <div class="simple-item">
        <strong>${escapeHtml(trip.name)}</strong> - ${escapeHtml(trip.country)}
        <div>${trip.startDate} to ${trip.endDate} | ${money(trip.budget)}</div>
      </div>
    `
    )
    .join("");
}

function renderTrips() {
  const query = els.tripSearch.value.trim().toLowerCase();
  const filtered = state.trips.filter(
    (trip) =>
      !query ||
      trip.name.toLowerCase().includes(query) ||
      trip.country.toLowerCase().includes(query)
  );

  els.tripTableBody.innerHTML = filtered
    .map(
      (trip) => `
      <tr>
        <td>${escapeHtml(trip.name)}</td>
        <td>${escapeHtml(trip.country)}</td>
        <td>${trip.startDate} - ${trip.endDate}</td>
        <td>${money(trip.budget)}</td>
        <td>${escapeHtml(trip.notes || "-")}</td>
      </tr>
    `
    )
    .join("");

  if (!filtered.length) {
    els.tripTableBody.innerHTML = `<tr><td colspan="5" class="empty-state">No trips found.</td></tr>`;
  }
}

function renderTransport() {
  els.transportTableBody.innerHTML = state.transport
    .map(
      (item) => `
      <tr>
        <td>${escapeHtml(getTripName(item.tripId))}</td>
        <td>${escapeHtml(item.type)}</td>
        <td>${escapeHtml(item.name)}</td>
        <td>${escapeHtml(item.number)}</td>
        <td>${escapeHtml(`${item.from || "-"} -> ${item.to || "-"}`)}</td>
        <td>${escapeHtml((item.time || "-").replace("T", " "))}</td>
        <td>${escapeHtml(item.seat || "-")}</td>
        <td>
          <span class="transport-detail-pill">${escapeHtml(item.detailOne || "-")}</span>
          <span class="transport-detail-pill">${escapeHtml(item.detailTwo || "-")}</span>
        </td>
        <td>${escapeHtml(item.status || "Booked")}</td>
        <td>${money(item.price)}</td>
      </tr>
    `
    )
    .join("");

  if (!state.transport.length) {
    els.transportTableBody.innerHTML = `<tr><td colspan="10" class="empty-state">No transport records.</td></tr>`;
  }
}

function renderTravelers() {
  els.travelerTableBody.innerHTML = state.travelers
    .map(
      (item) => `
      <tr>
        <td>${escapeHtml(getTripName(item.tripId))}</td>
        <td>${escapeHtml(item.name)}</td>
        <td>${item.age}</td>
        <td>${escapeHtml(item.passport)}</td>
        <td>${escapeHtml(item.contact)}</td>
        <td>${escapeHtml(item.email)}</td>
        <td>${escapeHtml(item.emergency)}</td>
      </tr>
    `
    )
    .join("");

  if (!state.travelers.length) {
    els.travelerTableBody.innerHTML = `<tr><td colspan="7" class="empty-state">No travelers added.</td></tr>`;
  }
}

function renderPlaces() {
  if (!state.places.length) {
    els.myPlaces.className = "places-grid empty-state";
    els.myPlaces.textContent = "No tourist places added yet.";
    return;
  }

  els.myPlaces.className = "places-grid";
  els.myPlaces.innerHTML = state.places
    .map(
      (place, index) => `
      <article class="place-card">
        <img src="${escapeHtml(place.image)}" alt="${escapeHtml(place.name)}" onerror="this.src='https://placehold.co/600x400?text=Image+Not+Found'" />
        <div class="place-body">
          <strong>${escapeHtml(place.name)}</strong>
          <span>Trip: ${escapeHtml(getTripName(place.tripId))}</span>
          <span>Visited: ${place.visited ? "Yes" : "No"}</span>
          <span>Rating: ${normalizeRating(place.rating)}/5</span>
          <button class="btn" data-toggle-place="${index}">${place.visited ? "Mark Unvisited" : "Mark Visited"}</button>
        </div>
      </article>
    `
    )
    .join("");
}

function renderGallery() {
  const selectedCountry = els.galleryFilter.value || "All";
  const filtered = GALLERY_DATA.filter((item) => selectedCountry === "All" || item.country === selectedCountry);

  if (!filtered.length) {
    els.travelGallery.className = "gallery-grid empty-state";
    els.travelGallery.textContent = "No gallery items found for this filter.";
    return;
  }

  els.travelGallery.className = "gallery-grid";
  els.travelGallery.innerHTML = filtered
    .map((item) => {
      const isFavorite = state.galleryFavorites.includes(item.id);
      return `
      <article class="gallery-item">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
        <div class="gallery-overlay">
          <div class="gallery-topline">
            <strong>${escapeHtml(item.title)}</strong>
            <button class="gallery-fav ${isFavorite ? "active" : ""}" data-gallery-fav="${escapeHtml(item.id)}">${isFavorite ? "Saved" : "Save"}</button>
          </div>
          <span>${escapeHtml(item.country)}</span>
        </div>
      </article>
    `;
    })
    .join("");
}

function cssVar(name) {
  return getComputedStyle(document.body).getPropertyValue(name).trim();
}

function destroyCharts() {
  if (expensePieChart) {
    expensePieChart.destroy();
    expensePieChart = null;
  }
  if (transportPieChart) {
    transportPieChart.destroy();
    transportPieChart = null;
  }
}

function isReportsSectionActive() {
  const reportsSection = document.getElementById("reports");
  return !!reportsSection && reportsSection.classList.contains("active");
}

function createPieChart(canvas, labels, values, colors) {
  if (!window.Chart || !canvas) return null;
  const total = values.reduce((sum, value) => sum + Number(value || 0), 0);
  const hasData = total > 0;
  const chartLabels = hasData ? labels : ["No data yet"];
  const chartValues = hasData ? values : [1];
  const chartColors = hasData ? colors : [cssVar("--primary-soft")];

  return new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: chartLabels,
      datasets: [{
        data: chartValues,
        backgroundColor: chartColors,
        borderWidth: 2,
        borderColor: cssVar("--bg-elevated"),
        hoverOffset: 14
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      plugins: {
        legend: { position: "bottom", labels: { color: cssVar("--text"), usePointStyle: true, padding: 18 } },
        tooltip: { enabled: hasData }
      }
    }
  });
}

function renderPassengerCards() {
  els.passengerCountBadge.textContent = `${state.travelers.length} Passengers`;
  if (!state.travelers.length) {
    els.passengerCards.className = "passenger-cards empty-state";
    els.passengerCards.textContent = "No passenger details available yet.";
    return;
  }

  els.passengerCards.className = "passenger-cards";
  els.passengerCards.innerHTML = state.travelers
    .map(
      (traveler) => `
      <article class="passenger-card">
        <h4>${escapeHtml(traveler.name)}</h4>
        <span><strong>Trip:</strong> ${escapeHtml(getTripName(traveler.tripId))}</span>
        <span><strong>Age:</strong> ${escapeHtml(traveler.age)}</span>
        <span><strong>Passport:</strong> ${escapeHtml(traveler.passport)}</span>
        <span><strong>Phone:</strong> ${escapeHtml(traveler.contact)}</span>
        <span><strong>Email:</strong> ${escapeHtml(traveler.email)}</span>
        <span><strong>Emergency:</strong> ${escapeHtml(traveler.emergency)}</span>
      </article>
    `
    )
    .join("");
}

function renderReports(force = false) {
  renderPassengerCards();
  if (!force && !isReportsSectionActive()) return;

  if (!window.Chart) {
    destroyCharts();
    return;
  }

  const transportCost = state.transport.reduce((sum, t) => sum + Number(t.price || 0), 0);
  const foodCost = state.expenses.filter((e) => e.type === "Food").reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const hotelCost = state.expenses.filter((e) => e.type === "Hotel").reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const miscCost = state.expenses.filter((e) => e.type === "Misc").reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const busCount = state.transport.filter((t) => t.type === "Bus").length;
  const trainCount = state.transport.filter((t) => t.type === "Train").length;
  const flightCount = state.transport.filter((t) => t.type === "Flight").length;

  destroyCharts();

  expensePieChart = createPieChart(
    els.expensePieChart,
    ["Transport", "Food", "Hotel", "Misc"],
    [transportCost, foodCost, hotelCost, miscCost],
    ["#1f9dff", "#2ec27e", "#ff9f43", "#c56cf0"]
  );

  transportPieChart = createPieChart(
    els.transportPieChart,
    ["Bus", "Train", "Flight"],
    [busCount, trainCount, flightCount],
    ["#2ec27e", "#1f9dff", "#ff6b81"]
  );
}

function renderExpenses() {
  els.expenseTableBody.innerHTML = state.expenses
    .map(
      (item) => `
      <tr>
        <td>${escapeHtml(getTripName(item.tripId))}</td>
        <td>${escapeHtml(item.type)}</td>
        <td>${money(item.amount)}</td>
        <td>${escapeHtml(item.note || "-")}</td>
      </tr>
    `
    )
    .join("");

  if (!state.expenses.length) {
    els.expenseTableBody.innerHTML = `<tr><td colspan="4" class="empty-state">No expenses recorded.</td></tr>`;
  }
}

function renderBudgetSummary() {
  const totalBudget = state.trips.reduce((sum, t) => sum + Number(t.budget || 0), 0);
  const transportCost = state.transport.reduce((sum, t) => sum + Number(t.price || 0), 0);
  const foodCost = state.expenses.filter((e) => e.type === "Food").reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const hotelCost = state.expenses.filter((e) => e.type === "Hotel").reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const miscCost = state.expenses.filter((e) => e.type === "Misc").reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const totalExpenses = transportCost + foodCost + hotelCost + miscCost;
  const remaining = totalBudget - totalExpenses;

  els.sumTotalBudget.textContent = money(totalBudget);
  els.sumTransportCost.textContent = money(transportCost);
  els.sumFoodCost.textContent = money(foodCost);
  els.sumHotelCost.textContent = money(hotelCost);
  els.sumMiscCost.textContent = money(miscCost);
  els.sumTotalExpenses.textContent = money(totalExpenses);
  els.sumRemainingBudget.textContent = money(remaining);
}

function renderAll() {
  fillTripSelects();
  renderDashboard();
  renderTrips();
  renderTransport();
  renderTravelers();
  renderPlaces();
  renderGallery();
  renderReports(false);
  renderExpenses();
  renderBudgetSummary();
}

function bindNavigation() {
  els.navLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.section;
      els.navLinks.forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      els.sections.forEach((sec) => sec.classList.toggle("active", sec.id === target));
      els.sectionTitle.textContent = btn.textContent;
      els.sidebar.classList.remove("open");
      if (target === "country" && map) {
        setTimeout(() => map.invalidateSize(), 200);
      }
      if (target === "reports") {
        requestAnimationFrame(() => requestAnimationFrame(() => renderReports(true)));
      }
    });
  });

  els.menuBtn.addEventListener("click", () => {
    els.sidebar.classList.toggle("open");
  });
}

function bindTheme() {
  const isDark = state.theme === "dark";
  document.body.classList.toggle("dark", isDark);
  els.themeToggle.checked = isDark;
  els.themeLabel.textContent = isDark ? "Dark Mode" : "Light Mode";

  els.themeToggle.addEventListener("change", () => {
    const dark = els.themeToggle.checked;
    document.body.classList.toggle("dark", dark);
    state.theme = dark ? "dark" : "light";
    els.themeLabel.textContent = dark ? "Dark Mode" : "Light Mode";
    saveState();
    renderReports();
  });
}

function bindForms() {
  els.countrySelect.addEventListener("change", (e) => renderCountry(e.target.value));
  els.transportType.addEventListener("change", (e) => updateTransportFieldLabels(e.target.value));
  els.galleryFilter.addEventListener("change", renderGallery);

  els.travelGallery.addEventListener("click", (e) => {
    const button = e.target.closest("[data-gallery-fav]");
    if (!button) return;
    const imageId = button.dataset.galleryFav;
    const exists = state.galleryFavorites.includes(imageId);
    state.galleryFavorites = exists
      ? state.galleryFavorites.filter((id) => id !== imageId)
      : [...state.galleryFavorites, imageId];
    saveState();
    renderGallery();
  });

  els.tripForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (els.endDate.value < els.startDate.value) {
      alert("End Date cannot be before Start Date.");
      return;
    }

    state.trips.push({
      id: generateId(),
      name: els.tripName.value.trim(),
      country: els.tripCountry.value,
      startDate: els.startDate.value,
      endDate: els.endDate.value,
      budget: Number(els.tripBudget.value || 0),
      notes: els.tripNotes.value.trim(),
      createdAt: new Date().toISOString()
    });

    saveState();
    els.tripForm.reset();
    renderAll();
  });

  els.tripSearch.addEventListener("input", renderTrips);

  els.transportForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!els.transportTrip.value) {
      alert("Please create a trip first.");
      return;
    }

    state.transport.push({
      id: generateId(),
      tripId: els.transportTrip.value,
      type: els.transportType.value,
      name: els.transportName.value.trim(),
      number: els.transportNumber.value.trim(),
      time: els.transportTime.value,
      seat: els.transportSeat.value.trim(),
      from: els.transportFrom.value.trim(),
      to: els.transportTo.value.trim(),
      detailOne: els.transportDetailOne.value.trim(),
      detailTwo: els.transportDetailTwo.value.trim(),
      status: els.transportStatus.value,
      price: Number(els.ticketPrice.value || 0)
    });

    saveState();
    els.transportForm.reset();
    updateTransportFieldLabels("Bus");
    renderAll();
  });

  els.travelerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!els.travelerTrip.value) {
      alert("Please create a trip first.");
      return;
    }

    state.travelers.push({
      id: generateId(),
      tripId: els.travelerTrip.value,
      name: els.travelerName.value.trim(),
      age: Number(els.travelerAge.value || 0),
      passport: els.passport.value.trim(),
      contact: els.contact.value.trim(),
      email: els.email.value.trim(),
      emergency: els.emergency.value.trim()
    });

    saveState();
    els.travelerForm.reset();
    renderAll();
  });

  els.placeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!els.placeTrip.value) {
      alert("Please create a trip first.");
      return;
    }

    state.places.push({
      id: generateId(),
      tripId: els.placeTrip.value,
      name: els.placeName.value.trim(),
      image: els.placeImage.value.trim(),
      visited: els.placeVisited.checked,
      rating: normalizeRating(els.placeRating.value)
    });

    saveState();
    els.placeForm.reset();
    renderAll();
  });

  els.myPlaces.addEventListener("click", (e) => {
    const button = e.target.closest("[data-toggle-place]");
    if (!button) return;
    const index = Number(button.dataset.togglePlace);
    if (Number.isNaN(index) || !state.places[index]) return;
    state.places[index].visited = !state.places[index].visited;
    saveState();
    renderPlaces();
  });

  els.expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!els.expenseTrip.value) {
      alert("Please create a trip first.");
      return;
    }

    state.expenses.push({
      id: generateId(),
      tripId: els.expenseTrip.value,
      type: els.expenseType.value,
      amount: Number(els.expenseAmount.value || 0),
      note: els.expenseNote.value.trim()
    });

    saveState();
    els.expenseForm.reset();
    renderAll();
  });
}

function bindPdfDownload() {
  els.downloadPdfBtn.addEventListener("click", () => {
    const jspdf = window.jspdf;
    if (!jspdf || !jspdf.jsPDF) {
      alert("PDF library failed to load.");
      return;
    }

    const doc = new jspdf.jsPDF();
    const totalBudget = state.trips.reduce((sum, t) => sum + Number(t.budget || 0), 0);
    const transportCost = state.transport.reduce((sum, t) => sum + Number(t.price || 0), 0);
    const foodCost = state.expenses.filter((e) => e.type === "Food").reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const hotelCost = state.expenses.filter((e) => e.type === "Hotel").reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const miscCost = state.expenses.filter((e) => e.type === "Misc").reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const totalExpenses = transportCost + foodCost + hotelCost + miscCost;
    const remaining = totalBudget - totalExpenses;

    let y = 18;
    const line = (text) => {
      doc.text(text, 14, y);
      y += 8;
    };

    doc.setFontSize(18);
    doc.text("Smart Travel Manager - Trip Summary", 14, y);
    y += 12;

    doc.setFontSize(11);
    line(`Generated: ${new Date().toLocaleString()}`);
    y += 4;

    line(`Total Trips: ${state.trips.length}`);
    line(`Upcoming Trips: ${state.trips.filter((trip) => trip.startDate >= new Date().toISOString().slice(0, 10)).length}`);
    line(`Total Travelers: ${state.travelers.length}`);
    line(`Saved Gallery Picks: ${state.galleryFavorites.length}`);
    y += 4;

    line(`Total Budget: ${money(totalBudget)}`);
    line(`Transport Cost: ${money(transportCost)}`);
    line(`Food Cost: ${money(foodCost)}`);
    line(`Hotel Cost: ${money(hotelCost)}`);
    line(`Misc Cost: ${money(miscCost)}`);
    line(`Total Expenses: ${money(totalExpenses)}`);
    line(`Remaining Budget: ${money(remaining)}`);
    y += 6;

    doc.setFontSize(12);
    doc.text("Trips:", 14, y);
    y += 8;
    doc.setFontSize(10);

    if (!state.trips.length) {
      line("- No trips available");
    } else {
      state.trips.slice(0, 18).forEach((trip) => {
        if (y > 275) {
          doc.addPage();
          y = 18;
        }
        line(`- ${trip.name} | ${trip.country} | ${trip.startDate} to ${trip.endDate} | ${money(trip.budget)}`);
      });
    }

    doc.save("smart-travel-summary.pdf");
  });
}

function init() {
  initCountryOptions();
  initGalleryFilter();
  initMap();
  bindNavigation();
  bindTheme();
  bindForms();
  bindPdfDownload();
  updateTransportFieldLabels(els.transportType.value);

  const initialCountry = Object.keys(COUNTRY_DATA).sort()[0];
  els.countrySelect.value = initialCountry;
  renderCountry(initialCountry);
  renderAll();
}

init();
