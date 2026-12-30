/* =====================================================================
   Simulator Pemkab Bolaang Mongondow Utara
   Interactive 2D SVG Map (Pan, Zoom, Choropleth Dukungan, Landmarks,
   Clickable Issue Pins)
   ===================================================================== */
window.BolmutSim = window.BolmutSim || {};

BolmutSim.Map2D = (function () {
  const BASE_VB = { x: 0, y: 0, w: 960, h: 540 };
  let vb = { ...BASE_VB };
  let targetVb = null;
  let animRaf = null;
  let mode = "wilayah"; // "wilayah" | "dukungan"
  let selectedKecId = null;
  let selectedLandmarkId = null;
  let isDragging = false;
  let dragStart = null;
  let dragMoved = false;

  let containerEl = null;
  let svgEl = null;
  let tooltipEl = null;
  let callbacks = {};
  let currentState = null;

  const CAT_COLORS = {
    darurat: "#d13232",
    layanan: "#1f78b4",
    ekonomi: "#d99b26",
    sosial: "#7b4fb2"
  };

  function supportColor(val) {
    if (val >= 75) return "#3da369";
    if (val >= 62) return "#8ac46c";
    if (val >= 50) return "#e6c453";
    if (val >= 38) return "#e08e45";
    return "#cf4b4b";
  }

  function applyViewBox() {
    if (!svgEl) return;
    svgEl.setAttribute("viewBox", `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
  }

  function clampVb(v) {
    const minW = 240;
    const maxW = 1120;
    const w = Math.max(minW, Math.min(maxW, v.w));
    const h = w * (BASE_VB.h / BASE_VB.w);
    const minX = -140;
    const maxX = BASE_VB.w - w + 140;
    const minY = -90;
    const maxY = BASE_VB.h - h + 90;
    const x = Math.max(minX, Math.min(maxX, v.x));
    const y = Math.max(minY, Math.min(maxY, v.y));
    return { x, y, w, h };
  }

  function animateTo(nextVb) {
    targetVb = clampVb(nextVb);
    if (animRaf) cancelAnimationFrame(animRaf);
    const step = () => {
      if (!targetVb) return;
      const dx = targetVb.x - vb.x;
      const dy = targetVb.y - vb.y;
      const dw = targetVb.w - vb.w;
      const dh = targetVb.h - vb.h;
      if (Math.abs(dx) < 0.8 && Math.abs(dy) < 0.8 && Math.abs(dw) < 0.8) {
        vb = { ...targetVb };
        targetVb = null;
        applyViewBox();
        return;
      }
      vb.x += dx * 0.22;
      vb.y += dy * 0.22;
      vb.w += dw * 0.22;
      vb.h += dh * 0.22;
      applyViewBox();
      animRaf = requestAnimationFrame(step);
    };
    animRaf = requestAnimationFrame(step);
  }

  function zoomBy(factor) {
    const cx = vb.x + vb.w / 2;
    const cy = vb.y + vb.h / 2;
    const nw = vb.w * factor;
    const nh = vb.h * factor;
    animateTo({ x: cx - nw / 2, y: cy - nh / 2, w: nw, h: nh });
  }

  function focusKabupaten() {
    selectedLandmarkId = null;
    animateTo({ ...BASE_VB });
  }

  function focusBoroko() {
    selectedKecId = "kaidipang";
    selectedLandmarkId = "lm_kantor_bupati";
    animateTo({ x: 105, y: 120, w: 340, h: 191.25 });
    if (callbacks.onSelectKec) callbacks.onSelectKec("kaidipang");
    render(currentState);
  }

  function setMode(nextMode) {
    mode = nextMode;
    render(currentState);
  }

  function getMode() {
    return mode;
  }

  function clearSelection() {
    selectedKecId = null;
    selectedLandmarkId = null;
    render(currentState);
  }

  function showTooltip(evt, title, sub) {
    if (!tooltipEl || !containerEl) return;
    tooltipEl.innerHTML = `<strong>${title}</strong><small>${sub}</small>`;
    tooltipEl.classList.remove("hidden");
    const rect = containerEl.getBoundingClientRect();
    let left = evt.clientX - rect.left + 14;
    let top = evt.clientY - rect.top - 12;
    if (left + 230 > rect.width) left = evt.clientX - rect.left - 220;
    if (top < 8) top = 12;
    if (top + 68 > rect.height) top = rect.height - 76;
    tooltipEl.style.left = `${Math.max(8, left)}px`;
    tooltipEl.style.top = `${top}px`;
  }

  function hideTooltip() {
    if (tooltipEl) tooltipEl.classList.add("hidden");
  }

  function buildSVGMarkup(state) {
    const data = BolmutSim.Data;
    const kecs = data.KECAMATAN;
    const landmarks = data.LANDMARKS;
    const issues = (state && state.activeIssues) || [];
    const supportMap = {};
    if (state && state.kecamatan) {
      state.kecamatan.forEach((k) => { supportMap[k.id] = k.support; });
    }

    // Build kecamatan polygons
    const polyMarkup = kecs.map((k) => {
      const sup = supportMap[k.id] != null ? supportMap[k.id] : k.initialSupport;
      const fill = mode === "dukungan" ? supportColor(sup) : k.baseColor;
      const isSel = selectedKecId === k.id;
      const areaIssues = issues.filter((iss) => iss.kecamatanId === k.id).length;
      const subLabel = k.kelCount > 0 ? `${k.desaCount} desa · ${k.kelCount} kel.` : `${k.desaCount} desa`;
      return `
        <g class="kec-group" data-kec="${k.id}">
          <polygon class="kec-poly ${isSel ? "selected" : ""}" points="${k.polygon}" fill="${fill}" data-kec="${k.id}"/>
          <text x="${k.labelPos.x}" y="${k.labelPos.y - 4}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1b3024" style="pointer-events:none; paint-order:stroke; stroke:#ffffff; stroke-width:3.5px; stroke-linejoin:round;">${k.name}</text>
          <text x="${k.labelPos.x}" y="${k.labelPos.y + 13}" text-anchor="middle" font-size="10.2" font-weight="700" fill="#324c3e" style="pointer-events:none; paint-order:stroke; stroke:#ffffff; stroke-width:2.6px;">${subLabel}${mode === "dukungan" ? ` · ${sup}%` : ""}</text>
          ${areaIssues > 0 ? `
            <g transform="translate(${k.labelPos.x}, ${k.labelPos.y + 28})" style="pointer-events:none;">
              <rect x="-26" y="-8" width="52" height="16" rx="8" fill="#193d2f" opacity="0.88"/>
              <text x="0" y="3.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="#f7d574">${areaIssues} isu</text>
            </g>` : ""}
        </g>`;
    }).join("");

    // Landmark Markers
    const lmMarkup = landmarks.map((lm) => {
      const isGov = lm.type === "gov";
      const isSel = selectedLandmarkId === lm.id;
      const r = isGov ? 12 : 9.5;
      const bg = isGov ? "#0f4c3a" : lm.type === "beach" ? "#1f78b4" : lm.type === "agri" ? "#a67518" : "#2e7d52";
      return `
        <g class="landmark-marker" data-lm="${lm.id}" transform="translate(${lm.x}, ${lm.y})">
          <g class="landmark-inner">
            <circle r="${r + (isSel ? 3 : 0)}" fill="${bg}" stroke="${isSel ? "#f6cd6c" : "#ffffff"}" stroke-width="${isSel ? 3 : 2}"/>
            <text x="0" y="3.8" text-anchor="middle" font-size="${isGov ? 11.5 : 9.5}" style="pointer-events:none;">${lm.icon}</text>
          </g>
          ${isGov ? `<text x="-4" y="26" text-anchor="middle" font-size="9.4" font-weight="800" fill="#0f4c3a" style="pointer-events:none; paint-order:stroke; stroke:#fff; stroke-width:3px;">BOROKO</text>` : ""}
        </g>`;
    }).join("");

    // Issue Pins (strictly pushed outside center kecamatan label band to prevent overlap)
    const pinMarkup = issues.map((iss) => {
      const kec = data.getKecamatan(iss.kecamatanId);
      const off = iss.mapOffset || { dx: 0, dy: 0 };
      let dx = off.dx;
      let dy = off.dy;
      if (Math.abs(dx) < 52 && dy > -34 && dy < 44) {
        dy = dy < 6 ? -44 : 62;
      }
      let px = kec.labelPos.x + dx;
      let py = kec.labelPos.y + dy - 10;
      // Guard BOROKO landmark label area so pins never overlap text
      if (px >= 242 && px <= 308 && py >= 210 && py <= 278) {
        px = px < 274 ? 228 : 316;
        py = 282;
      }
      const col = CAT_COLORS[iss.category] || "#1f78b4";
      const symbol = iss.category === "darurat" ? "!" : iss.category === "ekonomi" ? "Rp" : iss.category === "sosial" ? "●" : "✦";
      return `
        <g class="issue-pin" data-issue="${iss.id}" transform="translate(${px}, ${py})">
          <g class="issue-pin-inner">
            ${iss.category === "darurat" ? `<circle class="pin-pulse" cx="0" cy="-16" r="14" fill="none" stroke="${col}" stroke-width="2.5"/>` : ""}
            <path d="M0 0 C-11 -11 -14 -18 -14 -24 A14 14 0 1 1 14 -24 C14 -18 11 -11 0 0 Z" fill="${col}" stroke="#ffffff" stroke-width="2.4"/>
            <circle cx="0" cy="-24" r="6.8" fill="rgba(255,255,255,0.22)"/>
            <text x="0" y="-20" text-anchor="middle" font-size="${iss.category === "ekonomi" ? 8.2 : 11}" font-weight="900" fill="#ffffff" style="pointer-events:none;">${symbol}</text>
          </g>
        </g>`;
    }).join("");

    return `<svg id="bolmut-map-svg" viewBox="${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Peta interaktif 2D Kabupaten Bolaang Mongondow Utara">
      <defs>
        <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--map-ocean-deep)"/>
          <stop offset="60%" stop-color="var(--map-ocean-mid)"/>
          <stop offset="100%" stop-color="var(--map-ocean-top)"/>
        </linearGradient>
        <linearGradient id="southLandGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#b4cc9c"/>
          <stop offset="100%" stop-color="#8dae75"/>
        </linearGradient>
        <pattern id="wavePat" width="90" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 14 Q22 6 45 14 T90 14" fill="none" stroke="#d9f2fc" stroke-width="1.3" opacity="0.35"/>
        </pattern>
      </defs>

      <!-- Ocean Background (Laut Sulawesi) -->
      <rect x="-180" y="-120" width="1320" height="780" fill="url(#oceanGrad)"/>
      <rect x="-180" y="-120" width="1320" height="420" fill="url(#wavePat)"/>

      <!-- Shallow coastal shelf -->
      <path d="M20,256 Q160,180 315,152 Q470,130 620,148 Q775,165 940,256 L940,470 L20,470 Z" fill="#9bd7eb" opacity="0.45"/>

      <!-- Neighboring Southern Mountain Region -->
      <path d="M-160,340 L34,344 L62,420 L118,442 L172,428 L250,456 L320,446 L394,462 L466,458 L536,464 L602,452 L672,454 L742,440 L844,432 L896,406 L924,334 L1120,310 L1120,660 L-160,660 Z" fill="url(#southLandGrad)"/>

      <!-- Stylized Mountain Ridges (Pegunungan Sulawesi Utara) -->
      <g opacity="0.52" fill="#6f925b" style="pointer-events:none;">
        <polygon points="80,492 128,444 176,492"/>
        <polygon points="210,502 268,452 326,502"/>
        <polygon points="355,508 418,458 480,508"/>
        <polygon points="510,506 568,458 626,506"/>
        <polygon points="650,496 710,446 770,496"/>
        <polygon points="795,484 852,434 910,484"/>
      </g>

      <!-- Neighbor Labels -->
      <text x="48" y="460" font-size="11" font-weight="800" fill="#2d4c26" opacity="0.88" style="pointer-events:none; paint-order:stroke; stroke:#e6efd9; stroke-width:2.5px;">← Gorontalo</text>
      <text x="912" y="456" text-anchor="end" font-size="11" font-weight="800" fill="#2d4c26" opacity="0.88" style="pointer-events:none; paint-order:stroke; stroke:#e6efd9; stroke-width:2.5px;">Kab. Bolmong →</text>
      <text x="480" y="514" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2f5228" opacity="0.72" letter-spacing="2" style="pointer-events:none;">PEGUNUNGAN &amp; KAWASAN LINDUNG SULAWESI UTARA</text>

      <!-- Sea Label & Small Offshore Islets -->
      <text x="480" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="#eaf8fe" opacity="0.65" letter-spacing="7" style="pointer-events:none;">LAUT SULAWESI</text>
      <ellipse cx="195" cy="138" rx="16" ry="7" fill="#c7deb2" stroke="#ffffff" stroke-width="1.5" opacity="0.9"/>
      <text x="195" y="126" text-anchor="middle" font-size="8.5" font-weight="700" fill="#eaf8fe">P. Bongkil</text>
      <ellipse cx="640" cy="118" rx="11" ry="5" fill="#c7deb2" stroke="#ffffff" stroke-width="1.2" opacity="0.85"/>

      <!-- 6 Kecamatan Polygons -->
      <g id="layer-kecamatan">
        ${polyMarkup}
      </g>

      <!-- Major Rivers -->
      <g fill="none" stroke="#53a8d1" stroke-width="3.2" stroke-linecap="round" opacity="0.78" style="pointer-events:none;">
        <path d="M250,452 Q242,370 258,288 Q266,248 258,200"/>
        <path d="M402,458 Q396,368 410,278 Q418,225 412,172"/>
        <path d="M826,428 Q818,358 838,292 Q852,258 846,232"/>
      </g>

      <!-- Jalan Trans Sulawesi Highway -->
      <path d="M42,302 Q132,262 204,242 Q274,226 350,224 Q420,218 492,226 Q560,218 630,226 Q696,234 762,256 Q828,274 912,294"
        fill="none" stroke="#855a25" stroke-width="6.2" stroke-linecap="round" opacity="0.38" style="pointer-events:none;"/>
      <path d="M42,302 Q132,262 204,242 Q274,226 350,224 Q420,218 492,226 Q560,218 630,226 Q696,234 762,256 Q828,274 912,294"
        fill="none" stroke="#f7e3a1" stroke-width="2.6" stroke-dasharray="9 6" stroke-linecap="round" style="pointer-events:none;"/>
      <text x="502" y="213" text-anchor="middle" font-size="8.6" font-weight="800" fill="#5c3a12" style="pointer-events:none; paint-order:stroke; stroke:#fff7de; stroke-width:2.5px;">Jl. Trans Sulawesi</text>

      <!-- Compass Rose -->
      <g transform="translate(888, 72)" style="pointer-events:none;">
        <circle r="24" fill="rgba(255,253,248,0.82)" stroke="#0f4c3a" stroke-width="1.5"/>
        <polygon points="0,-18 5,0 0,-3 -5,0" fill="#b83232"/>
        <polygon points="0,18 5,0 0,3 -5,0" fill="#0f4c3a"/>
        <text x="0" y="-27" text-anchor="middle" font-size="10" font-weight="900" fill="#eaf8fe">U</text>
        <text x="0" y="34" text-anchor="middle" font-size="8.5" font-weight="800" fill="#eaf8fe">S</text>
        <text x="-31" y="3" text-anchor="middle" font-size="8.5" font-weight="800" fill="#eaf8fe">B</text>
        <text x="31" y="3" text-anchor="middle" font-size="8.5" font-weight="800" fill="#eaf8fe">T</text>
      </g>

      <!-- Landmarks -->
      <g id="layer-landmarks">${lmMarkup}</g>

      <!-- Issue Pins -->
      <g id="layer-pins">${pinMarkup}</g>
    </svg>`;
  }

  function bindSvgEvents() {
    if (!svgEl) return;

    // Polygon clicks & hovers
    svgEl.querySelectorAll(".kec-poly").forEach((el) => {
      const kecId = el.getAttribute("data-kec");
      el.addEventListener("mouseenter", (evt) => {
        const k = BolmutSim.Data.getKecamatan(kecId);
        const sup = currentState?.kecamatan?.find((x) => x.id === kecId)?.support ?? k.initialSupport;
        const cnt = (currentState?.activeIssues || []).filter((i) => i.kecamatanId === kecId).length;
        showTooltip(evt, `Kec. ${k.name}`, `Ibu kota: ${k.capital} · Dukungan ${sup}% · ${cnt} isu aktif`);
      });
      el.addEventListener("mousemove", (evt) => {
        const k = BolmutSim.Data.getKecamatan(kecId);
        const sup = currentState?.kecamatan?.find((x) => x.id === kecId)?.support ?? k.initialSupport;
        const cnt = (currentState?.activeIssues || []).filter((i) => i.kecamatanId === kecId).length;
        showTooltip(evt, `Kec. ${k.name}`, `Ibu kota: ${k.capital} · Dukungan ${sup}% · ${cnt} isu aktif`);
      });
      el.addEventListener("mouseleave", hideTooltip);
      el.addEventListener("click", (evt) => {
        if (dragMoved) return;
        evt.stopPropagation();
        selectedKecId = kecId;
        selectedLandmarkId = null;
        BolmutSim.Sound.click();
        if (callbacks.onSelectKec) callbacks.onSelectKec(kecId);
        render(currentState);
      });
    });

    // Landmark clicks & hovers
    svgEl.querySelectorAll(".landmark-marker").forEach((el) => {
      const lmId = el.getAttribute("data-lm");
      const lm = BolmutSim.Data.LANDMARKS.find((l) => l.id === lmId);
      if (!lm) return;
      el.addEventListener("mouseenter", (evt) => showTooltip(evt, `${lm.icon} ${lm.name}`, lm.desc));
      el.addEventListener("mousemove", (evt) => showTooltip(evt, `${lm.icon} ${lm.name}`, lm.desc));
      el.addEventListener("mouseleave", hideTooltip);
      el.addEventListener("click", (evt) => {
        if (dragMoved) return;
        evt.stopPropagation();
        selectedLandmarkId = lmId;
        selectedKecId = lm.kecamatanId;
        BolmutSim.Sound.click();
        if (callbacks.onSelectLandmark) callbacks.onSelectLandmark(lm);
        render(currentState);
      });
    });

    // Issue pin clicks & hovers
    svgEl.querySelectorAll(".issue-pin").forEach((el) => {
      const issId = el.getAttribute("data-issue");
      const iss = (currentState?.activeIssues || []).find((i) => i.id === issId);
      if (!iss) return;
      const k = BolmutSim.Data.getKecamatan(iss.kecamatanId);
      el.addEventListener("mouseenter", (evt) => showTooltip(evt, `📍 ${iss.title}`, `${iss.desa}, Kec. ${k.name} · Klik untuk tangani`));
      el.addEventListener("mousemove", (evt) => showTooltip(evt, `📍 ${iss.title}`, `${iss.desa}, Kec. ${k.name} · Klik untuk tangani`));
      el.addEventListener("mouseleave", hideTooltip);
      el.addEventListener("click", (evt) => {
        if (dragMoved) return;
        evt.stopPropagation();
        hideTooltip();
        BolmutSim.Sound.chime();
        if (callbacks.onClickIssue) callbacks.onClickIssue(issId);
      });
    });

    // Panning via pointer (capture only after real drag so child clicks fire reliably)
    let capturedId = null;
    svgEl.addEventListener("pointerdown", (evt) => {
      if (evt.button !== 0) return;
      isDragging = true;
      dragMoved = false;
      capturedId = null;
      targetVb = null;
      dragStart = { x: evt.clientX, y: evt.clientY, vx: vb.x, vy: vb.y, pointerId: evt.pointerId };
    });

    svgEl.addEventListener("pointermove", (evt) => {
      if (!isDragging || !dragStart) return;
      const dxPx = evt.clientX - dragStart.x;
      const dyPx = evt.clientY - dragStart.y;
      if (!dragMoved && Math.abs(dxPx) <= 5 && Math.abs(dyPx) <= 5) return;
      if (!dragMoved) {
        dragMoved = true;
        containerEl.classList.add("dragging");
        try {
          svgEl.setPointerCapture(dragStart.pointerId);
          capturedId = dragStart.pointerId;
        } catch (_) {}
      }
      const rect = svgEl.getBoundingClientRect();
      const scaleX = vb.w / rect.width;
      const scaleY = vb.h / rect.height;
      vb = clampVb({
        x: dragStart.vx - dxPx * scaleX,
        y: dragStart.vy - dyPx * scaleY,
        w: vb.w,
        h: vb.h
      });
      applyViewBox();
    });

    const endDrag = () => {
      if (capturedId != null) {
        try { svgEl.releasePointerCapture(capturedId); } catch (_) {}
        capturedId = null;
      }
      isDragging = false;
      containerEl.classList.remove("dragging");
      setTimeout(() => { dragMoved = false; }, 20);
    };
    svgEl.addEventListener("pointerup", endDrag);
    svgEl.addEventListener("pointercancel", endDrag);

    // Wheel zoom
    svgEl.addEventListener("wheel", (evt) => {
      evt.preventDefault();
      const rect = svgEl.getBoundingClientRect();
      const mx = (evt.clientX - rect.left) / rect.width;
      const my = (evt.clientY - rect.top) / rect.height;
      const factor = evt.deltaY > 0 ? 1.16 : 0.86;
      const nw = Math.max(240, Math.min(1120, vb.w * factor));
      const nh = nw * (BASE_VB.h / BASE_VB.w);
      const nextX = vb.x + (vb.w - nw) * mx;
      const nextY = vb.y + (vb.h - nh) * my;
      vb = clampVb({ x: nextX, y: nextY, w: nw, h: nh });
      targetVb = null;
      applyViewBox();
    }, { passive: false });
  }

  function renderInfoCard() {
    if (!containerEl || !containerEl.parentElement) return;
    const parent = containerEl.parentElement;
    // Ensure at most one info card exists in parent
    const existingAll = parent.querySelectorAll(".map-info-card");
    let infoEl = existingAll[0] || null;
    for (let i = 1; i < existingAll.length; i++) existingAll[i].remove();

    if (!selectedKecId && !selectedLandmarkId) {
      if (infoEl) infoEl.remove();
      return;
    }
    if (!infoEl) {
      infoEl = document.createElement("div");
      infoEl.className = "map-info-card";
      parent.appendChild(infoEl);
    }

    if (selectedLandmarkId) {
      const lm = BolmutSim.Data.LANDMARKS.find((l) => l.id === selectedLandmarkId);
      const k = BolmutSim.Data.getKecamatan(lm.kecamatanId);
      infoEl.innerHTML = `
        <h4><span>${lm.icon} ${lm.name}</span><button class="btn btn-xs btn-ghost" data-close-info="1" title="Tutup">✕</button></h4>
        <p><strong>Lokasi:</strong> Kec. ${k.name}</p>
        <p>${lm.desc}</p>`;
    } else {
      const k = BolmutSim.Data.getKecamatan(selectedKecId);
      const st = currentState?.kecamatan?.find((x) => x.id === selectedKecId);
      const sup = st ? st.support : k.initialSupport;
      const cnt = (currentState?.activeIssues || []).filter((i) => i.kecamatanId === k.id).length;
      infoEl.innerHTML = `
        <h4><span>Kec. ${k.name}</span><button class="btn btn-xs btn-ghost" data-close-info="1" title="Tutup">✕</button></h4>
        <p><strong>Ibu kota:</strong> ${k.capital} (${k.desaCount} desa${k.kelCount ? `, ${k.kelCount} kelurahan` : ""})</p>
        <p><strong>Dukungan warga:</strong> <span class="tag ${sup >= 65 ? "tag-ok" : sup >= 50 ? "tag-warn" : "tag-bad"}">${sup}%</span> · <strong>${cnt} isu aktif</strong></p>
        <p><strong>Prioritas:</strong> ${k.priority}</p>
        <button class="btn btn-xs btn-primary btn-block" style="margin-top:6px" data-open-wilayah="${k.id}">Buka detail wilayah</button>`;
    }

    const closeBtn = infoEl.querySelector("[data-close-info]");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        selectedKecId = null;
        selectedLandmarkId = null;
        infoEl.remove();
        render(currentState);
      });
    }
    const openBtn = infoEl.querySelector("[data-open-wilayah]");
    if (openBtn) {
      openBtn.addEventListener("click", () => {
        if (callbacks.onOpenWilayahTab) callbacks.onOpenWilayahTab(openBtn.getAttribute("data-open-wilayah"));
      });
    }
  }

  function render(state) {
    currentState = state;
    if (!containerEl) return;
    containerEl.innerHTML = buildSVGMarkup(state);
    svgEl = containerEl.querySelector("#bolmut-map-svg");
    tooltipEl = containerEl.parentElement.querySelector(".map-tooltip");
    if (!tooltipEl) {
      tooltipEl = document.createElement("div");
      tooltipEl.className = "map-tooltip hidden";
      containerEl.parentElement.appendChild(tooltipEl);
    }
    bindSvgEvents();
    // Clean old info card in parent before re-rendering
    const oldInfo = containerEl.parentElement.querySelector(".map-info-card");
    if (oldInfo && !selectedKecId && !selectedLandmarkId) oldInfo.remove();
    renderInfoCard();
  }

  function mount(targetEl, state, cbs) {
    containerEl = targetEl;
    callbacks = cbs || {};
    render(state);
  }

  return {
    mount: mount,
    render: render,
    zoomBy: zoomBy,
    focusKabupaten: focusKabupaten,
    focusBoroko: focusBoroko,
    setMode: setMode,
    getMode: getMode,
    clearSelection: clearSelection,
    selectKecamatan: function (id) {
      selectedKecId = id;
      selectedLandmarkId = null;
      render(currentState);
    }
  };
})();
