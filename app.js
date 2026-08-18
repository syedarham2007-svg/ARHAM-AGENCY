const state = {
  isPro: sessionStorage.getItem("leadora-plan") === "pro",
  freeLeadsUsed: Number(sessionStorage.getItem("leadora-free-used") || "0"),
  currentLeads: [],
  visibleLeads: [],
  lastSearch: null,
  savedLeadIds: new Set()
};

const loadingMessages = [
  "Finding local businesses...",
  "Checking business information...",
  "Analyzing opportunities...",
  "Preparing your leads..."
];

const leadDatasets = {
  "dentists|new york": [
    lead("SmileCraft Dental", "Dentist", "New York", 4.7, "smilecraft.com", "(212) 555-0182", 89, [
      "Website appears visually outdated",
      "Weak call-to-action",
      "Mobile experience could be improved",
      "No visible online booking option"
    ], ["Website Redesign", "Local SEO", "Conversion Optimization"]),
    lead("Hudson Pearl Dental", "Dentist", "New York", 4.5, "hudsonpearldental.com", "(212) 555-0144", 76, [
      "Reviews are strong but website copy is thin",
      "No clear emergency appointment path",
      "Service pages could rank better locally"
    ], ["Local SEO", "Service Page Copy", "Online Booking"]),
    lead("Flatiron Family Dentistry", "Dentist", "New York", 4.2, "flatironfamilydental.com", "(646) 555-0198", 68, [
      "Branding feels inconsistent across pages",
      "Contact form is hidden low on the page",
      "Google review proof could be stronger"
    ], ["Brand Refresh", "Conversion Optimization", "Review Funnel"]),
    lead("SoHo Bright Smiles", "Dentist", "New York", 4.8, "sohobrightsmiles.com", "(917) 555-0116", 54, [
      "Business already has polished web presence",
      "Primary gap is content freshness",
      "Could benefit from campaign landing pages"
    ], ["Landing Pages", "Content Updates", "Paid Search"])
  ],
  "restaurants|london": [
    lead("The Borough Hearth", "Restaurant", "London", 4.6, "boroughhearth.co.uk", "+44 20 5555 0131", 86, [
      "Menu page is difficult to scan on mobile",
      "Reservation call-to-action is inconsistent",
      "Local search snippets could be improved"
    ], ["Website Redesign", "Local SEO", "Reservation UX"]),
    lead("Camden Olive Room", "Restaurant", "London", 4.4, "camdenoliveroom.co.uk", "+44 20 5555 0199", 73, [
      "Images are high quality but load slowly",
      "No dedicated private dining page",
      "Newsletter and loyalty capture are missing"
    ], ["Performance Optimization", "Conversion Copy", "Email Capture"]),
    lead("Mayfair Noodle House", "Restaurant", "London", 4.1, "mayfairnoodlehouse.co.uk", "+44 20 5555 0177", 61, [
      "Takeaway ordering flow sends users off-site",
      "Opening hours are repeated inconsistently",
      "Google Business profile needs richer content"
    ], ["Ordering Flow", "Google Business Optimization", "Local SEO"]),
    lead("Shoreditch Garden Table", "Restaurant", "London", 4.8, "shoreditchgardentable.co.uk", "+44 20 5555 0122", 48, [
      "Strong visual identity and clear booking path",
      "Opportunity is mostly seasonal campaigns",
      "Could use events landing pages"
    ], ["Event Landing Pages", "Campaign Creative", "Analytics Setup"])
  ],
  "gyms|dubai": [
    lead("Marina Motion Club", "Gym", "Dubai", 4.7, "marinamotionclub.ae", "+971 4 555 0182", 91, [
      "Trial membership flow is buried",
      "Class schedule is hard to use on mobile",
      "No clear retargeting landing page"
    ], ["Conversion Optimization", "Mobile UX", "Landing Pages"]),
    lead("Downtown Strength Lab", "Gym", "Dubai", 4.5, "downtownstrengthlab.ae", "+971 4 555 0140", 79, [
      "Site has strong visuals but weak offer hierarchy",
      "Lead form asks too much too early",
      "SEO content is thin for personal training"
    ], ["Offer Strategy", "Lead Form UX", "SEO Content"]),
    lead("Palm Fit Studio", "Gym", "Dubai", 4.3, "palmfitstudio.ae", "+971 4 555 0119", 67, [
      "Membership pricing is unclear",
      "Testimonials are not connected to programs",
      "No dedicated corporate wellness page"
    ], ["Pricing Page", "Social Proof", "Corporate Lead Pages"]),
    lead("Jumeirah Core Fitness", "Gym", "Dubai", 4.9, "jumeirahcorefitness.ae", "+971 4 555 0164", 57, [
      "Excellent rating reduces urgency",
      "Could improve local pack visibility",
      "Booking prompts could be tested"
    ], ["Local SEO", "A/B Testing", "Booking Optimization"])
  ],
  "real estate agents|los angeles": [
    lead("Westside Key Realty", "Real Estate Agent", "Los Angeles", 4.6, "westsidekeyrealty.com", "(310) 555-0178", 87, [
      "Neighborhood pages are underdeveloped",
      "Lead capture lacks urgency",
      "Mobile listing pages feel dated"
    ], ["Neighborhood SEO", "Lead Capture", "Website Redesign"]),
    lead("Silver Lake Home Group", "Real Estate Agent", "Los Angeles", 4.4, "silverlakehomegroup.com", "(323) 555-0191", 74, [
      "Strong market knowledge but weak calls-to-action",
      "No seller valuation funnel",
      "Content cadence appears inconsistent"
    ], ["Seller Funnel", "Content Strategy", "Conversion Optimization"]),
    lead("Pacific Vista Estates", "Real Estate Agent", "Los Angeles", 4.3, "pacificvistaestates.com", "(424) 555-0155", 62, [
      "Luxury positioning could be sharper",
      "Landing pages do not match ad intent",
      "Review proof is not prominent"
    ], ["Luxury Positioning", "Landing Pages", "Review Placement"])
  ],
  "lawyers|chicago": [
    lead("North Loop Legal", "Lawyer", "Chicago", 4.7, "northlooplegal.com", "(312) 555-0180", 88, [
      "Practice area pages are too generic",
      "No clear consultation scheduling path",
      "Trust signals are below the fold"
    ], ["Legal SEO", "Consultation UX", "Trust Signal Design"]),
    lead("Grant Park Injury Law", "Lawyer", "Chicago", 4.5, "grantparkinjurylaw.com", "(312) 555-0137", 77, [
      "Case results are not easy to scan",
      "Contact form could convert better",
      "Mobile speed appears weak"
    ], ["Conversion Optimization", "Performance", "Case Results Design"]),
    lead("Wicker Counsel Group", "Lawyer", "Chicago", 4.2, "wickercounsel.com", "(773) 555-0190", 59, [
      "Website is serviceable but visually plain",
      "Local content is limited",
      "Intake path could be simplified"
    ], ["Brand Refresh", "Local SEO", "Intake Flow"])
  ],
  "dentists|karachi": [
    lead("Clifton Smile Studio", "Dentist", "Karachi", 4.7, "cliftonsmilestudio.pk", "+92 21 5555 0182", 90, [
      "Appointment booking is not prominent",
      "Service pages could target Clifton and DHA searches",
      "Before-and-after proof is not easy to find",
      "Mobile contact flow could be improved"
    ], ["Website Redesign", "Local SEO", "Online Booking"]),
    lead("DHA Dental Lounge", "Dentist", "Karachi", 4.5, "dhadentallounge.pk", "+92 21 5555 0144", 78, [
      "Website has useful information but weak conversion flow",
      "Google review proof could be highlighted better",
      "Cosmetic dentistry pages need stronger local keywords"
    ], ["Conversion Optimization", "Review Funnel", "Local SEO"]),
    lead("Gulshan Family Dental", "Dentist", "Karachi", 4.3, "gulshanfamilydental.pk", "+92 21 5555 0198", 66, [
      "Branding feels dated",
      "No dedicated page for emergency dental care",
      "WhatsApp contact could be clearer"
    ], ["Brand Refresh", "Emergency Landing Page", "WhatsApp CTA"]),
    lead("North Nazimabad Dental Care", "Dentist", "Karachi", 4.1, "nndentalcare.pk", "+92 21 5555 0116", 55, [
      "Basic web presence is available",
      "Content structure needs cleanup",
      "Could benefit from local listing optimization"
    ], ["Local Listings", "Website Cleanup", "SEO Content"])
  ],
  "lawyers|karachi": [
    lead("Saddar Legal Partners", "Lawyer", "Karachi", 4.6, "saddarlegal.pk", "+92 21 5555 0160", 86, [
      "Practice areas are not explained clearly",
      "Consultation call-to-action is weak",
      "Trust signals should appear earlier"
    ], ["Legal Website Redesign", "Consultation Funnel", "Trust Signal Design"]),
    lead("DHA Corporate Counsel", "Lawyer", "Karachi", 4.4, "dhacorporatecounsel.pk", "+92 21 5555 0133", 74, [
      "Corporate services pages need better structure",
      "Case expertise is not easy to scan",
      "Local SEO pages are limited"
    ], ["Service Page Copy", "Local SEO", "Content Strategy"]),
    lead("Karachi Family Law Desk", "Lawyer", "Karachi", 4.2, "kflawdesk.pk", "+92 21 5555 0171", 63, [
      "Site feels plain for a sensitive service category",
      "Inquiry form could be simplified",
      "Mobile readability needs polish"
    ], ["Brand Refresh", "Intake Flow", "Mobile UX"])
  ],
  "restaurants|lahore": [
    lead("Gulberg Grill House", "Restaurant", "Lahore", 4.6, "gulberggrillhouse.pk", "+92 42 5555 0182", 88, [
      "Menu is difficult to scan quickly",
      "Reservation and delivery options compete for attention",
      "Food photography could support stronger landing pages"
    ], ["Menu UX", "Reservation Flow", "Campaign Landing Pages"]),
    lead("MM Alam Bistro", "Restaurant", "Lahore", 4.5, "mmalambistro.pk", "+92 42 5555 0144", 76, [
      "Visuals are strong but pages load slowly",
      "No private dining conversion path",
      "Local search content can be expanded"
    ], ["Performance Optimization", "Private Dining Page", "Local SEO"]),
    lead("Old City Spice Kitchen", "Restaurant", "Lahore", 4.3, "oldcityspice.pk", "+92 42 5555 0198", 69, [
      "Brand story is underused",
      "Online ordering link is not prominent",
      "Reviews could be placed near key decisions"
    ], ["Storytelling Page", "Ordering CTA", "Review Placement"]),
    lead("Johar Town Cafe Co.", "Restaurant", "Lahore", 4.1, "johartowncafe.pk", "+92 42 5555 0116", 52, [
      "Website is functional but generic",
      "Offers are not packaged clearly",
      "Google Business content looks light"
    ], ["Offer Design", "Local Listings", "Social Proof"])
  ],
  "real estate agents|lahore": [
    lead("Gulberg Property Advisors", "Real Estate Agent", "Lahore", 4.7, "gulbergproperty.pk", "+92 42 5555 0120", 87, [
      "Property pages need stronger lead capture",
      "Neighborhood pages could rank for high-intent searches",
      "WhatsApp inquiry path can be simplified"
    ], ["Real Estate SEO", "Lead Capture", "WhatsApp Funnel"]),
    lead("DHA Lahore Estates", "Real Estate Agent", "Lahore", 4.5, "dhalahoreestates.pk", "+92 42 5555 0176", 75, [
      "Listings are useful but visually dense",
      "Seller valuation offer is missing",
      "Trust proof should be easier to scan"
    ], ["Listing UX", "Seller Funnel", "Trust Proof Design"]),
    lead("Model Town Realty Desk", "Real Estate Agent", "Lahore", 4.3, "modeltownrealty.pk", "+92 42 5555 0188", 64, [
      "Local content is thin",
      "Inquiry form asks for too much information",
      "Mobile layout could convert better"
    ], ["Neighborhood SEO", "Form Optimization", "Mobile UX"])
  ]
};

