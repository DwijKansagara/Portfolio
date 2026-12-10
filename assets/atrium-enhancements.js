// Scannable Atrium Hub Preview Card, Progress Dock, Synced Nav & Dual-Layer Liquid Cursor
const CATEGORIES = ["AI SYSTEMS", "ML & WEB AUDIO", "3D WEB", "DESKTOP AI"];

function patchHistoryEvents() {
  if (window.__ATRIUM_HISTORY_PATCHED__) return;
  window.__ATRIUM_HISTORY_PATCHED__ = true;
  const origPush = history.pushState.bind(history);
  const origReplace = history.replaceState.bind(history);
  history.pushState = function (...args) {
    const res = origPush(...args);
    window.dispatchEvent(new Event("atrium:route"));
    return res;
  };
  history.replaceState = function (...args) {
    const res = origReplace(...args);
    window.dispatchEvent(new Event("atrium:route"));
    return res;
  };
}

function initLiquidCursor() {
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  const dot = document.createElement("div");
  dot.className = "dk-cursor-dot";
  const ring = document.createElement("div");
  ring.className = "dk-cursor-ring";
  document.body.append(dot, ring);

  let tx = window.innerWidth / 2;
  let ty = window.innerHeight / 2;
  let dx = tx, dy = ty;
  let rx = tx, ry = ty;
  let lastMove = 0;
  let rafId = 0;
  let active = false;

  function step(ts) {
    if (ts - lastMove > 320 && Math.abs(tx - rx) < 0.3 && Math.abs(ty - ry) < 0.3) {
      rafId = 0;
      return;
    }
    const prevRx = rx, prevRy = ry;
    dx += (tx - dx) * 0.22;
    dy += (ty - dy) * 0.22;
    rx += (tx - rx) * 0.11;
    ry += (ty - ry) * 0.11;

    const vx = rx - prevRx;
    const vy = ry - prevRy;
    const speed = Math.min(Math.hypot(vx, vy) * 0.04, 0.35);
    const angle = Math.atan2(vy, vx) * (180 / Math.PI);

    dot.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) rotate(${angle.toFixed(1)}deg) scale(${(1 + speed).toFixed(3)}, ${(1 - speed * 0.45).toFixed(3)})`;
    rafId = requestAnimationFrame(step);
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      lastMove = performance.now();
      if (!active) {
        active = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      const hoverTarget = e.target?.closest(
        "a, button, .dk-phys-folder, .dk-carousel-card, .dk-story-card"
      );
      ring.classList.toggle("dk-cursor-hover", !!hoverTarget);
      if (!rafId) rafId = requestAnimationFrame(step);
    },
    { passive: true }
  );
}

function initEnhancements() {
  initLiquidCursor();

  const api = window.__ATRIUM_API__;
  if (!api) {
    window.setTimeout(initEnhancements, 60);
    return;
  }

  patchHistoryEvents();

  // Top-right synced monochrome PROJECTS | ABOUT bar
  const nav = document.createElement("div");
  nav.className = "dk-hud-nav";
  nav.setAttribute("aria-label", "Primary navigation");

  const btnProjects = document.createElement("button");
  btnProjects.type = "button";
  btnProjects.textContent = "PROJECTS";
  btnProjects.onclick = () => {
    window.dispatchEvent(new Event("atrium:enter-lab"));
    api.goHome();
    render();
  };

  const btnAbout = document.createElement("button");
  btnAbout.type = "button";
  btnAbout.textContent = "ABOUT";
  btnAbout.onclick = () => {
    window.dispatchEvent(new Event("atrium:enter-lab"));
    api.openAbout();
    render();
  };

  nav.append(btnProjects, btnAbout);
  document.body.appendChild(nav);

  // Left quick-jump & progress toward About (Home / only)
  const progressDock = document.createElement("div");
  progressDock.className = "dk-index-progress";
  document.body.appendChild(progressDock);

  // Floating dark-glass project preview card (Home / only)
  const previewCard = document.createElement("aside");
  previewCard.className = "dk-preview-card";
  document.body.appendChild(previewCard);

  // Bottom-center scroll cue (Home / only)
  const scrollCue = document.createElement("button");
  scrollCue.type = "button";
  scrollCue.className = "dk-scroll-cue";
  scrollCue.onclick = () => {
    const idx = api.getIndex();
    if (idx >= api.projects.length - 1) {
      window.dispatchEvent(new Event("atrium:enter-lab"));
      api.openAbout();
    } else {
      api.goProject(idx + 1);
    }
  };
  document.body.appendChild(scrollCue);

  function render() {
    const pathname = window.location.pathname || "/";
    const isAbout =
      pathname.startsWith("/about") || (api.getOpen() && api.getKind() === "about");
    const isHub = pathname === "/" && !api.getOpen();
    const hasLoader = !!document.querySelector(".loader");

    document.body.dataset.dkRoute = isAbout ? "about" : isHub ? "home" : "work";
    window.__ATRIUM_OVERLAY_OPEN__ = isAbout;

    btnProjects.classList.toggle("dk-active", !isAbout);
    btnAbout.classList.toggle("dk-active", isAbout);

    const hideHubWidgets = !isHub || hasLoader;
    previewCard.dataset.hidden = String(hideHubWidgets);
    progressDock.dataset.hidden = String(hideHubWidgets);
    scrollCue.dataset.hidden = String(hideHubWidgets);

    if (hideHubWidgets) return;

    const idx = api.getIndex();
    const project = api.projects[idx];
    const details = api.details[project.id] || {};
    const num = String(idx + 1).padStart(2, "0");
    const total = String(api.projects.length).padStart(2, "0");
    const cat = CATEGORIES[idx] || project.kind || "PROJECT";
    const pct = ((idx + 1) / (api.projects.length + 1)) * 100;

    progressDock.innerHTML = `
      <div class="dk-progress-head">
        <span>Atrium · ${num}/${total}</span>
        <span>${idx === api.projects.length - 1 ? "Next: About" : cat}</span>
      </div>
      <div class="dk-progress-track">
        <div class="dk-progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="dk-quick-dots">
        ${api.projects
          .map(
            (p, i) =>
              `<button type="button" data-idx="${i}" class="${i === idx ? "dk-dot-active" : ""}" title="${p.title}">0${i + 1}</button>`
          )
          .join("")}
      </div>
    `;
    progressDock.querySelectorAll("button[data-idx]").forEach((btn) => {
      btn.onclick = () => api.goProject(Number(btn.dataset.idx));
    });

    const tags = (details.tags || []).slice(0, 4);
    previewCard.innerHTML = `
      <div class="dk-preview-meta">
        <span class="dk-index-badge">${num} / ${total}</span>
        <span class="dk-cat-pill">${cat}</span>
      </div>
      <h2 class="dk-preview-title">${project.title}</h2>
      <p class="dk-preview-desc">${details.line || details.headline || ""}</p>
      <div class="dk-stack-row">
        ${tags.map((t) => `<span class="dk-stack-pill">${t}</span>`).join("")}
      </div>
      <div class="dk-actions-row">
        <button type="button" class="dk-btn-primary" data-open-case>VIEW CASE STUDY →</button>
        ${
          details.live
            ? `<a class="dk-btn-secondary" href="${details.live}" target="_blank" rel="noopener noreferrer">LIVE DEMO ↗</a>`
            : ""
        }
      </div>
    `;
    const openBtn = previewCard.querySelector("[data-open-case]");
    if (openBtn) openBtn.onclick = () => api.openProject(idx);

    scrollCue.textContent =
      idx === api.projects.length - 1
        ? `SCROLL TO ENTER ABOUT · ${num} / ${total} ↓`
        : `SCROLL TO EXPLORE · ${num} / ${total} ↓`;
  }

  api.subscribe(render);
  window.addEventListener("popstate", render);
  window.addEventListener("atrium:route", render);
  const obs = new MutationObserver(render);
  obs.observe(document.getElementById("root") || document.body, {
    childList: true,
    subtree: true,
  });
  render();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initEnhancements);
} else {
  initEnhancements();
}
