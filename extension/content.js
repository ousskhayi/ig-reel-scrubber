(() => {
  "use strict";

  const settings = { enabled: true, showTime: true, keys: true, step: 5 };
  let video = null;      // video the bar is bound to
  let dragging = false;
  let wasPlaying = false;
  let hoverPct = null;
  let lastPick = 0;

  // ---------- UI ----------
  const root = document.createElement("div");
  root.id = "irs-root";
  root.innerHTML =
    '<div class="irs-track"><div class="irs-buffer"></div><div class="irs-fill"></div></div>' +
    '<div class="irs-thumb"></div><div class="irs-bubble"></div>';
  const fill = root.querySelector(".irs-fill");
  const buffer = root.querySelector(".irs-buffer");
  const thumb = root.querySelector(".irs-thumb");
  const bubble = root.querySelector(".irs-bubble");
  document.documentElement.appendChild(root);

  const fmt = (s) => {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return m + ":" + String(sec).padStart(2, "0");
  };

  // ---------- pick the video in focus ----------
  function pickVideo() {
    const vh = window.innerHeight, vw = window.innerWidth;
    let best = null, bestScore = 0;
    for (const v of document.querySelectorAll("video")) {
      const r = v.getBoundingClientRect();
      if (r.width < 120 || r.height < 120) continue;
      const w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0));
      const h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      let score = w * h;
      if (!v.paused) score *= 2; // prefer the one actually playing
      if (score > bestScore) { bestScore = score; best = v; }
    }
    return best;
  }

  // ---------- render loop ----------
  function render() {
    requestAnimationFrame(render);
    if (!settings.enabled) { root.classList.remove("irs-show"); return; }

    const now = performance.now();
    if (!dragging && (now - lastPick > 250 || !video || !video.isConnected)) {
      video = pickVideo();
      lastPick = now;
    }

    const d = video && video.duration;
    if (!video || !isFinite(d) || d <= 0) { root.classList.remove("irs-show"); return; }

    const r = video.getBoundingClientRect();
    if (r.bottom < 40 || r.top > window.innerHeight) { root.classList.remove("irs-show"); return; }

    const pad = 12;
    const bottom = Math.min(r.bottom, window.innerHeight);
    root.style.left = r.left + pad + "px";
    root.style.width = Math.max(0, r.width - pad * 2) + "px";
    root.style.top = bottom - 28 - 4 + "px";
    root.classList.add("irs-show");
    root.classList.toggle("irs-notime", !settings.showTime);

    const pct = (video.currentTime / d) * 100;
    fill.style.width = pct + "%";
    thumb.style.left = pct + "%";

    const b = video.buffered;
    let bEnd = 0;
    for (let i = 0; i < b.length; i++) {
      if (b.start(i) <= video.currentTime + 0.5) bEnd = Math.max(bEnd, b.end(i));
    }
    buffer.style.width = (bEnd / d) * 100 + "%";

    const showPct = dragging ? pct : hoverPct ?? pct;
    bubble.style.left = Math.min(Math.max(showPct, 6), 94) + "%";
    bubble.textContent = dragging
      ? fmt(video.currentTime) + " / " + fmt(d)
      : fmt((showPct / 100) * d) + " / " + fmt(d);
  }
  requestAnimationFrame(render);

  // ---------- scrubbing ----------
  const pctFromEvent = (e) => {
    const r = root.getBoundingClientRect();
    return Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
  };
  const block = (e) => { e.stopPropagation(); e.preventDefault(); };

  root.addEventListener("pointerdown", (e) => {
    if (!video || e.button !== 0) return;
    block(e);
    dragging = true;
    wasPlaying = !video.paused;
    video.pause();
    root.setPointerCapture(e.pointerId);
    root.classList.add("irs-drag");
    video.currentTime = pctFromEvent(e) * video.duration;
  });

  root.addEventListener("pointermove", (e) => {
    if (!video) return;
    const p = pctFromEvent(e);
    hoverPct = p * 100;
    if (dragging) { block(e); video.currentTime = p * video.duration; }
  });

  const end = (e) => {
    if (!dragging) return;
    block(e);
    dragging = false;
    root.classList.remove("irs-drag");
    if (wasPlaying && video) video.play().catch(() => {});
  };
  root.addEventListener("pointerup", end);
  root.addEventListener("pointercancel", end);
  root.addEventListener("pointerleave", () => { if (!dragging) hoverPct = null; });

  // Stop IG from treating bar clicks as play/pause or opening the post
  for (const t of ["click", "dblclick", "mousedown", "mouseup", "touchstart"]) {
    root.addEventListener(t, (e) => e.stopPropagation());
  }

  // ---------- keyboard: ← / → seek ----------
  window.addEventListener("keydown", (e) => {
    if (!settings.enabled || !settings.keys || !video) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const el = document.activeElement;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    e.stopPropagation();
    const delta = (e.key === "ArrowRight" ? 1 : -1) * settings.step;
    video.currentTime = Math.min(Math.max(video.currentTime + delta, 0), video.duration || 0);
  }, true);

  // ---------- settings ----------
  chrome.storage.sync.get(settings, (s) => Object.assign(settings, s));
  chrome.storage.onChanged.addListener((changes) => {
    for (const k in changes) settings[k] = changes[k].newValue;
  });
})();
