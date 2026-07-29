/* ══════════════════════════════════════════
   DATA (placeholder — no API calls, per spec)
   ══════════════════════════════════════════ */
const compounds = [
  { name: "Nexavir-C", id: "HX-2201", phase: "Phase III", status: "Ongoing", researcher: "Dr. L. Marchetti",
    mechanism: "Selective inhibition of viral RNA polymerase.", dosage: "Oral tablet, 200mg",
    description: "An antiviral candidate targeting replication in enveloped RNA viruses, currently in a multi-site Phase III efficacy trial." },
  { name: "Calmryn", id: "HX-1187", phase: "Phase II", status: "Ongoing", researcher: "Dr. S. Okoye",
    mechanism: "Partial agonist at GABA-A receptor subunits.", dosage: "Oral capsule, 50mg",
    description: "An anxiolytic compound designed to reduce sedation side effects common in earlier-generation treatments." },
  { name: "Ferroquin", id: "HX-0932", phase: "Completed", status: "Completed", researcher: "Dr. M. Haddad",
    mechanism: "Chelates excess iron in hepatic tissue.", dosage: "Oral solution, 10mg/mL",
    description: "An iron-chelation therapy for transfusion-dependent patients; completed Phase III with approval submitted." },
  { name: "Vasotide", id: "HX-2044", phase: "Phase I", status: "Ongoing", researcher: "Dr. L. Marchetti",
    mechanism: "ACE-pathway modulation to reduce vascular resistance.", dosage: "Subcutaneous injection, 5mg/mL",
    description: "Early-phase cardiovascular candidate under first-in-human dosing and safety monitoring." },
  { name: "Bronchalex", id: "HX-1765", phase: "Phase III", status: "Suspended", researcher: "Dr. R. Tanaka",
    mechanism: "Bronchodilation via beta-2 adrenergic stimulation.", dosage: "Inhaled aerosol, 90mcg/dose",
    description: "Respiratory candidate paused pending review of an unexpected adverse event signal in interim analysis." },
  { name: "Neurolast", id: "HX-2288", phase: "Phase II", status: "Ongoing", researcher: "Dr. S. Okoye",
    mechanism: "Modulates NMDA receptor activity in cortical neurons.", dosage: "Oral tablet, 25mg",
    description: "Neuroprotective compound being evaluated for slowing early-stage cognitive decline." },
  { name: "Dermaclyne", id: "HX-0871", phase: "Completed", status: "Completed", researcher: "Dr. M. Haddad",
    mechanism: "Topical JAK-inhibition to reduce local inflammation.", dosage: "Topical cream, 1%",
    description: "Dermatological anti-inflammatory; completed trials and is under regulatory review for approval." },
  { name: "Oncofera", id: "HX-2350", phase: "Phase I", status: "Ongoing", researcher: "Dr. R. Tanaka",
    mechanism: "Targets tyrosine kinase overexpression in tumor cells.", dosage: "IV infusion, 100mg/vial",
    description: "Oncology candidate in dose-escalation study across three solid tumor types." },
  { name: "Glycemend", id: "HX-1502", phase: "Phase III", status: "Ongoing", researcher: "Dr. L. Marchetti",
    mechanism: "GLP-1 receptor agonism to regulate insulin secretion.", dosage: "Subcutaneous injection, 2mg/week",
    description: "Metabolic candidate in a large comparative efficacy trial against standard-of-care therapy." },
];

const phaseBadgeClass = {
  "Phase I": "badge-phase-i",
  "Phase II": "badge-phase-ii",
  "Phase III": "badge-phase-iii",
  "Completed": "badge-completed",
};

const statusClass = {
  "Ongoing": "status-ongoing",
  "Completed": "status-completed",
  "Suspended": "status-suspended",
};

/* ══════════════════════════════════════════
   RENDER TABLE
   ══════════════════════════════════════════ */
const pipelineBody = document.getElementById("pipelineBody");
const noResults = document.getElementById("noResults");

function renderTable(rows) {
  pipelineBody.innerHTML = "";

  rows.forEach((c) => {
    const tr = document.createElement("tr");
    tr.tabIndex = 0;
    tr.setAttribute("role", "button");
    tr.setAttribute("aria-label", `View details for ${c.name}`);
    tr.innerHTML = `
      <td>${c.name}</td>
      <td class="compound-id">${c.id}</td>
      <td><span class="badge ${phaseBadgeClass[c.phase]}">${c.phase}</span></td>
      <td class="${statusClass[c.status]}">${c.status}</td>
      <td>${c.researcher}</td>
    `;
    tr.addEventListener("click", () => openModal(c));
    tr.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(c);
      }
    });
    pipelineBody.appendChild(tr);
  });

  noResults.hidden = rows.length > 0;
}

/* ══════════════════════════════════════════
   SEARCH + PHASE FILTER (combined)
   ══════════════════════════════════════════ */
