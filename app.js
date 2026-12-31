const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};

const gate = $("#gate");
const portfolio = $("#portfolio");
const form = $("#login-form");
const errorEl = $("#gate-error");
const lockBtn = $("#lock-btn");

function setUnlocked(unlocked) {
  gate.hidden = unlocked;
  portfolio.hidden = !unlocked;
  try {
    sessionStorage.setItem("archive_auth", unlocked ? "1" : "0");
  } catch (_) {}
}

let alreadyAuthed = false;
try {
  alreadyAuthed = sessionStorage.getItem("archive_auth") === "1";
} catch (_) {}
setUnlocked(alreadyAuthed);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const u = $("#username").value.trim();
  const p = $("#password").value;
  const match = ACCESS_USERS.some((entry) => entry.user === u && entry.pass === p);
  if (match) {
    errorEl.textContent = "";
    $("#password").value = "";
    setUnlocked(true);
  } else {
    errorEl.textContent = "Invalid username or password.";
  }
});

lockBtn.addEventListener("click", () => {
  setUnlocked(false);
  $("#username").focus();
});

function renderCardGrid(targetId, items) {
  const host = $(targetId);
  items.forEach((item) => {
    const card = el("article", "panel");
    card.append(el("h3", "", item.title));
    if (item.meta) card.append(el("p", "meta", item.meta));
    if (item.summary) card.append(el("p", "", item.summary));
    if (item.rows) {
      item.rows.forEach((r) => {
        const row = el("div", "kv-row");
        row.append(el("span", "kv-k", r.k), el("span", "kv-v", r.v));
        card.append(row);
      });
    }
    host.append(card);
  });
}

// 1. General Info
renderCardGrid("#general-grid", SITE_DATA.general);

// 2. School History
SITE_DATA.history.forEach((h) => {
  const box = el("article", "panel");
  box.append(el("p", "meta", h.period), el("h3", "", h.school), el("p", "", h.detail));
  $("#history-list").append(box);
});

// 3. Academics & Testing
SITE_DATA.academics.forEach((block) => {
  const box = el("article", "panel");
  box.append(el("h3", "", block.title), el("p", "meta", block.meta));
  const ul = el("ul");
  block.bullets.forEach((b) => ul.append(el("li", "", b)));
  box.append(ul);
  $("#academics-wrap").append(box);
});

// 4 - 8. Projects, Patent & Book, Clubs, Teaching, Summer Programs
renderCardGrid("#projects-grid", SITE_DATA.projects);
renderCardGrid("#patent-book-grid", SITE_DATA.patentBook);
renderCardGrid("#clubs-grid", SITE_DATA.clubs);
renderCardGrid("#teaching-grid", SITE_DATA.teaching);
renderCardGrid("#programs-grid", SITE_DATA.programs);

// 9. Honors & Distinctions
SITE_DATA.honors.forEach((h) => {
  $("#honors-list").append(el("div", "honor-item", h));
});
