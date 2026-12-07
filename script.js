// =========================================================================
// 1. MULTI-SPORT CATALOG & NEPALI RUPEE (RS.) HOURLY RATES
// =========================================================================
const SPORTS = [
  {
    id: "football",
    label: "Football",
    courtsCount: "2 Turfs",
    fromPrice: 1600,
    icon: `<circle cx="12" cy="12" r="9"/><polygon points="12 7 16 10 14.5 15 9.5 15 8 10"/>`
  },
  {
    id: "cricket",
    label: "Cricket",
    courtsCount: "2 Arenas",
    fromPrice: 800,
    icon: `<line x1="6" y1="18" x2="18" y2="6"/><rect x="14" y="4" width="4" height="7" transform="rotate(45 14 4)"/><circle cx="7" cy="7" r="2"/>`
  },
  {
    id: "badminton",
    label: "Badminton",
    courtsCount: "2 Courts",
    fromPrice: 700,
    icon: `<circle cx="15" cy="9" r="5"/><line x1="4" y1="20" x2="11" y2="13"/>`
  },
  {
    id: "tennis",
    label: "Tennis",
    courtsCount: "2 Courts",
    fromPrice: 1300,
    icon: `<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6a9 9 0 0 1 0 12.8M18.4 5.6a9 9 0 0 0 0 12.8"/>`
  },
  {
    id: "table-tennis",
    label: "Table Tennis",
    courtsCount: "2 Tables",
    fromPrice: 500,
    icon: `<circle cx="13" cy="10" r="6"/><line x1="5" y1="19" x2="9" y2="15"/><circle cx="19" cy="18" r="2"/>`
  },
  {
    id: "pickleball",
    label: "Pickleball",
    courtsCount: "2 Courts",
    fromPrice: 850,
    icon: `<rect x="7" y="4" width="10" height="12" rx="4"/><line x1="12" y1="16" x2="12" y2="21"/>`
  }
];

const COURTS = [
  { id: "fb-5v5", sport: "football", sportLabel: "Football", name: "Turf 01 — 5v5 Cage", surface: "FIFA Pro Synthetic Turf • Floodlit", price: 1600 },
  { id: "fb-7v7", sport: "football", sportLabel: "Football", name: "Turf 02 — 7v7 Stadium", surface: "Championship Shock-Pad Turf", price: 2500 },
  { id: "cr-box", sport: "cricket", sportLabel: "Cricket", name: "Box Cricket Arena A", surface: "30ft High Net • Astro Pitch", price: 1800 },
  { id: "cr-net", sport: "cricket", sportLabel: "Cricket", name: "Pro Practice Net 01", surface: "Bowling Machine Ready • Turf", price: 800 },
  { id: "bd-01", sport: "badminton", sportLabel: "Badminton", name: "Badminton Court 01", surface: "BWF Approved Maple + PVC Mat", price: 700 },
  { id: "bd-02", sport: "badminton", sportLabel: "Badminton", name: "Badminton Court 02", surface: "BWF Approved Maple + PVC Mat", price: 700 },
  { id: "tn-01", sport: "tennis", sportLabel: "Tennis", name: "Center Hardcourt 01", surface: "ITF Cushion Acrylic Surface", price: 1300 },
  { id: "tn-02", sport: "tennis", sportLabel: "Tennis", name: "Clay-Cushion Court 02", surface: "All-Weather Synthetic Clay", price: 1500 },
  { id: "tt-01", sport: "table-tennis", sportLabel: "Table Tennis", name: "TT Arena Table 01", surface: "25mm ITTF Tournament Table", price: 500 },
  { id: "tt-02", sport: "table-tennis", sportLabel: "Table Tennis", name: "TT Arena Table 02", surface: "25mm ITTF + Robot Feeder", price: 600 },
  { id: "pb-01", sport: "pickleball", sportLabel: "Pickleball", name: "Pickleball Court A", surface: "USAPA Pro Cushion Court", price: 850 },
  { id: "pb-02", sport: "pickleball", sportLabel: "Pickleball", name: "Pickleball Court B", surface: "USAPA Pro Cushion Court", price: 850 }
];

