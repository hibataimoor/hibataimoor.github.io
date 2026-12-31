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

// 1. General Info
SITE_DATA.general.forEach((item) => {
  const card = el("article", "panel");
  card.append(el("h3", "", item.title));
  item.rows.forEach((r) => {
    const row = el("div", "kv-row");
    row.append(el("span", "kv-k", r.k), el("span", "kv-v", r.v));
    card.append(row);
  });
  $("#general-grid").append(card);
});

// 2. School History
SITE_DATA.history.forEach((h) => {
  const box = el("article", "panel");
  box.append(el("p", "meta", h.period), el("h3", "", h.school), el("p", "", h.detail));
  $("#history-list").append(box);
});

// 3. Academics & Testing
SITE_DATA.academics.forEach((block) => {
  const box = el("article", "panel acad-sub");
  box.append(el("h3", "", block.title), el("p", "meta", block.meta));
  if (block.highlights) {
    const strip = el("div", "score-strip");
    block.highlights.forEach((s) => {
      const sb = el("div", "score-box");
      sb.append(el("span", "num", s.num), el("span", "lbl", s.lbl));
      strip.append(sb);
    });
    box.append(strip);
  }
  if (block.groups) {
    block.groups.forEach((g) => {
      box.append(el("h4", "", g.heading));
      const ul = el("ul");
      g.items.forEach((item) => ul.append(el("li", "", item)));
      box.append(ul);
    });
  }
  $("#academics-wrap").append(box);
});

// 4. Projects (compact card + centered box modal)
const modal = $("#detail-modal");
const closeBtn = $("#modal-close");

function openProjectModal(p) {
  $("#modal-meta").textContent = p.meta;
  $("#modal-title").textContent = p.title;
  $("#modal-summary").textContent = p.summary;

  const specs = $("#modal-specs");
  specs.replaceChildren();
  (p.specs || []).forEach((s) => {
    const row = el("div", "kv-row");
    row.append(el("span", "kv-k", s.k), el("span", "kv-v", s.v));
    specs.append(row);
  });

  const links = $("#modal-links");
  links.replaceChildren();
  (p.links || []).forEach((l) => {
    const a = el("a", "btn-ghost", l.label);
    a.href = l.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    links.append(a);
  });

  if (typeof modal.showModal === "function") {
    if (!modal.open) modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
}

function closeProjectModal() {
  if (typeof modal.close === "function" && modal.open) {
    modal.close();
  } else {
    modal.removeAttribute("open");
  }
}

closeBtn.addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});

SITE_DATA.projects.forEach((p) => {
  const card = el("button", "proj-card");
  card.type = "button";
  card.append(
    el("p", "meta", p.meta),
    el("h3", "", p.title),
    el("p", "", p.short),
    el("span", "proj-open", "View details →")
  );
  card.addEventListener("click", () => openProjectModal(p));
  $("#projects-grid").append(card);
});

// Clean toggle boxes (no triangles; clicking the box toggles its content)
function buildToggleBox(item, container) {
  const box = el("article", "toggle-box");
  box.tabIndex = 0;
  box.setAttribute("role", "button");
  box.setAttribute("aria-expanded", "false");

  const head = el("div", "toggle-head");
  const left = el("div");
  left.append(el("p", "meta", item.meta), el("h3", "", item.title));
  const indicator = el("span", "toggle-indicator", "Open");
  head.append(left, indicator);

  const body = el("p", "toggle-body", item.body);
  body.hidden = true;

  function toggleState() {
    const expanded = !body.hidden;
    body.hidden = expanded;
    box.classList.toggle("is-open", !expanded);
    box.setAttribute("aria-expanded", String(!expanded));
    indicator.textContent = expanded ? "Open" : "Close";
  }

  box.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    toggleState();
  });

  box.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleState();
    }
  });

  box.append(head, body);
  container.append(box);
}

// 5. Patent & Book
SITE_DATA.patentBook.forEach((item) => buildToggleBox(item, $("#patent-book-grid")));

// 6. Clubs
SITE_DATA.clubs.forEach((item) => buildToggleBox(item, $("#clubs-list")));

// 7. Volunteering & Teaching (timeline rows)
SITE_DATA.teaching.forEach((item) => {
  const row = el("article", "tl-item");
  row.append(el("p", "meta", item.meta), el("h3", "", item.title), el("p", "", item.summary));
  $("#teaching-list").append(row);
});

// 8. Summer Programs & Camps (3-column compact cards)
SITE_DATA.programs.forEach((item) => {
  const card = el("article", "prog-card");
  card.append(el("p", "meta", item.meta), el("h3", "", item.title), el("p", "", item.summary));
  $("#programs-grid").append(card);
});

// 9. Honors & Distinctions (stat strip + numbered rows)
SITE_DATA.honorsStats.forEach((s) => {
  const box = el("div", "stat-card");
  box.append(el("div", "big", s.big), el("div", "label", s.label));
  $("#honors-stats").append(box);
});

SITE_DATA.honors.forEach((h, i) => {
  const row = el("div", "honor-row");
  const num = String(i + 1).padStart(2, "0");
  const textWrap = el("div", "honor-text");
  textWrap.append(el("strong", "", h.title), document.createTextNode(" — " + h.detail));
  if (h.link) {
    const a = el("a", "honor-link", h.link.label);
    a.href = h.link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    textWrap.append(a);
  }
  row.append(el("span", "honor-idx", num), el("span", "honor-year", h.year), textWrap);
  $("#honors-list").append(row);
});

// Active nav highlight while scrolling
const navLinks = [...document.querySelectorAll("nav a[href^='#']")];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if (sections.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
      });
    },
    { rootMargin: "-25% 0px -65% 0px" }
  );
  sections.forEach((sec) => observer.observe(sec));
}