const searchInput = document.getElementById("searchInput");
const filterTabs = document.querySelectorAll(".filter-tab");
let activePhase = "all";

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = compounds.filter((c) => {
    const matchesPhase = activePhase === "all" || c.phase === activePhase;
    const matchesQuery =
      !query ||
      c.name.toLowerCase().includes(query) ||
      c.id.toLowerCase().includes(query) ||
      c.researcher.toLowerCase().includes(query);
    return matchesPhase && matchesQuery;
  });

  renderTable(filtered);
}

searchInput.addEventListener("input", applyFilters);

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    activePhase = tab.dataset.phase;
    applyFilters();
  });
});

/* ══════════════════════════════════════════
   MODAL
   ══════════════════════════════════════════ */
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
let lastFocusedElement = null;

function openModal(c) {
  lastFocusedElement = document.activeElement;

  document.getElementById("modalCompoundId").textContent = c.id;
  document.getElementById("modalTitle").textContent = c.name;
  document.getElementById("modalPhaseBadge").textContent = c.phase;
  document.getElementById("modalPhaseBadge").className = `badge ${phaseBadgeClass[c.phase]}`;
  document.getElementById("modalStatusBadge").textContent = c.status;
  document.getElementById("modalStatusBadge").className = `badge ${statusClass[c.status]}`;
  document.getElementById("modalMechanism").textContent = c.mechanism;
  document.getElementById("modalDosage").textContent = c.dosage;
  document.getElementById("modalResearcher").textContent = c.researcher;
  document.getElementById("modalDescription").textContent = c.description;

  modalBackdrop.hidden = false;
  modalClose.focus();
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalBackdrop.hidden) closeModal();
});

// simple focus trap inside modal
document.getElementById("modal").addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const focusable = e.currentTarget.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

/* ══════════════════════════════════════════
   SIDEBAR (mobile hamburger)
   ══════════════════════════════════════════ */
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");

function toggleSidebar(open) {
  sidebar.classList.toggle("is-open", open);
  sidebarBackdrop.classList.toggle("is-open", open);
  sidebarToggle.setAttribute("aria-expanded", String(open));
}

sidebarToggle.addEventListener("click", () => {
  toggleSidebar(!sidebar.classList.contains("is-open"));
});
sidebarBackdrop.addEventListener("click", () => toggleSidebar(false));

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("is-active"));
    link.classList.add("is-active");
    toggleSidebar(false);
  });
});

/* ══════════════════════════════════════════
   THEME TOGGLE (persisted)
   ══════════════════════════════════════════ */
const themeToggle = document.getElementById("themeToggle");
const STORAGE_KEY = "helix-dashboard-theme";

function setTheme(isDark) {
  document.body.classList.toggle("theme-dark", isDark);
  document.body.classList.toggle("theme-light", !isDark);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
}

themeToggle.addEventListener("click", () => {
  setTheme(!document.body.classList.contains("theme-dark"));
});

(function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(saved ? saved === "dark" : prefersDark);
})();

/* ══════════════════════════════════════════
   KPI PROGRESS BAR ANIMATION
   ══════════════════════════════════════════ */
document.querySelectorAll(".kpi-progress-fill").forEach((el) => {
  el.style.setProperty("--w", `${el.dataset.target}%`);
});

/* ══════════════════════════════════════════
   DONUT CHART (pure CSS conic-gradient, no library)
   ══════════════════════════════════════════ */
function renderDonut() {
  const counts = { "Phase I": 0, "Phase II": 0, "Phase III": 0, "Completed": 0 };
  compounds.forEach((c) => { if (counts[c.phase] !== undefined) counts[c.phase]++; });

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const colors = { "Phase I": "#97590F", "Phase II": "#1D4E89", "Phase III": "var(--green)", "Completed": "#5A3E9B" };

  let cumulative = 0;
  const donut = document.getElementById("phaseDonut");
  const segments = ["Phase III", "Phase II", "Phase I", "Completed"]; // order matches CSS var stops
  const pct = {};
  segments.forEach((seg) => {
    cumulative += (counts[seg] / total) * 100;
    pct[seg] = cumulative;
  });
  donut.style.setProperty("--p1", `${pct["Phase III"]}%`);
  donut.style.setProperty("--p2", `${pct["Phase II"]}%`);
  donut.style.setProperty("--p3", `${pct["Phase I"]}%`);

  const legend = document.getElementById("donutLegend");
  legend.innerHTML = Object.keys(counts).map((phase) => `
    <li>
      <span class="legend-dot" style="background:${colors[phase]}"></span>
      ${phase} — ${counts[phase]}
    </li>
  `).join("");
}

/* ══════════════════════════════════════════
   INIT
   ══════════════════════════════════════════ */
renderTable(compounds);
renderDonut();