const TIME_SLOTS = [
  "06:00 AM - 07:00 AM",
  "07:00 AM - 08:00 AM",
  "08:00 AM - 09:00 AM",
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM",
  "05:00 PM - 06:00 PM",
  "06:00 PM - 07:00 PM",
  "07:00 PM - 08:00 PM",
  "08:00 PM - 09:00 PM",
  "09:00 PM - 10:00 PM",
  "10:00 PM - 11:00 PM"
];

// =========================================================================
// 2. DATA LAYER (Isolated so we can link to your Rust + PostgreSQL backend)
// =========================================================================
function getBookings() {
  return JSON.parse(localStorage.getItem("apex_bookings_npr") || "[]");
}

function saveBookings(list) {
  localStorage.setItem("apex_bookings_npr", JSON.stringify(list));
}

function getVipMembers() {
  return JSON.parse(localStorage.getItem("apex_vips_npr") || "[]");
}

function saveVipMembers(list) {
  localStorage.setItem("apex_vips_npr", JSON.stringify(list));
}

function getActiveVip() {
  return JSON.parse(localStorage.getItem("apex_active_vip_npr") || "null");
}

function setActiveVip(member) {
  if (member) localStorage.setItem("apex_active_vip_npr", JSON.stringify(member));
  else localStorage.removeItem("apex_active_vip_npr");
}

// =========================================================================
// 3. STATE & DOM REFERENCES
// =========================================================================
let activeSportFilter = "football";
let selectedCourt = COURTS[0];
let selectedSlot = null;

const sportCardsGridEl = document.getElementById("sport-cards-grid");
const showAllSportsBtn = document.getElementById("show-all-sports-btn");
const selectedSportHeading = document.getElementById("selected-sport-heading");
const courtGridEl = document.getElementById("court-grid");
const slotsGridEl = document.getElementById("slots-grid");
const dateInput = document.getElementById("booking-date");
const openSlotsCounter = document.getElementById("open-slots-counter");

const playerNameInput = document.getElementById("player-name");
const playerPhoneInput = document.getElementById("player-phone");
const bookingVipInput = document.getElementById("booking-vip-id");
const vipStatusHint = document.getElementById("vip-status-hint");

const ticketSportTag = document.getElementById("ticket-sport-tag");
const summaryCourt = document.getElementById("summary-court");
const summarySlot = document.getElementById("summary-slot");
const summaryBase = document.getElementById("summary-base");
const summaryVipRow = document.getElementById("summary-vip-row");
const summaryDiscount = document.getElementById("summary-discount");
const summaryTotal = document.getElementById("summary-total");

const bookedListEl = document.getElementById("booked-list");
const bookedCounterEl = document.getElementById("booked-counter");

const headerVipBadge = document.getElementById("header-vip-badge");
const vipPassCard = document.getElementById("vip-pass-card");
const passStateTag = document.getElementById("pass-state-tag");
const passIdDisplay = document.getElementById("pass-id-display");
const passHolderDisplay = document.getElementById("pass-holder-display");
const vipLoggedBar = document.getElementById("vip-logged-bar");
const vipFormsWrap = document.getElementById("vip-forms-wrap");

const vipCreateForm = document.getElementById("vip-create-form");
const vipLoginForm = document.getElementById("vip-login-form");
const tabMint = document.getElementById("tab-mint");
const tabUnlock = document.getElementById("tab-unlock");

// Initialize date picker to today
const todayStr = new Date().toISOString().split("T")[0];
dateInput.value = todayStr;
dateInput.min = todayStr;

function formatRs(amount) {
  return `Rs. ${Number(amount).toLocaleString("en-IN")}`;
}

function toast(msg, isError = false) {
  const rack = document.getElementById("toast-rack");
  const el = document.createElement("div");
  el.className = isError ? "toast error" : "toast";
  el.textContent = msg;
  rack.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text || "";
  return div.innerHTML;
}