const elements = {
  appShell: document.querySelector("#app-shell"),
  checkoutScreen: document.querySelector("#checkout-screen"),
  searchForm: document.querySelector("#search-form"),
  categoryInput: document.querySelector("#category-input"),
  locationInput: document.querySelector("#location-input"),
  loadingPanel: document.querySelector("#loading-panel"),
  loadingMessage: document.querySelector("#loading-message"),
  loadingProgress: document.querySelector("#loading-progress"),
  resultsSection: document.querySelector("#results-section"),
  resultsTitle: document.querySelector("#results-title"),
  tableBody: document.querySelector("#lead-table-body"),
  mobileLeads: document.querySelector("#mobile-leads"),
  planPill: document.querySelector("#plan-pill"),
  limitChip: document.querySelector("#limit-chip"),
  exportButton: document.querySelector("#export-button"),
  lockedLeads: document.querySelector("#locked-leads"),
  lockedCount: document.querySelector("#locked-count"),
  upgradeModal: document.querySelector("#upgrade-modal"),
  closeUpgrade: document.querySelector("#close-upgrade"),
  goCheckout: document.querySelector("#go-checkout"),
  checkoutForm: document.querySelector("#checkout-form"),
  successMessage: document.querySelector("#success-message"),
  backToApp: document.querySelector("#back-to-app"),
  drawer: document.querySelector("#analysis-drawer"),
  drawerContent: document.querySelector("#analysis-content"),
  closeDrawer: document.querySelector("#close-drawer"),
  toast: document.querySelector("#toast")
};

