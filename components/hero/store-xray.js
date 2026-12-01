/**
 * Store X-Ray: hero visual for "Mateusz Turowski x Rigby".
 * Concept: the visitor sees an ordinary storefront grid ("Widok klienta").
 * A diagnostic lens reveals the data layer underneath ("Widok danych"):
 * margin eaten by promotions, products missing from search results, an unused channel.
 * Pure Canvas 2D, no dependencies, ~8 KB minified. Pauses off-screen and in hidden tabs,
 * honours prefers-reduced-motion (renders one static frame).
 *
 * Usage: const destroy = createStoreXRay(canvasElement, { colors?, font?, onDiscover?(count, kinds) })
 * onDiscover fires when the visitor uncovers a new cause (promo, search, star); count reaches 3 when all are found.
 */
export function createStoreXRay(canvas, opts = {}) {
  const C = Object.assign({
    bg: "#0b0b0c",
    card: "#141416",
    cardLine: "#26262b",
    muted: "#4a4a52",
    text: "#e9e9ec",
    sub: "#8b8b94",
    accent: "#f2d16b",   // lens / highlights (Rigby yellow)
    good: "#4cc38a",
    warn: "#f2a33a",
    bad: "#ef5b5b",
    grid: "rgba(242,209,107,0.07)",
  }, opts.colors || {});
  const FONT = opts.font || getComputedStyle(canvas).fontFamily || "system-ui, sans-serif";
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- fictional store "Lumino" (lamps). Labels only, no fake numbers. ----
  const NAMES = ["Nero 40", "Arco", "Lino", "Vela", "Opal", "Nero 60", "Kinkiet Aqua", "Pendo", "Sola", "Mira", "Trio", "Luna"];
  // status: ok | promo (margin eaten) | search (0 results) | star (top seller)
  const STATUS = ["search", "ok", "promo", "star", "ok", "search", "search", "promo", "ok", "promo", "star", "ok"];
  const TAG = {
    ok: { t: "MARŻA OK", c: () => C.good },
    promo: { t: "PROMOCJA ZJADA MARŻĘ", c: () => C.bad },
    search: { t: "0 WYNIKÓW W WYSZUKIWARCE", c: () => C.warn },
    star: { t: "BESTSELLER", c: () => C.good },
  };
  const INSIGHT = {
    ok: "Produkt zarabia. Zostawiamy.",
    promo: "Rabat większy niż marża. Próg marży w promocjach.",
    search: "Jest w ofercie, ale wyszukiwarka go nie widzi. Synonimy i filtry.",
    star: "Rośnie organicznie. Kandydat do feedu Allegro.",
  };

  let narrow = false, found = new Set(), gridTop = 44, gridBottom = 200;
  let W = 0, H = 0, dpr = 1, cols = 4, rows = 3, cards = [];
  let lens = { x: 0, y: 0, tx: 0, ty: 0, r: 90 };
  let pointer = null, t0 = performance.now(), raf = 0, visible = true, running = false;
  let hover = -1, hoverSince = 0;

  function layout() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(280, rect.width); H = Math.max(240, rect.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    narrow = W < 480;
    cols = narrow ? 2 : 4; rows = 3;
    const pad = Math.max(16, W * 0.04), top = 44, bottom = narrow ? 104 : 64, gap = Math.max(10, W * 0.018);
    const cw = (W - pad * 2 - gap * (cols - 1)) / cols;
    const ch = (H - top - bottom - gap * (rows - 1)) / rows;
    cards = [];
    for (let i = 0; i < cols * rows; i++) {
      const c = i % cols, r = Math.floor(i / cols);
      cards.push({ i, x: pad + c * (cw + gap), y: top + r * (ch + gap), w: cw, h: ch, name: NAMES[i % NAMES.length], st: STATUS[i % STATUS.length], seed: i * 1.7 });
    }
    gridTop = top; gridBottom = H - bottom;
    lens.r = Math.max(58, Math.min(110, Math.min(W, H) * 0.2));
    if (!lens.x) { lens.x = W * 0.3; lens.y = H * 0.45; }
  }

  // ---------- drawing helpers ----------
  function rr(x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function lamp(cx, cy, s, stroke, fill, kind) {
    ctx.save(); ctx.strokeStyle = stroke; ctx.fillStyle = fill; ctx.lineWidth = Math.max(1.2, s * 0.06);
    ctx.beginPath(); ctx.moveTo(cx, cy - s * 0.9); ctx.lineTo(cx, cy - s * 0.25); ctx.stroke();
    ctx.beginPath();
    if (kind % 3 === 0) { ctx.moveTo(cx - s * 0.55, cy + s * 0.25); ctx.quadraticCurveTo(cx, cy - s * 0.55, cx + s * 0.55, cy + s * 0.25); ctx.closePath(); }
    else if (kind % 3 === 1) { ctx.moveTo(cx - s * 0.35, cy - s * 0.25); ctx.lineTo(cx + s * 0.35, cy - s * 0.25); ctx.lineTo(cx + s * 0.6, cy + s * 0.3); ctx.lineTo(cx - s * 0.6, cy + s * 0.3); ctx.closePath(); }
    else { ctx.arc(cx, cy + s * 0.05, s * 0.38, 0, Math.PI * 2); }
    ctx.fill(); ctx.stroke(); ctx.restore();
  }

  function drawSurface(t) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    ctx.font = `600 11px ${FONT}`; ctx.fillStyle = C.sub; ctx.textBaseline = "middle";
    ctx.fillText("LUMINO.PL  ·  WIDOK KLIENTA", 18, 22);
    for (const k of cards) {
      const fy = Math.sin(t * 0.0009 + k.seed) * 1.5;
      rr(k.x, k.y + fy, k.w, k.h, 12); ctx.fillStyle = C.card; ctx.fill();
      ctx.strokeStyle = C.cardLine; ctx.lineWidth = 1; ctx.stroke();
      const s = Math.min(k.w, k.h) * 0.22;
      lamp(k.x + k.w / 2, k.y + fy + k.h * 0.4, s, C.muted, "#1d1d21", k.i);
      ctx.fillStyle = C.text; ctx.font = `600 ${Math.max(10, Math.min(13, k.w * 0.08))}px ${FONT}`; ctx.textBaseline = "alphabetic";
      ctx.fillText(k.name, k.x + 12, k.y + fy + k.h - 26);
      ctx.fillStyle = C.muted; rr(k.x + 12, k.y + fy + k.h - 18, k.w * 0.32, 5, 2.5); ctx.fill();
    }
  }

  function drawData(t, mag, cx, cy) {
    // scaled around lens centre for a magnifier feel
    ctx.save(); ctx.translate(cx, cy); ctx.scale(mag, mag); ctx.translate(-cx, -cy);
    ctx.fillStyle = "#08080a"; ctx.fillRect(0, 0, W, H);
    // blueprint grid
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 18) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 18) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (const k of cards) {
      const tag = TAG[k.st], col = tag.c();
      rr(k.x, k.y, k.w, k.h, 12); ctx.fillStyle = "rgba(255,255,255,0.02)"; ctx.fill();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([]);
      const s = Math.min(k.w, k.h) * 0.22;
      lamp(k.x + k.w / 2, k.y + k.h * 0.38, s, col, "rgba(0,0,0,0)", k.i);
      // margin bars (shape only)
      const bars = 7, bw = (k.w - 24) / bars;
      for (let b = 0; b < bars; b++) {
        let v = 0.35 + 0.25 * Math.sin(b * 1.3 + k.seed);
        if (k.st === "promo" && b % 2 === 1) v *= 0.35;
        if (k.st === "star") v = 0.3 + b * 0.09;
        if (k.st === "search") v = 0.18;
        const bh = v * k.h * 0.22;
        ctx.fillStyle = k.st === "promo" && b % 2 === 1 ? C.bad : col;
        ctx.globalAlpha = 0.8; ctx.fillRect(k.x + 12 + b * bw, k.y + k.h - 30 - bh, bw * 0.62, bh); ctx.globalAlpha = 1;
      }
      ctx.font = `700 ${Math.max(8, Math.min(10, k.w * 0.06))}px ${FONT}`; ctx.fillStyle = col; ctx.textBaseline = "alphabetic";
      const label = k.w < 140 && tag.t.length > 14 ? tag.t.split(" ").slice(0, 2).join(" ") : tag.t;
      ctx.fillText(label, k.x + 12, k.y + k.h - 12);
    }
    // unused channel ghost card
    ctx.restore();
  }

  function drawLens(t) {
    const { x, y, r } = lens;
    // reveal data layer inside lens
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
    drawData(t, 1.12, x, y);
    // scanline
    const sy = y - r + ((t * 0.12) % (r * 2));
    const g = ctx.createLinearGradient(0, sy - 18, 0, sy + 2);
    g.addColorStop(0, "rgba(242,209,107,0)"); g.addColorStop(1, "rgba(242,209,107,0.28)");
    ctx.fillStyle = g; ctx.fillRect(x - r, sy - 18, r * 2, 20);
    ctx.restore();
    // glow + ring
    ctx.save();
    ctx.shadowColor = C.accent; ctx.shadowBlur = 24;
    ctx.strokeStyle = C.accent; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    // ticks
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.0004);
    ctx.strokeStyle = C.accent; ctx.lineWidth = 1.5;
    for (let a = 0; a < 48; a++) {
      const L = a % 4 === 0 ? 9 : 4; const ang = (a / 48) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(Math.cos(ang) * (r + 5), Math.sin(ang) * (r + 5)); ctx.lineTo(Math.cos(ang) * (r + 5 + L), Math.sin(ang) * (r + 5 + L)); ctx.stroke();
    }
    ctx.restore();
    // crosshair
    ctx.strokeStyle = "rgba(242,209,107,0.55)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y); ctx.moveTo(x, y - 10); ctx.lineTo(x, y + 10); ctx.stroke();
    // handle
    ctx.save(); ctx.strokeStyle = C.accent; ctx.lineWidth = 7; ctx.lineCap = "round";
    const hx = x + Math.cos(0.8) * (r + 14), hy = y + Math.sin(0.8) * (r + 14);
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + r * 0.38, hy + r * 0.38); ctx.stroke(); ctx.restore();
  }

  function drawInsight(t) {
    // card under lens centre
    let idx = -1;
    for (const k of cards) if (lens.x >= k.x && lens.x <= k.x + k.w && lens.y >= k.y && lens.y <= k.y + k.h) idx = k.i;
    if (idx !== hover) { hover = idx; hoverSince = t; }
    if (pointer && idx >= 0 && t - hoverSince > 450) {
      const st = cards[idx].st;
      if (st !== "ok" && !found.has(st)) { found.add(st); opts.onDiscover && opts.onDiscover(found.size, [...found]); }
    }
    const a = Math.min(1, (t - hoverSince) / 250);
    const bh = narrow ? 74 : 34, y0 = H - bh - 12;
    rr(16, y0, W - 32, bh, 10); ctx.fillStyle = C.bg; ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.04)"; ctx.fill();
    ctx.textBaseline = "middle"; ctx.font = `600 12px ${FONT}`;
    const fit = (txt, maxw) => { if (ctx.measureText(txt).width <= maxw) return txt; while (txt.length > 4 && ctx.measureText(txt + "…").width > maxw) txt = txt.slice(0, -1); return txt.trimEnd() + "…"; };
    if (idx >= 0) {
      const k = cards[idx], tag = TAG[k.st];
      ctx.globalAlpha = a;
      ctx.fillStyle = tag.c(); ctx.beginPath(); ctx.arc(32, y0 + 17, 5, 0, Math.PI * 2); ctx.fill();
      const head = `${k.name}: `;
      if (narrow) {
        const maxw = W - 76;
        ctx.fillStyle = C.text; ctx.fillText(fit(head + TAG[k.st].t.toLowerCase(), maxw), 44, y0 + 17);
        ctx.fillStyle = C.sub; ctx.font = `500 11px ${FONT}`;
        const words = INSIGHT[k.st].split(" "); const lines = [""];
        for (const w of words) { const tryL = lines[lines.length - 1] ? lines[lines.length - 1] + " " + w : w; if (ctx.measureText(tryL).width <= maxw || !lines[lines.length - 1]) lines[lines.length - 1] = tryL; else lines.push(w); }
        if (lines.length > 2) { lines[1] = fit(lines.slice(1).join(" "), maxw); lines.length = 2; }
        lines.forEach((ln, i) => ctx.fillText(ln, 44, y0 + 38 + i * 16));
      } else {
        ctx.fillStyle = C.text; ctx.fillText(head, 44, y0 + 17);
        ctx.fillStyle = C.sub; ctx.font = `500 12px ${FONT}`;
        const maxw = W - 76 - ctx.measureText(head).width;
        ctx.fillText(fit(INSIGHT[k.st], maxw), 44 + ctx.measureText(head).width + 2, y0 + 17);
      }
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = C.sub; ctx.fillText(pointer ? "Najedź soczewką na produkt" : (narrow ? "Przeciągnij palcem po sklepie" : "Najedź kursorem, żeby zobaczyć przyczyny pod powierzchnią"), 32, y0 + bh / 2);
    }
    // legend top-right
    ctx.font = `600 10px ${FONT}`; ctx.textAlign = "right"; ctx.fillStyle = C.accent;
    ctx.fillText(found.size ? `◎ PRZYCZYNY ${found.size}/3` : "◎ WIDOK DANYCH", W - 18, 22); ctx.textAlign = "left";
  }

  function frame(now) {
    const t = now - t0;
    if (pointer) { lens.tx = pointer.x; lens.ty = pointer.y; }
    else {
      lens.tx = W * (0.5 + 0.32 * Math.sin(t * 0.00031));
      lens.ty = gridTop + (gridBottom - gridTop) * (0.5 + 0.38 * Math.sin(t * 0.00047 + 1.2));
    }
    lens.ty = Math.min(lens.ty, gridBottom - lens.r * 0.35);
    lens.x += (lens.tx - lens.x) * 0.12; lens.y += (lens.ty - lens.y) * 0.12;
    drawSurface(t); drawLens(t); drawInsight(t);
    if (running) raf = requestAnimationFrame(frame);
  }

  function start() { if (running || reduce) return; running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function staticFrame() { lens.x = lens.tx = cards[0] ? cards[0].x + cards[0].w * 0.55 : W * 0.3; lens.y = lens.ty = cards[0] ? cards[0].y + cards[0].h * 0.5 : H * 0.4; frame(performance.now()); }

  const toLocal = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  let releaseTimer = 0;
  const onMove = (e) => { clearTimeout(releaseTimer); pointer = toLocal(e); if (reduce) { lens.x = pointer.x; lens.y = pointer.y; frame(performance.now()); } };
  // Touch: the lens stays where the finger lifted for a moment, so a tap on a product counts as "looking" at it.
  const onLeave = (e) => {
    clearTimeout(releaseTimer);
    if (e.pointerType === "mouse") { pointer = null; return; }
    releaseTimer = setTimeout(() => { pointer = null; }, 2500);
  };
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerdown", onMove);
  canvas.addEventListener("pointerleave", onLeave);

  const ro = new ResizeObserver(() => { layout(); if (!running) staticFrame(); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible && !document.hidden ? start() : stop(); });
  io.observe(canvas);
  const onVis = () => (document.hidden || !visible ? stop() : start());
  document.addEventListener("visibilitychange", onVis);

  layout();
  if (reduce) staticFrame(); else start();

  return function destroy() {
    stop(); ro.disconnect(); io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerdown", onMove);
    canvas.removeEventListener("pointerleave", onLeave);
    clearTimeout(releaseTimer);
  };
}