function findValidVip(rawCode) {
  if (!rawCode) return null;
  const clean = rawCode.trim().toUpperCase();
  return getVipMembers().find((m) => m.vipId === clean) || null;
}

// =========================================================================
// 4. RENDER FUNCTIONS
// =========================================================================
function renderSportSelector() {
  showAllSportsBtn.classList.toggle("active", activeSportFilter === "all");

  sportCardsGridEl.innerHTML = SPORTS.map((s) => {
    const isActive = s.id === activeSportFilter;
    return `
      <div class="sport-select-card ${isActive ? "active" : ""}" data-sport="${s.id}">
        <div class="sport-card-top">
          <div class="sport-icon-box">
            <svg viewBox="0 0 24 24">${s.icon}</svg>
          </div>
          <span class="sport-court-count">${s.courtsCount}</span>
        </div>
        <div>
          <div class="sport-card-title">${s.label}</div>
          <div class="sport-card-price">From ${formatRs(s.fromPrice)}/hr</div>
        </div>
      </div>
    `;
  }).join("");

  sportCardsGridEl.querySelectorAll(".sport-select-card").forEach((card) => {
    card.addEventListener("click", () => {
      activeSportFilter = card.dataset.sport;
      const matchingCourts = COURTS.filter((c) => c.sport === activeSportFilter);
      selectedCourt = matchingCourts[0];
      selectedSlot = null;

      renderSportSelector();
      renderCourts();
      renderSlots();
      renderSchedule();
    });
  });
}

function renderCourts() {
  const visibleCourts = activeSportFilter === "all"
    ? COURTS
    : COURTS.filter((c) => c.sport === activeSportFilter);

  const sportObj = SPORTS.find((s) => s.id === activeSportFilter);
  selectedSportHeading.textContent = sportObj
    ? `Select ${sportObj.label} Court`
    : "Select Any Court or Turf";

  courtGridEl.innerHTML = visibleCourts.map((c) => `
    <div class="court-card ${c.id === selectedCourt.id ? "active" : ""}" data-id="${c.id}">
      <div class="court-top">
        <span class="court-sport-pill">${c.sportLabel}</span>
        <span class="court-rate">${formatRs(c.price)}/hr</span>
      </div>
      <div class="court-title">${c.name}</div>
      <div class="court-surface">${c.surface}</div>
    </div>
  `).join("");

  courtGridEl.querySelectorAll(".court-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectedCourt = COURTS.find((c) => c.id === card.dataset.id);
      selectedSlot = null;
      renderCourts();
      renderSlots();
      renderSchedule();
    });
  });
}

function renderSlots() {
  const bookings = getBookings().filter(
    (b) => b.courtId === selectedCourt.id && b.date === dateInput.value
  );
  const takenSet = new Set(bookings.map((b) => b.timeSlot));

  if (selectedSlot && takenSet.has(selectedSlot)) {
    selectedSlot = null;
  }

  const openCount = TIME_SLOTS.length - takenSet.size;
  openSlotsCounter.textContent = `${openCount} OF ${TIME_SLOTS.length} OPEN`;

  slotsGridEl.innerHTML = TIME_SLOTS.map((slot) => {
    const isBooked = takenSet.has(slot);
    const isSelected = selectedSlot === slot;
    const cls = isBooked ? "slot-btn booked" : isSelected ? "slot-btn selected" : "slot-btn";
    const status = isBooked ? "BOOKED" : isSelected ? "SELECTED" : "AVAILABLE";

    return `
      <button type="button" class="${cls}" ${isBooked ? "disabled" : ""} data-slot="${slot}">
        <span class="slot-time">${slot}</span>
        <span class="slot-tag">${status}</span>
      </button>
    `;
  }).join("");

  slotsGridEl.querySelectorAll(".slot-btn:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSlot = btn.dataset.slot;
      renderSlots();
      updateTicketSummary();
    });
  });

  updateTicketSummary();
}