function lead(name, category, location, rating, website, phone, score, reasons, services) {
  return {
    id: `${name}-${location}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    category,
    location,
    rating,
    website,
    phone,
    score,
    status: getStatus(score),
    reasons,
    services
  };
}

function getStatus(score) {
  if (score >= 80) return "High Opportunity";
  if (score >= 60) return "Good Opportunity";
  return "Low Opportunity";
}

function normalize(value) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function pluralTrim(value) {
  return normalize(value).replace(/s$/, "");
}

function findLeads(category, location) {
  const exactKey = `${normalize(category)}|${normalize(location)}`;
  if (leadDatasets[exactKey]) return leadDatasets[exactKey];

  const singularKey = `${pluralTrim(category)}s|${normalize(location)}`;
  if (leadDatasets[singularKey]) return leadDatasets[singularKey];

  return generateFallbackLeads(category, location);
}

function generateFallbackLeads(category, location) {
  const cleanCategory = titleCase(category || "Business");
  const cleanLocation = titleCase(location || "Local");
  const locationWords = cleanLocation.split(" ");
  const prefix = locationWords[0] || "Local";
  const names = [
    `${prefix} Prime ${cleanCategory}`,
    `${cleanLocation} Growth ${cleanCategory}`,
    `Bluepoint ${cleanCategory} Group`,
    `${prefix} Market ${cleanCategory}`
  ];
  const baseScores = [84, 72, 64, 53];

  return names.map((name, index) => lead(
    name,
    cleanCategory,
    cleanLocation,
    Number((4.1 + index * 0.18).toFixed(1)),
    `${name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 24)}.com`,
    demoPhone(index),
    baseScores[index],
    [
      "Online presence appears under-optimized",
      "Call-to-action could be clearer",
      "Local search visibility could be improved"
    ],
    ["Website Redesign", "Local SEO", "Conversion Optimization"]
  ));
}

function titleCase(value) {
  return normalize(value)
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function demoPhone(index) {
  const numbers = ["(555) 012-0182", "(555) 012-0144", "(555) 012-0198", "(555) 012-0116"];
  return numbers[index] || "(555) 012-0100";
}

function statusClass(status) {
  if (status.startsWith("High")) return "status-high";
  if (status.startsWith("Good")) return "status-good";
  return "status-low";
}

function updatePlanUI() {
  if (state.isPro) {
    elements.planPill.textContent = "Pro Plan - Unlimited Leads";
    elements.limitChip.textContent = "Pro Plan - Unlimited Leads";
    elements.lockedLeads.classList.add("is-hidden");
    return;
  }
  const used = Math.min(state.freeLeadsUsed, 2);
  elements.planPill.textContent = `Free Plan - ${used} / 2 Free Leads`;
  elements.limitChip.textContent = `Free Plan - ${used} / 2 Free Leads`;
}

function persistFreeUse() {
  sessionStorage.setItem("leadora-free-used", String(state.freeLeadsUsed));
}

function revealLeads(leads) {
  state.currentLeads = leads;
  if (state.isPro) {
    state.visibleLeads = leads;
  } else {
    const remainingFree = Math.max(0, 2 - state.freeLeadsUsed);
    const revealCount = Math.min(remainingFree || 2, 2, leads.length);
    state.visibleLeads = leads.slice(0, revealCount);
    state.freeLeadsUsed = Math.min(2, state.freeLeadsUsed + state.visibleLeads.length);
    persistFreeUse();
  }

  renderResults();
  updatePlanUI();
}

function renderResults() {
  elements.tableBody.innerHTML = state.visibleLeads.map(renderTableRow).join("");
  elements.mobileLeads.innerHTML = state.visibleLeads.map(renderMobileCard).join("");

  const lockedCount = Math.max(0, state.currentLeads.length - state.visibleLeads.length);
  elements.lockedCount.textContent = `${lockedCount} more lead${lockedCount === 1 ? "" : "s"} are ready`;
  elements.lockedLeads.classList.toggle("is-hidden", state.isPro || lockedCount === 0);

  document.querySelectorAll("[data-analysis]").forEach((button) => {
    button.addEventListener("click", () => openAnalysis(button.dataset.analysis));
  });
}

function renderTableRow(item) {
  return `
    <tr>
      <td class="business-name">${escapeHtml(item.name)}</td>
      <td>${escapeHtml(item.category)}</td>
      <td>${escapeHtml(item.location)}</td>
      <td>${item.rating} / 5</td>
      <td><span class="website-link">${escapeHtml(item.website)}</span></td>
      <td>${escapeHtml(item.phone)}</td>
      <td>
        <span class="score-pill">${item.score}/100</span>
        <span class="status-pill ${statusClass(item.status)}">${escapeHtml(item.status.toUpperCase())}</span>
      </td>
      <td><button class="text-button" type="button" data-analysis="${item.id}">View Analysis</button></td>
    </tr>
  `;
}

function renderMobileCard(item) {
  return `
    <article class="lead-card">
      <div class="lead-card-head">
        <div>
          <h3>${escapeHtml(item.name)}</h3>
          <span>${escapeHtml(item.category)} in ${escapeHtml(item.location)}</span>
        </div>
        <span class="score-pill">${item.score}/100</span>
      </div>
      <dl>
        <div><dt>Rating</dt><dd>${item.rating} / 5</dd></div>
        <div><dt>Website</dt><dd>${escapeHtml(item.website)}</dd></div>
        <div><dt>Phone</dt><dd>${escapeHtml(item.phone)}</dd></div>
        <div><dt>Status</dt><dd><span class="status-pill ${statusClass(item.status)}">${escapeHtml(item.status.toUpperCase())}</span></dd></div>
      </dl>
      <button class="secondary-button full" type="button" data-analysis="${item.id}">View Analysis</button>
    </article>
  `;
}

function openAnalysis(id) {
  const item = state.currentLeads.find((leadItem) => leadItem.id === id);
  if (!item) return;

  elements.drawerContent.innerHTML = `
    <h2 class="analysis-title">${escapeHtml(item.name)}</h2>
    <div class="analysis-meta">
      <div><span>Website</span><strong>${escapeHtml(item.website)}</strong></div>
      <div><span>Rating</span><strong>${item.rating} / 5</strong></div>
      <div><span>Location</span><strong>${escapeHtml(item.location)}</strong></div>
      <div><span>Phone</span><strong>${escapeHtml(item.phone)}</strong></div>
    </div>
    <div class="big-score">
      <div>
        <span>Opportunity Score</span>
        <strong>${item.score} / 100</strong>
      </div>
      <span class="status-pill ${statusClass(item.status)}">${escapeHtml(item.status)}</span>
    </div>
    <div class="analysis-block">
      <h3>Why this could be a good client</h3>
      <ul>${item.reasons.map((reason) => `<li>${escapeHtml(reason)}</li>`).join("")}</ul>
    </div>
    <div class="analysis-block">
      <h3>Potential Services</h3>
      <div class="service-tags">${item.services.map((service) => `<span>${escapeHtml(service)}</span>`).join("")}</div>
    </div>
    <button class="primary-button full" type="button" id="save-lead-button">${state.savedLeadIds.has(item.id) ? "Lead Saved" : "Save Lead"}</button>
  `;

  elements.drawer.classList.remove("is-hidden");
  document.body.classList.add("drawer-open");
  document.querySelector("#save-lead-button").addEventListener("click", () => {
    state.savedLeadIds.add(item.id);
    document.querySelector("#save-lead-button").textContent = "Lead Saved";
    showToast("Lead saved for this session");
  });
}

function closeAnalysis() {
  elements.drawer.classList.add("is-hidden");
  document.body.classList.remove("drawer-open");
}

function openUpgradeModal() {
  if (state.isPro) {
    showToast("Pro is already unlocked");
    return;
  }
  elements.upgradeModal.classList.remove("is-hidden");
  document.body.classList.add("modal-open");
}

function closeUpgradeModal() {
  elements.upgradeModal.classList.add("is-hidden");
  document.body.classList.remove("modal-open");
}

function showCheckout() {
  closeUpgradeModal();
  closeAnalysis();
  elements.appShell.classList.add("is-hidden");
  elements.checkoutScreen.classList.remove("is-hidden");
  location.hash = "checkout";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showApp() {
  elements.checkoutScreen.classList.add("is-hidden");
  elements.appShell.classList.remove("is-hidden");
  if (location.hash === "#checkout") location.hash = "top";
}

function unlockPro() {
  state.isPro = true;
  sessionStorage.setItem("leadora-plan", "pro");
  elements.successMessage.classList.remove("is-hidden");
  updatePlanUI();

  if (state.currentLeads.length) {
    state.visibleLeads = state.currentLeads;
    renderResults();
  }

  setTimeout(() => {
    showApp();
    showToast("Demo Upgrade Successful. Pro is unlocked.");
    elements.resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 900);
}

function exportCsv() {
  if (!state.visibleLeads.length) {
    showToast("Run a search before exporting leads");
    return;
  }

  const rows = [
    ["Business Name", "Category", "Location", "Rating", "Website", "Phone", "Opportunity Score", "Opportunity Status"],
    ...state.visibleLeads.map((item) => [
      item.name,
      item.category,
      item.location,
      item.rating,
      item.website,
      item.phone,
      item.score,
      item.status
    ])
  ];

  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const searchName = state.lastSearch ? `${state.lastSearch.category}-${state.lastSearch.location}` : "leadora-leads";
  anchor.href = url;
  anchor.download = `${searchName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  showToast("CSV export downloaded");
}

function csvCell(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

async function handleSearch(event) {
  event.preventDefault();
  const category = elements.categoryInput.value.trim();
  const locationName = elements.locationInput.value.trim();
  if (!category || !locationName) return;

  if (!state.isPro && state.freeLeadsUsed >= 2) {
    openUpgradeModal();
    return;
  }

  elements.resultsSection.classList.add("is-hidden");
  elements.loadingPanel.classList.remove("is-hidden");
  elements.loadingPanel.scrollIntoView({ behavior: "smooth", block: "center" });

  for (let index = 0; index < loadingMessages.length; index += 1) {
    elements.loadingMessage.textContent = loadingMessages[index];
    elements.loadingProgress.style.width = `${((index + 1) / loadingMessages.length) * 100}%`;
    await wait(560);
  }

  const leads = findLeads(category, locationName);
  state.lastSearch = { category: titleCase(category), location: titleCase(locationName) };
  elements.resultsTitle.textContent = `${titleCase(category)} in ${titleCase(locationName)}`;
  elements.loadingPanel.classList.add("is-hidden");
  elements.resultsSection.classList.remove("is-hidden");
  revealLeads(leads);
  elements.resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function fillExample(value) {
  const [category, locationName] = value.split("|");
  elements.categoryInput.value = category;
  elements.locationInput.value = locationName;
  elements.categoryInput.focus();
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.remove("is-hidden");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => elements.toast.classList.add("is-hidden"), 2400);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function bindEvents() {
  elements.searchForm.addEventListener("submit", handleSearch);
  elements.exportButton.addEventListener("click", exportCsv);
  elements.closeUpgrade.addEventListener("click", closeUpgradeModal);
  elements.goCheckout.addEventListener("click", showCheckout);
  elements.backToApp.addEventListener("click", showApp);
  elements.closeDrawer.addEventListener("click", closeAnalysis);

  elements.checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    unlockPro();
  });

  document.querySelectorAll("[data-example]").forEach((button) => {
    button.addEventListener("click", () => fillExample(button.dataset.example));
  });

  document.querySelectorAll("[data-scroll-search]").forEach((button) => {
    button.addEventListener("click", () => {
      showApp();
      document.querySelector("#lead-search").scrollIntoView({ behavior: "smooth", block: "center" });
      elements.categoryInput.focus();
    });
  });

  document.querySelectorAll("[data-open-upgrade]").forEach((button) => {
    button.addEventListener("click", openUpgradeModal);
  });

  elements.lockedLeads.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    openUpgradeModal();
  });

  elements.upgradeModal.addEventListener("click", (event) => {
    if (event.target === elements.upgradeModal) closeUpgradeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeUpgradeModal();
      closeAnalysis();
    }
  });

  window.addEventListener("hashchange", () => {
    if (location.hash === "#checkout") showCheckout();
  });
}

function init() {
  bindEvents();
  updatePlanUI();
  if (location.hash === "#checkout") showCheckout();
}

init();
