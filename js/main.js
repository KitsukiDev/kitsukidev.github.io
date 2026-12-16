// Notification flottante en bas de page
const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
}

// Copie de l'identifiant Discord
const discordId = "kitsxki_";
for (const button of document.querySelectorAll("button.discord")) {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(discordId);
      showToast("Discord username copied");
    } catch (err) {
      console.error(err);
      showToast("Copy failed, username: " + discordId);
    }
  });
}

// ===== Réalisations : onglets par catégorie =====
const work = document.getElementById("work");
const tabs = [...work.querySelectorAll('[role="tab"]')];
const panels = [...work.querySelectorAll(".cat")];
const cards = [...work.querySelectorAll("article.card")];
const tabsBar = work.querySelector(".tabs");
const filterBox = work.querySelector(".filter");
let currentTab = tabs[0];

for (const tab of tabs) {
  const panel = document.getElementById(tab.getAttribute("aria-controls"));
  tab.querySelector(".n").textContent = String(
    panel.querySelectorAll("article.card").length,
  );
  tab.addEventListener("click", () => selectTab(tab));
}

function selectTab(tab) {
  const from = tabs.indexOf(currentTab);
  const to = tabs.indexOf(tab);
  currentTab = tab;
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
  }
  for (const panel of panels) {
    const on = panel.id === tab.getAttribute("aria-controls");
    panel.hidden = !on;
    panel.classList.remove("enter-left", "enter-right");
    if (on && from !== to) {
      // Le panneau arrive du côté de l'onglet choisi
      void panel.offsetWidth;
      panel.classList.add(to > from ? "enter-right" : "enter-left");
    }
  }
  tab.scrollIntoView({ block: "nearest", inline: "nearest" });
}

// Flèches gauche/droite entre les onglets
tabsBar.addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  const next =
    tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
  next.focus();
  selectTab(next);
});

// ===== Compétences : chaque technologie filtre les réalisations =====
const chips = [...document.querySelectorAll(".chip")];
const tagsOf = (card) =>
  [...card.querySelectorAll(".tags span")].map((t) => t.textContent.trim());
const matches = (card, chip) => {
  const wanted = chip.dataset.tags.split("|").filter(Boolean);
  return tagsOf(card).some((t) => wanted.includes(t));
};

for (const chip of chips) {
  const n = cards.filter((card) => matches(card, chip)).length;
  chip.querySelector(".n").textContent = n ? String(n) : "";
  if (!n) {
    // Technologie maîtrisée, mais sans projet présenté ici
    chip.disabled = true;
    chip.title = "No project on this page uses it yet";
    chip.removeAttribute("aria-pressed");
    continue;
  }
  chip.addEventListener("click", () => {
    if (chip.getAttribute("aria-pressed") === "true") clearFilter();
    else applyFilter(chip);
  });
}

function applyFilter(chip) {
  for (const c of chips) {
    if (!c.disabled) c.setAttribute("aria-pressed", String(c === chip));
  }
  let shown = 0;
  for (const card of cards) {
    const ok = matches(card, chip);
    card.hidden = !ok;
    if (ok) shown++;
  }
  for (const panel of panels) {
    panel.classList.remove("enter-left", "enter-right");
    panel.hidden = !panel.querySelector("article.card:not([hidden])");
  }
  const name = chip.querySelector(".name").textContent;
  filterBox.querySelector("span").textContent =
    shown === 1 ? `1 project uses ${name}` : `${shown} projects use ${name}`;
  work.classList.add("filtering");
  tabsBar.hidden = true;
  filterBox.hidden = false;
  // Sur mobile, les réalisations sont sous les compétences : on y descend
  if (window.matchMedia("(max-width: 899px)").matches) {
    work.scrollIntoView();
  }
}

function clearFilter() {
  for (const c of chips) {
    if (!c.disabled) c.setAttribute("aria-pressed", "false");
  }
  for (const card of cards) card.hidden = false;
  work.classList.remove("filtering");
  tabsBar.hidden = false;
  filterBox.hidden = true;
  selectTab(currentTab);
}

filterBox.querySelector("button").addEventListener("click", clearFilter);