function updateTicketSummary() {
  const basePrice = selectedCourt.price;
  const enteredVip = bookingVipInput.value.trim().toUpperCase();
  const validVip = findValidVip(enteredVip);

  ticketSportTag.textContent = selectedCourt.sportLabel.toUpperCase();
  summaryCourt.textContent = selectedCourt.name;
  summarySlot.textContent = selectedSlot ? `${dateInput.value} | ${selectedSlot}` : "Select a time slot";
  summaryBase.textContent = formatRs(basePrice);

  if (validVip) {
    const discount = Math.round(basePrice * 0.2);
    const finalTotal = basePrice - discount;
    summaryVipRow.classList.remove("hidden");
    summaryDiscount.textContent = `-${formatRs(discount)}`;
    summaryTotal.textContent = formatRs(finalTotal);
    vipStatusHint.textContent = `VIP ID "${validVip.vipId}" verified (${validVip.name}) — 20% discount applied.`;
    vipStatusHint.style.color = "#0d9448";
  } else {
    summaryVipRow.classList.add("hidden");
    summaryTotal.textContent = formatRs(basePrice);
    vipStatusHint.textContent = enteredVip
      ? "VIP ID not recognized — create your custom ID in the VIP Club panel."
      : "Don't have a VIP ID? Create your own custom ID in the VIP Club panel →";
    vipStatusHint.style.color = "#5a5d66";
  }
}

function renderSchedule() {
  const filtered = getBookings().filter(
    (b) => b.courtId === selectedCourt.id && b.date === dateInput.value
  );

  bookedCounterEl.textContent = `${filtered.length} BOOKED`;

  if (filtered.length === 0) {
    bookedListEl.innerHTML = `<p style="color:#5a5d66;font-size:13px;margin:0;">No matches scheduled yet for ${selectedCourt.name} on ${dateInput.value}.</p>`;
    return;
  }

  bookedListEl.innerHTML = filtered.map((b) => `
    <div class="match-row ${b.vipId ? "is-vip" : ""}">
      <div>
        <div class="match-main">
          <span class="ticket-code-tag">#${escapeHtml(b.ticketCode)}</span>
          <span>${escapeHtml(b.timeSlot)}</span>
          <span>— ${escapeHtml(b.playerName)}</span>
          ${b.vipId ? `<span class="vip-crown-badge">VIP: ${escapeHtml(b.vipId)}</span>` : ""}
        </div>
        <div class="match-sub">
          ${escapeHtml(b.sportLabel)} • ${escapeHtml(b.courtName)} • Paid ${formatRs(b.price)}
        </div>
      </div>
      <button type="button" class="btn-release" onclick="cancelBooking('${b.id}')">Cancel</button>
    </div>
  `).join("");
}

window.cancelBooking = function (id) {
  const updated = getBookings().filter((b) => String(b.id) !== String(id));
  saveBookings(updated);
  renderSlots();
  renderSchedule();
  toast("Slot released back to open schedule.");
};

function syncVipState() {
  const active = getActiveVip();
  if (active) {
    headerVipBadge.textContent = `VIP PASS: ${active.vipId}`;
    headerVipBadge.classList.add("active");

    vipPassCard.classList.add("unlocked");
    passStateTag.textContent = "ACTIVE";
    passIdDisplay.textContent = active.vipId;
    passHolderDisplay.textContent = active.name.toUpperCase();

    vipLoggedBar.classList.remove("hidden");
    vipFormsWrap.classList.add("hidden");

    bookingVipInput.value = active.vipId;
    if (!playerNameInput.value) playerNameInput.value = active.name;
  } else {
    headerVipBadge.textContent = "STANDARD ENTRY";
    headerVipBadge.classList.remove("active");

    vipPassCard.classList.remove("unlocked");
    passStateTag.textContent = "PREVIEW";
    passIdDisplay.textContent = "YOUR-CUSTOM-ID";
    passHolderDisplay.textContent = "GUEST ATHLETE";

    vipLoggedBar.classList.add("hidden");
    vipFormsWrap.classList.remove("hidden");
  }
  updateTicketSummary();
}

