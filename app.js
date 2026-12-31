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
  if (unlocked) {
    requestAnimationFrame(() => revealVisibleItems());
  }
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
  const card = el("article", "panel reveal");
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
  const box = el("article", "panel reveal");
  box.append(el("p", "meta", h.period), el("h3", "", h.school), el("p", "", h.detail));
  $("#history-list").append(box);
});

// 3. Academics & Testing
SITE_DATA.academics.forEach((block) => {
  const box = el("article", "panel acad-sub reveal");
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

// 4. Projects (compact card + slow smooth modal)
const modal = $("#detail-modal");
const closeBtn = $("#modal-close");
let closingTimer = null;

function openProjectModal(p) {
  if (closingTimer) {
    clearTimeout(closingTimer);
    closingTimer = null;
  }
  modal.classList.remove("is-closing");
  modal.classList.add("is-opening");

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

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      modal.classList.remove("is-opening");
    });
  });
}

function finishCloseModal() {
  modal.classList.remove("is-closing", "is-opening");
  if (typeof modal.close === "function" && modal.open) {
    modal.close();
  } else {
    modal.removeAttribute("open");
  }
}

function closeProjectModal() {
  if (!modal.open && !modal.hasAttribute("open")) return;
  modal.classList.remove("is-opening");
  modal.classList.add("is-closing");
  closingTimer = setTimeout(() => {
    closingTimer = null;
    finishCloseModal();
  }, 440);
}

closeBtn.addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
modal.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeProjectModal();
});

SITE_DATA.projects.forEach((p) => {
  const card = el("button", "proj-card reveal");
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

// Smooth drawer helper for Patent & Book + Clubs
function bindSmoothDrawer(drawer) {
  const summary = drawer.querySelector("summary");
  let closeDrawerTimer = null;

  summary.addEventListener("click", (e) => {
    e.preventDefault();
    if (closeDrawerTimer) {
      clearTimeout(closeDrawerTimer);
      closeDrawerTimer = null;
    }

    if (!drawer.open) {
      drawer.open = true;
      drawer.classList.remove("is-open");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          drawer.classList.add("is-open");
        });
      });
    } else {
      drawer.classList.remove("is-open");
      closeDrawerTimer = setTimeout(() => {
        closeDrawerTimer = null;
        drawer.open = false;
      }, 460);
    }
  });
}

// 5. Patent & Book (smooth expandable drawers)
SITE_DATA.patentBook.forEach((item) => {
  const d = el("details", "drawer reveal");
  const s = el("summary");
  const left = el("div");
  left.append(el("p", "meta", item.meta), el("h3", "", item.title));
  s.append(left, el("span", "drawer-toggle"));
  d.append(s, el("p", "drawer-body", item.body));
  bindSmoothDrawer(d);
  $("#patent-book-grid").append(d);
});

// 6. Clubs (smooth expandable drawers)
SITE_DATA.clubs.forEach((item) => {
  const d = el("details", "drawer reveal");
  const s = el("summary");
  const left = el("div");
  left.append(el("p", "meta", item.meta), el("h3", "", item.title));
  s.append(left, el("span", "drawer-toggle"));
  d.append(s, el("p", "drawer-body", item.body));
  bindSmoothDrawer(d);
  $("#clubs-list").append(d);
});

// 7. Volunteering & Teaching (timeline rows)
SITE_DATA.teaching.forEach((item) => {
  const row = el("article", "tl-item reveal");
  row.append(el("p", "meta", item.meta), el("h3", "", item.title), el("p", "", item.summary));
  $("#teaching-list").append(row);
});

// 8. Summer Programs & Camps (3-column compact cards)
SITE_DATA.programs.forEach((item) => {
  const card = el("article", "prog-card reveal");
  card.append(el("p", "meta", item.meta), el("h3", "", item.title), el("p", "", item.summary));
  $("#programs-grid").append(card);
});

// 9. Honors & Distinctions (stat strip + numbered rows)
SITE_DATA.honorsStats.forEach((s) => {
  const box = el("div", "stat-card reveal");
  box.append(el("div", "big", s.big), el("div", "label", s.label));
  $("#honors-stats").append(box);
});

SITE_DATA.honors.forEach((h, i) => {
  const row = el("div", "honor-row reveal");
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

// Smooth scroll reveal for cards/rows
const revealEls = [...document.querySelectorAll(".reveal")];

function revealVisibleItems() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  revealEls.forEach((node) => {
    const rect = node.getBoundingClientRect();
    if (rect.top < vh * 0.96) {
      node.classList.add("is-revealed");
    }
  });
}

if (revealEls.length) {
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );
    revealEls.forEach((node) => revealObserver.observe(node));
  }
  window.addEventListener("scroll", revealVisibleItems, { passive: true });
  setTimeout(revealVisibleItems, 80);
}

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