// =========================================================================
// 5. EVENT LISTENERS
// =========================================================================
showAllSportsBtn.addEventListener("click", () => {
  activeSportFilter = "all";
  renderSportSelector();
  renderCourts();
});

dateInput.addEventListener("change", () => {
  selectedSlot = null;
  renderSlots();
  renderSchedule();
});

bookingVipInput.addEventListener("input", updateTicketSummary);

document.getElementById("vip-id-input").addEventListener("input", (e) => {
  const clean = e.target.value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
  passIdDisplay.textContent = clean || "YOUR-CUSTOM-ID";
});

document.getElementById("vip-name-input").addEventListener("input", (e) => {
  passHolderDisplay.textContent = e.target.value.trim().toUpperCase() || "GUEST ATHLETE";
});

tabMint.addEventListener("click", () => {
  tabMint.classList.add("active");
  tabUnlock.classList.remove("active");
  vipCreateForm.classList.remove("hidden");
  vipLoginForm.classList.add("hidden");
});

tabUnlock.addEventListener("click", () => {
  tabUnlock.classList.add("active");
  tabMint.classList.remove("active");
  vipLoginForm.classList.remove("hidden");
  vipCreateForm.classList.add("hidden");
});

vipCreateForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("vip-name-input").value.trim();
  const vipId = document.getElementById("vip-id-input").value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");

  if (vipId.length < 3) {
    toast("VIP ID must be at least 3 letters or numbers.", true);
    return;
  }

  const members = getVipMembers();
  if (members.some((m) => m.vipId === vipId)) {
    toast(`VIP ID "${vipId}" is already taken—choose another.`, true);
    return;
  }

  const newMember = { name, vipId, createdAt: new Date().toISOString() };
  members.push(newMember);
  saveVipMembers(members);
  setActiveVip(newMember);

  vipCreateForm.reset();
  syncVipState();
  toast(`VIP ID "${vipId}" created and activated! 20% off unlocked.`);
});

vipLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const lookup = document.getElementById("vip-existing-input").value.trim().toUpperCase();
  const found = findValidVip(lookup);

  if (!found) {
    toast("VIP ID not found. Create your custom ID first.", true);
    return;
  }

  setActiveVip(found);
  vipLoginForm.reset();
  syncVipState();
  toast(`Welcome back, ${found.name}! VIP Pass activated.`);
});

document.getElementById("vip-logout-btn").addEventListener("click", () => {
  setActiveVip(null);
  bookingVipInput.value = "";
  syncVipState();
  toast("Switched to Standard Entry.");
});

document.getElementById("booking-form").addEventListener("submit", (e) => {
  e.preventDefault();

  if (!selectedSlot) {
    toast("Select an open time slot first.", true);
    return;
  }

  const enteredVip = bookingVipInput.value.trim().toUpperCase();
  const validVip = findValidVip(enteredVip);
  if (enteredVip && !validVip) {
    toast("Invalid VIP ID. Clear it or create one in the VIP Club panel.", true);
    return;
  }

  const basePrice = selectedCourt.price;
  const finalPrice = validVip ? basePrice - Math.round(basePrice * 0.2) : basePrice;

  const newBooking = {
    id: Date.now(),
    ticketCode: `APX-${Math.floor(1000 + Math.random() * 9000)}`,
    sport: selectedCourt.sport,
    sportLabel: selectedCourt.sportLabel,
    courtId: selectedCourt.id,
    courtName: selectedCourt.name,
    date: dateInput.value,
    timeSlot: selectedSlot,
    playerName: playerNameInput.value.trim(),
    phone: playerPhoneInput.value.trim(),
    vipId: validVip ? validVip.vipId : null,
    price: finalPrice
  };

  const all = getBookings();
  all.push(newBooking);
  saveBookings(all);

  selectedSlot = null;
  renderSlots();
  renderSchedule();
  toast(`Match locked! Pass #${newBooking.ticketCode} confirmed (${formatRs(finalPrice)}).`);
});

// Initial Render
renderSportSelector();
renderCourts();
renderSlots();
renderSchedule();
syncVipState();