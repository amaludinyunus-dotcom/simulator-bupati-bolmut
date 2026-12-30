/* =====================================================================
   Simulator Pemkab Bolaang Mongondow Utara
   Full UI Renderer: Landing Setup, Split Workspace, 11 Tabs, DPRD 20-Kursi,
   Modals & Toasts
   ===================================================================== */
window.BolmutSim = window.BolmutSim || {};

BolmutSim.UI = (function () {
  const THEME_KEY = "bolmut_sim_theme_v1";
  const TABS = [
    { id: "meja", icon: "🗂️", label: "Meja kerja" },
    { id: "kegiatan", icon: "📅", label: "Kegiatan" },
    { id: "wilayah", icon: "🗺️", label: "Wilayah" },
    { id: "opd", icon: "🏢", label: "OPD" },
    { id: "staf", icon: "👥", label: "Staf" },
    { id: "pendapatan", icon: "💰", label: "Pendapatan" },
    { id: "dprd", icon: "🏛️", label: "DPRD" },
    { id: "warga", icon: "💬", label: "Warga" },
    { id: "dompet", icon: "👛", label: "Dompet" },
    { id: "misi", icon: "🎯", label: "Misi" },
    { id: "daerah", icon: "📊", label: "Daerah" }
  ];

  let appState = null;
  let activeTab = "meja";
  let opdSearch = "";
  let opdCatFilter = "semua";
  let desaSearch = "";
  let mapExpanded = false;
  let mapCollapsedMobile = false;
  let highlightedKecId = null;

  // Landing setup draft
  let draft = {
    name: "Aldy",
    deputyName: "Dedi",
    style: "pria_peci",
    skinTone: "sawo",
    glasses: false,
    difficulty: "realistis",
    photoDataUrl: null
  };

  function compressImageFile(file, maxSize, callback) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const size = maxSize || 180;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
        try {
          callback(canvas.toDataURL("image/jpeg", 0.78));
        } catch (_) {
          callback(ev.target.result);
        }
      };
      img.onerror = () => callback(ev.target.result);
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function getTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || "zamrud";
    } catch (_) {
      return "zamrud";
    }
  }

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch (_) {}
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtDelta(val, suffix) {
    const s = suffix || "";
    if (val > 0) return `+${val}${s}`;
    return `${val}${s}`;
  }

  function barClass(val) {
    if (val >= 70) return "ok";
    if (val >= 50) return "warn";
    return "bad";
  }

  function catLabel(cat) {
    if (cat === "darurat") return "Darurat";
    if (cat === "ekonomi") return "Ekonomi";
    if (cat === "sosial") return "Sosial";
    return "Layanan";
  }

  /* ---- Toast ---- */
  function toast(msg, kind) {
    let wrap = document.getElementById("toast-container");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "toast-container";
      wrap.className = "toast-container";
      document.body.appendChild(wrap);
    }
    const el = document.createElement("div");
    el.className = `toast ${kind || ""}`;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function celebrateBadges(badges) {
    if (!badges || !badges.length) return;
    badges.forEach((b) => {
      toast(`Lencana terbuka: ${b.icon} ${b.name}! (+25 poin)`, "ok");
    });
    BolmutSim.Sound.success();
  }

  /* ---- Modal Helpers ---- */
  function closeModal() {
    const m = document.getElementById("modal-root");
    if (m) m.innerHTML = "";
  }

  function openModal(title, subtitle, bodyHtml, footerHtml, wide) {
    const m = document.getElementById("modal-root");
    if (!m) return;
    m.innerHTML = `
      <div class="modal-backdrop" id="active-modal-backdrop">
        <div class="modal-card ${wide ? "wide" : ""}" role="dialog" aria-modal="true">
          <div class="modal-header">
            <div>
              <h3>${title}</h3>
              ${subtitle ? `<p>${subtitle}</p>` : ""}
            </div>
            <button class="modal-close" data-modal-close="1" aria-label="Tutup">✕</button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
          ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ""}
        </div>
      </div>`;
    m.querySelector("[data-modal-close]").addEventListener("click", () => {
      BolmutSim.Sound.click();
      closeModal();
    });
    m.querySelector("#active-modal-backdrop").addEventListener("click", (evt) => {
      if (evt.target.id === "active-modal-backdrop") {
        closeModal();
      }
    });
  }

  /* =====================================================================
     LANDING SCREEN
     ===================================================================== */
  function renderLanding() {
    const saves = BolmutSim.Engine.loadSaves();
    const root = document.getElementById("app-root");
    const A = BolmutSim.Avatars;

    const styleBtns = A.STYLES.map((s) =>
      `<button type="button" class="chip-btn ${draft.style === s.id ? "active" : ""}" data-draft-style="${s.id}">${s.label}</button>`
    ).join("");

    const toneBtns = A.SKIN_TONES.map((t) =>
      `<button type="button" class="tone-dot ${draft.skinTone === t.id ? "active" : ""}" style="background:${t.hex}" title="${t.label}" data-draft-tone="${t.id}"></button>`
    ).join("");

    const savesHtml = saves.length
      ? saves.map((sv) => {
          const d = BolmutSim.Engine.getDateLabel(sv);
          const diffLbl = BolmutSim.Engine.getDifficultyProfile(sv).label;
          return `<div class="save-slot-item">
            <div class="save-slot-meta">
              <div class="save-slot-name">Bupati ${esc(sv.profile.name)} <span class="tag ${sv.difficulty === "santai" ? "tag-ok" : "tag-warn"}" style="margin-left:4px; font-size:9.5px;">${diffLbl}</span></div>
              <div class="save-slot-sub">${d.label} · Kepuasan ${sv.kepuasan}% · Trust ${sv.kepercayaan}%</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-sm btn-primary" data-load-save="${sv.id}">Lanjut</button>
              <button class="btn btn-sm btn-outline" data-del-save="${sv.id}" title="Hapus simpanan">🗑️</button>
            </div>
          </div>`;
        }).join("")
      : `<div class="empty-state" style="padding:14px">Belum ada permainan tersimpan di perangkat ini. Buat karakter Bupati untuk memulai!</div>`;

    root.innerHTML = `
      <div class="landing-screen">
        <div class="landing-backdrop">${A.landingBackdropSVG()}</div>

        <header class="landing-top">
          <div class="landing-brand-card">
            <div class="landing-brand-row">
              <div class="landing-emblem">${A.emblemSVG()}</div>
              <div>
                <div class="landing-kicker">Simulasi Pemerintahan Daerah · Sulawesi Utara</div>
                <h1 class="landing-title">Simulator Pemkab Bolaang Mongondow Utara</h1>
              </div>
            </div>
            <p class="landing-motto">“Mototompiaan, Mototabian, bo Mototanoban”</p>
            <p class="landing-tagline">Pimpin roda pemerintahan dari Kantor Bupati di Boroko, kelola aspirasi 6 kecamatan, jaga sinergi DPRD 20 kursi, dan bangun kesejahteraan warga pesisir hingga pegunungan.</p>
            <div class="landing-stats-strip">
              <span class="landing-pill">🗺️ Peta 2D Interaktif</span>
              <span class="landing-pill">📍 6 Kecamatan</span>
              <span class="landing-pill">🏡 106 Desa &amp; 1 Kelurahan</span>
              <span class="landing-pill">🏢 25 OPD</span>
              <span class="landing-pill">🏛️ DPRD 20 Kursi</span>
              <span class="landing-pill" style="background:rgba(217,155,38,0.32); border-color:#f6cd6c;">✨ Update v3.0</span>
            </div>
          </div>

          <div class="landing-actions-top">
            <button class="circle-icon-btn accent" id="btn-landing-help" title="Cara bermain">?</button>
            <button class="circle-icon-btn" id="btn-landing-audio" title="Suara">${BolmutSim.Sound.isMuted() ? "🔇" : "🔊"}</button>
          </div>
        </header>

        <div class="landing-dock-wrap">
          <div class="woven-border"></div>
          <div class="landing-dock">
            <div class="setup-card">
              <div class="setup-title-row">
                <h2>🎖️ Lantik Karakter Bupati Anda</h2>
                <span class="tag tag-ok">Peran Utama: Bupati Bolmut</span>
              </div>
              <div class="setup-grid">
                <div class="avatar-preview-box">
                  <div class="avatar-frame" id="draft-avatar-preview">${A.portraitSVG({ style: draft.style, skinTone: draft.skinTone, glasses: draft.glasses, photoDataUrl: draft.photoDataUrl, uniform: "bupati" })}</div>
                  <label class="btn btn-xs btn-outline btn-block" style="cursor:pointer;">
                    📷 Ganti foto
                    <input type="file" id="draft-photo-input" accept="image/*" class="hidden"/>
                  </label>
                  ${draft.photoDataUrl ? `<button type="button" class="btn btn-xs btn-ghost" id="btn-clear-photo">Pakai ilustrasi</button>` : ""}
                </div>
                <div class="form-grid">
                  <div class="form-field">
                    <label for="input-bupati-name">Nama Bupati</label>
                    <div class="input-row">
                      <input id="input-bupati-name" class="input" type="text" maxlength="40" value="${esc(draft.name)}" placeholder="Contoh: Aldy"/>
                      <button type="button" class="btn btn-outline btn-sm" id="btn-rand-bupati" title="Acak nama">🎲</button>
                    </div>
                  </div>
                  <div class="form-field">
                    <label for="input-wakil-name">Nama Wakil Bupati</label>
                    <div class="input-row">
                      <input id="input-wakil-name" class="input" type="text" maxlength="40" value="${esc(draft.deputyName)}" placeholder="Contoh: Dedi"/>
                      <button type="button" class="btn btn-outline btn-sm" id="btn-rand-wakil" title="Acak nama">🎲</button>
                    </div>
                  </div>
                  <div class="form-field full">
                    <label>Gaya Avatar</label>
                    <div class="avatar-controls-row">${styleBtns}</div>
                  </div>
                  <div class="form-field full">
                    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
                      <div class="avatar-controls-row">
                        <span style="font-size:11.5px; font-weight:700; color:var(--text-muted);">Warna kulit:</span>
                        ${toneBtns}
                      </div>
                      <label class="switch-label">
                        <input type="checkbox" id="chk-draft-glasses" ${draft.glasses ? "checked" : ""}/>
                        Kacamata
                      </label>
                    </div>
                  </div>
                  <div class="form-field full">
                    <label>Tingkat Kesulitan</label>
                    <div class="avatar-controls-row" style="gap:6px;">
                      <button type="button" class="chip-btn ${draft.difficulty === "realistis" ? "active" : ""}" data-draft-diff="realistis">⚖️ Realistis (Rekomendasi)</button>
                      <button type="button" class="chip-btn ${draft.difficulty === "santai" ? "active" : ""}" data-draft-diff="santai">🌴 Santai</button>
                    </div>
                    <div id="draft-diff-desc" style="font-size:11px; color:var(--text-soft); margin-top:2px;">
                      ${draft.difficulty === "realistis"
                        ? "Kas lebih ketat, kepuasan bertahap &amp; ada ekspektasi publik (mirip Surakarta)."
                        : "Kas lebih lega, bantuan tanda ⭐ otomatis saat tinjau lapangan."}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="dock-right">
              <button class="cta-start-btn" id="btn-start-game">
                🚀 Mulai Menjabat Bupati Bolmut
              </button>
              <div class="save-slots-box">
                <h3>📂 Permainan Tersimpan (${saves.length}/3)</h3>
                ${savesHtml}
              </div>
              <div style="display:flex; justify-content:center; gap:8px;">
                <button class="btn btn-sm btn-soft" id="btn-landing-help2">📖 Cara bermain</button>
                <button class="btn btn-sm btn-outline" id="btn-landing-theme">🎨 Ganti tema</button>
              </div>
              <div class="landing-disclaimer">
                Permainan simulasi edukatif, bukan kanal aduan resmi Pemerintah Kabupaten Bolaang Mongondow Utara. Semua tokoh OPD, fraksi DPRD, dan komentar warganet bersifat fiktif. Progres tersimpan lokal di browser ini.
              </div>
            </div>
          </div>
        </div>
      </div>`;

    // Bind landing events
    const refreshAvatar = () => {
      const box = document.getElementById("draft-avatar-preview");
      if (box) box.innerHTML = A.portraitSVG({ style: draft.style, skinTone: draft.skinTone, glasses: draft.glasses, photoDataUrl: draft.photoDataUrl, uniform: "bupati" });
    };

    document.getElementById("input-bupati-name").addEventListener("input", (e) => { draft.name = e.target.value; });
    document.getElementById("input-wakil-name").addEventListener("input", (e) => { draft.deputyName = e.target.value; });
    document.getElementById("btn-rand-bupati").addEventListener("click", () => {
      draft.name = BolmutSim.Data.randomName(draft.style.startsWith("wanita") ? "f" : "m");
      document.getElementById("input-bupati-name").value = draft.name;
      BolmutSim.Sound.click();
    });
    document.getElementById("btn-rand-wakil").addEventListener("click", () => {
      draft.deputyName = BolmutSim.Data.randomName();
      document.getElementById("input-wakil-name").value = draft.deputyName;
      BolmutSim.Sound.click();
    });

    root.querySelectorAll("[data-draft-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draft.style = btn.getAttribute("data-draft-style");
        root.querySelectorAll("[data-draft-style]").forEach((b) => b.classList.toggle("active", b === btn));
        BolmutSim.Sound.click();
        refreshAvatar();
      });
    });

    root.querySelectorAll("[data-draft-tone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draft.skinTone = btn.getAttribute("data-draft-tone");
        root.querySelectorAll("[data-draft-tone]").forEach((b) => b.classList.toggle("active", b === btn));
        BolmutSim.Sound.click();
        refreshAvatar();
      });
    });

    document.getElementById("chk-draft-glasses").addEventListener("change", (e) => {
      draft.glasses = e.target.checked;
      BolmutSim.Sound.click();
      refreshAvatar();
    });

    document.getElementById("draft-photo-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      compressImageFile(file, 180, (dataUrl) => {
        draft.photoDataUrl = dataUrl;
        toast("Foto berhasil dikompres & dipasang!", "ok");
        renderLanding();
      });
    });

    root.querySelectorAll("[data-draft-diff]").forEach((btn) => {
      btn.addEventListener("click", () => {
        draft.difficulty = btn.getAttribute("data-draft-diff");
        root.querySelectorAll("[data-draft-diff]").forEach((b) => b.classList.toggle("active", b === btn));
        const desc = document.getElementById("draft-diff-desc");
        if (desc) {
          desc.textContent = draft.difficulty === "realistis"
            ? "Kas lebih ketat, kepuasan bertahap & ada ekspektasi publik (mirip Surakarta)."
            : "Kas lebih lega, bantuan tanda ⭐ otomatis saat tinjau lapangan.";
        }
        BolmutSim.Sound.click();
      });
    });

    const clearPhotoBtn = document.getElementById("btn-clear-photo");
    if (clearPhotoBtn) {
      clearPhotoBtn.addEventListener("click", () => {
        draft.photoDataUrl = null;
        renderLanding();
      });
    }

    document.getElementById("btn-start-game").addEventListener("click", () => {
      BolmutSim.Sound.success();
      appState = BolmutSim.Engine.createNewGame(draft);
      activeTab = "meja";
      mapExpanded = false;
      renderGameShell();
      BolmutSim.Sound.startMusicIfEnabled();
      toast(`Selamat bertugas, Bupati ${appState.profile.name}!`, "ok");
      if (!appState.onboardingSeen) openOnboardingModal();
    });

    root.querySelectorAll("[data-load-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-load-save");
        const found = BolmutSim.Engine.loadSaves().find((s) => s.id === id);
        if (found) {
          BolmutSim.Sound.chime();
          appState = found;
          activeTab = "meja";
          mapExpanded = false;
          renderGameShell();
          toast(`Melanjutkan pemerintahan Bupati ${appState.profile.name}.`, "ok");
        }
      });
    });

    root.querySelectorAll("[data-del-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-save");
        BolmutSim.Engine.deleteSave(id);
        BolmutSim.Sound.click();
        toast("Simpanan dihapus.", "warn");
        renderLanding();
      });
    });

    document.getElementById("btn-landing-audio").addEventListener("click", (e) => {
      const m = BolmutSim.Sound.toggleMute();
      e.currentTarget.textContent = m ? "🔇" : "🔊";
    });
    document.getElementById("btn-landing-help").addEventListener("click", () => { BolmutSim.Sound.click(); openHelpModal(); });
    document.getElementById("btn-landing-help2").addEventListener("click", () => { BolmutSim.Sound.click(); openHelpModal(); });
    document.getElementById("btn-landing-theme").addEventListener("click", () => { BolmutSim.Sound.click(); openThemeModal(); });
  }

  /* =====================================================================
     GAME SHELL (TOPBAR + 2D MAP + WORKSPACE)
     ===================================================================== */
  function renderGameShell() {
    const root = document.getElementById("app-root");
    const A = BolmutSim.Avatars;

    root.innerHTML = `
      <div class="game-screen ${mapExpanded ? "map-expanded" : ""} ${mapCollapsedMobile ? "map-collapsed" : ""}" id="game-screen">
        <header class="topbar pattern-bg" id="game-topbar"></header>
        <div class="mobile-map-toggle-bar">
          <span style="font-size:11.5px; font-weight:700; color:var(--text-muted);">Peta 2D Bolmut</span>
          <button class="btn btn-xs btn-soft" id="btn-mobile-map-toggle">${mapCollapsedMobile ? "🗺️ Tampilkan Peta" : "🗺️ Sembunyikan Peta"}</button>
        </div>
        <div class="game-body">
          <section class="map-pane" id="map-pane">
            <div class="map-header-badge">
              <strong>Peta Bolaang Mongondow Utara</strong>
              <span>6 kecamatan · 106 desa &amp; 1 kelurahan</span>
            </div>
            <div class="map-float-right">
              <button class="circle-icon-btn small" id="btn-map-audio" title="Suara">${BolmutSim.Sound.isMuted() ? "🔇" : "🔊"}</button>
              <button class="circle-icon-btn small accent" id="btn-map-help" title="Cara bermain">?</button>
            </div>
            <div class="map-canvas-wrap" id="map-canvas-wrap"></div>
            <div class="map-legend">
              <span class="legend-item"><span class="legend-dot" style="background:#d13232"></span>Darurat</span>
              <span class="legend-item"><span class="legend-dot" style="background:#1f78b4"></span>Layanan</span>
              <span class="legend-item"><span class="legend-dot" style="background:#d99b26"></span>Ekonomi</span>
              <span class="legend-item"><span class="legend-dot" style="background:#7b4fb2"></span>Sosial</span>
            </div>
            <div class="map-controls-bar">
              <button class="map-ctrl-btn active" id="btn-map-kab">Kabupaten</button>
              <button class="map-ctrl-btn" id="btn-map-boroko">Boroko</button>
              <button class="map-ctrl-btn" id="btn-map-dukungan">Dukungan</button>
              <button class="map-ctrl-btn" id="btn-map-expand">Perbesar</button>
            </div>
            <div class="map-zoom-controls">
              <button class="map-zoom-btn" id="btn-zoom-in" title="Perbesar">+</button>
              <button class="map-zoom-btn" id="btn-zoom-out" title="Perkecil">−</button>
              <button class="map-zoom-btn" id="btn-zoom-reset" title="Reset peta">⟲</button>
            </div>
          </section>

          <section class="work-pane">
            <nav class="nav-tabs-wrap" id="game-nav-wrap"></nav>
            <div class="work-scroll" id="game-work-scroll"></div>
          </section>
        </div>
      </div>`;

    // Map controls
    document.getElementById("btn-map-kab").addEventListener("click", () => {
      BolmutSim.Sound.click();
      BolmutSim.Map2D.setMode("wilayah");
      BolmutSim.Map2D.focusKabupaten();
      updateMapModeButtons("kab");
    });
    document.getElementById("btn-map-boroko").addEventListener("click", () => {
      BolmutSim.Sound.click();
      BolmutSim.Map2D.focusBoroko();
      updateMapModeButtons("boroko");
    });
    document.getElementById("btn-map-dukungan").addEventListener("click", () => {
      BolmutSim.Sound.click();
      const next = BolmutSim.Map2D.getMode() === "dukungan" ? "wilayah" : "dukungan";
      BolmutSim.Map2D.setMode(next);
      updateMapModeButtons(next === "dukungan" ? "dukungan" : "kab");
    });
    document.getElementById("btn-map-expand").addEventListener("click", (e) => {
      BolmutSim.Sound.click();
      mapExpanded = !mapExpanded;
      document.getElementById("game-screen").classList.toggle("map-expanded", mapExpanded);
      e.currentTarget.textContent = mapExpanded ? "Perkecil" : "Perbesar";
      e.currentTarget.classList.toggle("active", mapExpanded);
    });
    document.getElementById("btn-zoom-in").addEventListener("click", () => BolmutSim.Map2D.zoomBy(0.78));
    document.getElementById("btn-zoom-out").addEventListener("click", () => BolmutSim.Map2D.zoomBy(1.28));
    document.getElementById("btn-zoom-reset").addEventListener("click", () => BolmutSim.Map2D.focusKabupaten());
    document.getElementById("btn-map-audio").addEventListener("click", (e) => {
      const m = BolmutSim.Sound.toggleMute();
      e.currentTarget.textContent = m ? "🔇" : "🔊";
    });
    document.getElementById("btn-map-help").addEventListener("click", () => { BolmutSim.Sound.click(); openHelpModal(); });
    const mobToggle = document.getElementById("btn-mobile-map-toggle");
    if (mobToggle) {
      mobToggle.addEventListener("click", () => {
        mapCollapsedMobile = !mapCollapsedMobile;
        document.getElementById("game-screen").classList.toggle("map-collapsed", mapCollapsedMobile);
        mobToggle.textContent = mapCollapsedMobile ? "🗺️ Tampilkan Peta" : "🗺️ Sembunyikan Peta";
        BolmutSim.Sound.click();
      });
    }

    mountMap();
    refreshAll();
  }

  function updateMapModeButtons(active) {
    const kab = document.getElementById("btn-map-kab");
    const bor = document.getElementById("btn-map-boroko");
    const duk = document.getElementById("btn-map-dukungan");
    if (!kab) return;
    kab.classList.toggle("active", active === "kab");
    bor.classList.toggle("active", active === "boroko");
    duk.classList.toggle("active", BolmutSim.Map2D.getMode() === "dukungan");
  }

  function mountMap() {
    const target = document.getElementById("map-canvas-wrap");
    if (!target) return;
    BolmutSim.Map2D.mount(target, appState, {
      onClickIssue: (issueId) => openIssueModal(issueId),
      onSelectKec: () => {},
      onSelectLandmark: () => {},
      onOpenWilayahTab: (kecId) => {
        highlightedKecId = kecId;
        activeTab = "wilayah";
        if (mapExpanded) {
          mapExpanded = false;
          document.getElementById("game-screen").classList.remove("map-expanded");
          const expBtn = document.getElementById("btn-map-expand");
          if (expBtn) { expBtn.textContent = "Perbesar"; expBtn.classList.remove("active"); }
        }
        refreshAll();
      }
    });
  }

  function refreshAll() {
    if (!appState) return;
    renderTopbar();
    renderNavTabs();
    renderWorkspace();
    BolmutSim.Map2D.render(appState);
  }

  /* ---- Topbar ---- */
  function renderTopbar() {
    const el = document.getElementById("game-topbar");
    if (!el) return;
    const d = BolmutSim.Engine.getDateLabel(appState);
    const A = BolmutSim.Avatars;

    let blocks = "";
    for (let i = 0; i < appState.maxDays; i++) {
      blocks += `<span class="day-block ${i < appState.daysLeft ? "filled" : ""}" title="Hari kerja ${i + 1}"></span>`;
    }

    const stressCls = appState.stress >= 85 ? "danger" : appState.stress >= 60 ? "warn" : "";
    const satColor = appState.kepuasan >= 70 ? "#47d188" : appState.kepuasan >= 50 ? "#f2c24f" : "#eb5757";

    el.innerHTML = `
      <div class="topbar-left">
        <div class="topbar-emblem">${A.emblemSVG()}</div>
        <div class="topbar-avatar">${A.portraitSVG({ ...appState.profile, uniform: "bupati" })}</div>
        <div class="topbar-identity">
          <div class="topbar-name">${esc(appState.profile.name)}</div>
          <div class="topbar-role">Bupati Bolmut · ${BolmutSim.Engine.getDifficultyProfile(appState).label}</div>
        </div>
      </div>

      <div class="topbar-metrics">
        <div class="top-metric">
          <div class="top-metric-label"><span>Kepuasan</span><span>${appState.kepuasan}%</span></div>
          <div class="top-bar-track"><div class="top-bar-fill" style="width:${appState.kepuasan}%; background:${satColor}"></div></div>
        </div>
        <div class="top-pill-row">
          <span class="top-stat-pill" title="Kepercayaan publik">🤝 ${appState.kepercayaan}%</span>
          <span class="top-stat-pill ${stressCls}" title="Tingkat stres">😰 ${appState.stress}</span>
          <span class="top-stat-pill" title="Kas operasional daerah">Rp${appState.kasDaerah.toFixed(1)}M</span>
        </div>
      </div>

      <div class="topbar-right">
        <div class="days-block-wrap">
          <div class="days-blocks">${blocks}</div>
          <div class="date-text">${d.label}, sisa ${appState.daysLeft} hari</div>
        </div>
        <button class="btn-endweek" id="btn-end-week">Akhiri<br/>pekan</button>
        <button class="btn-menu-top" id="btn-open-menu">Menu</button>
      </div>`;

    document.getElementById("btn-end-week").addEventListener("click", () => {
      if (appState.gameOver) { openGameOverModal(); return; }
      const res = BolmutSim.Engine.endWeek(appState);
      BolmutSim.Sound.weekEnd();
      refreshAll();
      if (res.gameOver) openGameOverModal();
      else openWeekRecapModal(res);
      celebrateBadges(res.badges);
    });

    document.getElementById("btn-open-menu").addEventListener("click", () => {
      BolmutSim.Sound.click();
      openMenuModal();
    });
  }

  /* ---- Nav Tabs ---- */
  function renderNavTabs() {
    const wrap = document.getElementById("game-nav-wrap");
    if (!wrap) return;
    const deskCount = appState.activeIssues.length + appState.approvals.length + appState.invitations.length;
    const wgCount = appState.warganet.filter((w) => !w.replied).length;
    const dprdBadge = appState.apbd.passedYear !== BolmutSim.Engine.getDateLabel(appState).year ? "!" : "";

    wrap.innerHTML = `<div class="nav-tabs">${TABS.map((t) => {
      let badge = "";
      if (t.id === "meja" && deskCount > 0) badge = `<span class="nav-tab-badge">${deskCount}</span>`;
      else if (t.id === "warga" && wgCount > 0 && appState.warganetRepliesLeft > 0) badge = `<span class="nav-tab-badge">${appState.warganetRepliesLeft}</span>`;
      else if (t.id === "dprd" && dprdBadge) badge = `<span class="nav-tab-badge">${dprdBadge}</span>`;
      return `<button class="nav-tab-btn ${activeTab === t.id ? "active" : ""}" data-tab="${t.id}">
        <span class="nav-tab-icon">${t.icon}</span>
        <span>${t.label}</span>
        ${badge}
      </button>`;
    }).join("")}</div>`;

    wrap.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-tab");
        BolmutSim.Sound.click();
        refreshAll();
        const sc = document.getElementById("game-work-scroll");
        if (sc) sc.scrollTop = 0;
      });
    });
  }

  /* ---- Workspace Router ---- */
  function renderWorkspace() {
    const el = document.getElementById("game-work-scroll");
    if (!el) return;
    switch (activeTab) {
      case "meja": el.innerHTML = viewMeja(); bindMeja(); break;
      case "kegiatan": el.innerHTML = viewKegiatan(); bindKegiatan(); break;
      case "wilayah": el.innerHTML = viewWilayah(); bindWilayah(); break;
      case "opd": el.innerHTML = viewOpd(); bindOpd(); break;
      case "staf": el.innerHTML = viewStaf(); bindStaf(); break;
      case "pendapatan": el.innerHTML = viewPendapatan(); bindPendapatan(); break;
      case "dprd": el.innerHTML = viewDprd(); bindDprd(); break;
      case "warga": el.innerHTML = viewWarga(); bindWarga(); break;
      case "dompet": el.innerHTML = viewDompet(); bindDompet(); break;
      case "misi": el.innerHTML = viewMisi(); bindMisi(); break;
      case "daerah": el.innerHTML = viewDaerah(); break;
      default: el.innerHTML = viewMeja(); bindMeja();
    }
  }

  /* =====================================================================
     TAB 1: MEJA KERJA
     ===================================================================== */
  function viewMeja() {
    const A = BolmutSim.Avatars;
    const m = appState.weeklyMission;

    const prof = BolmutSim.Engine.getDifficultyProfile(appState);
    const delLeft = Math.max(0, prof.maxDelegationsPerWeek - (appState.weeklyDelegationsUsed || 0));
    const delLbl = prof.delegationCost > 0 ? `Rp${prof.delegationCost.toFixed(1)}M · sisa ${delLeft}` : `0 hari · sisa ${delLeft}`;

    const issuesHtml = appState.activeIssues.length
      ? appState.activeIssues.map((iss) => {
          const k = BolmutSim.Data.getKecamatan(iss.kecamatanId);
          const opd = BolmutSim.Data.getOpd(iss.recommendedOpd);
          return `<div class="issue-card cat-${iss.category}">
            <div class="issue-head">
              <h4 class="issue-title">${esc(iss.title)}</h4>
              <span class="tag tag-${iss.category}">${catLabel(iss.category)}</span>
            </div>
            <div class="issue-meta">
              <span>📍 ${esc(iss.desa)}, Kec. ${esc(k.name)}</span>
              <span>· OPD saran: <strong>${esc(opd.short)}</strong></span>
              ${iss.isDynamic ? `<span class="tag tag-warn">Dinamis</span>` : ""}
              ${iss.inspected ? `<span class="tag tag-ok">✓ Sudah ditinjau</span>` : ""}
            </div>
            <p class="issue-summary">${esc(iss.summary)}</p>
            <div class="issue-actions">
              <button class="btn btn-sm btn-primary" data-open-issue="${iss.id}">Tangani langsung</button>
              <button class="btn btn-sm btn-outline" data-quick-delegate="${iss.id}" ${delLeft <= 0 || appState.kasDaerah < prof.delegationCost ? "disabled" : ""}>Disposisi ke ${esc(opd.short)} (${delLbl})</button>
            </div>
          </div>`;
        }).join("")
      : `<div class="empty-state">Semua masalah wilayah pekan ini sudah tertangani! Anda dapat menjalankan kegiatan lapangan atau menekan <strong>Akhiri pekan</strong>.</div>`;

    const approvalsHtml = appState.approvals.length
      ? appState.approvals.map((app) => `
        <div class="card">
          <div class="card-title-row" style="margin-bottom:4px">
            <h3 style="font-size:13.5px">${esc(app.title)}</h3>
            <span class="tag ${app.risk === "rawan" ? "tag-bad" : "tag-ok"}">${app.risk === "rawan" ? "⚠️ Perlu cermat" : "Usulan OPD"}</span>
          </div>
          <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:5px;">Dari: <strong>${esc(app.sender)}</strong></div>
          <p style="margin:0 0 8px; font-size:12px; color:var(--text-muted);">${esc(app.summary)}</p>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <button class="btn btn-xs btn-primary" data-approve="${app.id}|setujui">Setujui</button>
            <button class="btn btn-xs btn-soft" data-approve="${app.id}|catatan">Setujui dgn catatan</button>
            <button class="btn btn-xs btn-danger" data-approve="${app.id}|kembalikan">Kembalikan</button>
          </div>
        </div>`).join("")
      : `<div class="empty-state">Tidak ada berkas persetujuan yang menunggu.</div>`;

    const invHtml = appState.invitations.length
      ? appState.invitations.map((inv) => `
        <div class="card">
          <div class="card-title-row" style="margin-bottom:4px">
            <h3 style="font-size:13.5px">📩 ${esc(inv.title)}</h3>
            <span class="tag ${inv.urgency === "Tinggi" ? "tag-warn" : "tag-neutral"}">${inv.urgency}</span>
          </div>
          <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:8px;">Lokasi: ${esc(inv.loc)}</div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <button class="btn btn-xs btn-primary" data-inv="${inv.id}|hadir" ${appState.daysLeft < 1 ? "disabled" : ""}>Hadiri sendiri (1 hari)</button>
            <button class="btn btn-xs btn-soft" data-inv="${inv.id}|wakilkan">Wakilkan ke Wabup/Sekda (0 hari)</button>
            <button class="btn btn-xs btn-outline" data-inv="${inv.id}|tolak">Tolak</button>
          </div>
        </div>`).join("")
      : `<div class="empty-state">Tidak ada undangan tertunda pekan ini.</div>`;

    return `
      <div class="section-header">
        <h2>Meja kerja Bupati</h2>
        <p>Tentukan prioritas pembangunan, tangani isu masyarakat, dan tandatangani berkas dengan cermat.</p>
      </div>

      <div class="desk-banner">
        <div class="desk-banner-art">
          ${A.deskBannerSVG()}
          <div class="desk-avatar-float">${A.portraitSVG({ ...appState.profile, uniform: "bupati" })}</div>
        </div>
        <div class="desk-tiles">
          <div class="desk-tile" data-scroll-to="sec-issues">
            ${appState.activeIssues.length ? `<span class="desk-tile-count">${appState.activeIssues.length}</span>` : ""}
            <div class="desk-tile-icon">📍</div>
            <div class="desk-tile-label">Masalah</div>
            <div class="desk-tile-val">${appState.activeIssues.length} aktif</div>
          </div>
          <div class="desk-tile" data-scroll-to="sec-approvals">
            ${appState.approvals.length ? `<span class="desk-tile-count">${appState.approvals.length}</span>` : ""}
            <div class="desk-tile-icon">📋</div>
            <div class="desk-tile-label">Persetujuan</div>
            <div class="desk-tile-val">${appState.approvals.length} berkas</div>
          </div>
          <div class="desk-tile" data-scroll-to="sec-invitations">
            ${appState.invitations.length ? `<span class="desk-tile-count">${appState.invitations.length}</span>` : ""}
            <div class="desk-tile-icon">📩</div>
            <div class="desk-tile-label">Undangan</div>
            <div class="desk-tile-val">${appState.invitations.length} agenda</div>
          </div>
          <div class="desk-tile">
            <div class="desk-tile-icon">🗓️</div>
            <div class="desk-tile-label">Sisa hari</div>
            <div class="desk-tile-val">${appState.daysLeft} dari ${appState.maxDays}</div>
          </div>
        </div>
      </div>

      ${appState.activeCrisis ? `<div class="crisis-banner">
        <div class="event-banner-left">
          <div class="crisis-banner-icon">${appState.activeCrisis.icon}</div>
          <div>
            <div class="crisis-banner-kicker">🚨 Breaking News · ${esc(appState.activeCrisis.tag)}</div>
            <div class="crisis-banner-title">${esc(appState.activeCrisis.title)}</div>
            <div class="crisis-banner-sub">${esc(appState.activeCrisis.summary)}</div>
          </div>
        </div>
        <button class="btn btn-sm btn-danger" id="btn-open-crisis" style="flex-shrink:0;">Tangani Krisis</button>
      </div>` : ""}

      ${appState.activeEvent ? `<div class="event-banner">
        <div class="event-banner-left">
          <div class="event-banner-icon">${appState.activeEvent.icon}</div>
          <div>
            <div class="event-banner-kicker">${esc(appState.activeEvent.badge)}</div>
            <div class="event-banner-title">${esc(appState.activeEvent.title)}</div>
            <div class="event-banner-sub">${esc(appState.activeEvent.summary)}</div>
          </div>
        </div>
        <button class="btn btn-sm btn-primary" id="btn-open-event" style="flex-shrink:0;">Tentukan Sikap</button>
      </div>` : ""}

      ${m ? `<div class="mission-banner">
        <div class="mission-banner-left">
          <div class="mission-icon">${m.claimed ? "✅" : "🎯"}</div>
          <div>
            <div class="mission-title">Misi pekan ini: ${m.progress} dari ${m.target} ${m.claimed ? "· Tuntas!" : ""}</div>
            <div class="mission-sub">${esc(m.title)}</div>
          </div>
        </div>
        <div class="mission-points">
          <strong>${appState.pengabdianPoints}</strong>
          <span>poin</span>
        </div>
      </div>` : ""}

      <div class="tip-banner">
        💡 <strong>Tips:</strong> Klik pin berwarna langsung di peta 2D kiri atau tombol <em>Tangani langsung</em>. Gunakan <strong>Tinjau lapangan dulu</strong> (1 hari) untuk mengungkap kebijakan paling efektif &amp; bonus dukungan wilayah.
      </div>

      <div class="group-heading" id="sec-issues">
        <span>🚨 Masalah untuk Anda (${appState.activeIssues.length})</span>
      </div>
      ${issuesHtml}

      <div class="group-heading" id="sec-approvals">
        <span>✍️ Menunggu persetujuan Anda (${appState.approvals.length})</span>
      </div>
      ${approvalsHtml}

      <div class="group-heading" id="sec-invitations">
        <span>📨 Undangan &amp; agenda pimpinan (${appState.invitations.length})</span>
      </div>
      ${invHtml}`;
  }

  function bindMeja() {
    const crsBtn = document.getElementById("btn-open-crisis");
    if (crsBtn) {
      crsBtn.addEventListener("click", () => openCrisisModal());
    }
    const evtBtn = document.getElementById("btn-open-event");
    if (evtBtn) {
      evtBtn.addEventListener("click", () => openEventModal());
    }
    document.querySelectorAll("[data-scroll-to]").forEach((tile) => {
      tile.addEventListener("click", () => {
        const target = document.getElementById(tile.getAttribute("data-scroll-to"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    document.querySelectorAll("[data-open-issue]").forEach((btn) => {
      btn.addEventListener("click", () => openIssueModal(btn.getAttribute("data-open-issue")));
    });
    document.querySelectorAll("[data-quick-delegate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-quick-delegate");
        const iss = appState.activeIssues.find((i) => i.id === id);
        if (!iss) return;
        const res = BolmutSim.Engine.delegateIssue(appState, id, iss.recommendedOpd);
        if (!res.ok) { toast(res.msg, "warn"); BolmutSim.Sound.warn(); return; }
        BolmutSim.Sound.stamp();
        toast(res.msg, "ok");
        celebrateBadges(res.badges);
        refreshAll();
      });
    });
    document.querySelectorAll("[data-approve]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [id, act] = btn.getAttribute("data-approve").split("|");
        const res = BolmutSim.Engine.decideApproval(appState, id, act);
        if (res.kind === "bad") BolmutSim.Sound.warn();
        else BolmutSim.Sound.stamp();
        toast(res.msg, res.kind === "bad" ? "bad" : "ok");
        celebrateBadges(res.badges);
        refreshAll();
      });
    });
    document.querySelectorAll("[data-inv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [id, mode] = btn.getAttribute("data-inv").split("|");
        const res = BolmutSim.Engine.respondInvitation(appState, id, mode);
        if (!res.ok) { toast(res.msg, "warn"); BolmutSim.Sound.warn(); return; }
        BolmutSim.Sound.chime();
        toast(res.msg, "ok");
        celebrateBadges(res.badges);
        refreshAll();
      });
    });
  }

  /* =====================================================================
     TAB 2: KEGIATAN
     ===================================================================== */
  function viewKegiatan() {
    const acts = BolmutSim.Scenarios.ACTIVITIES;
    const renderCards = (grp) => acts.filter((a) => a.group === grp).map((a) => {
      const done = a.oncePerWeek && appState.weeklyActivitiesDone.includes(a.id);
      const disabled = done || a.days > appState.daysLeft || a.cost > appState.kasDaerah || a.personalCost > appState.dompet.savings;
      return `<div class="card" style="margin-bottom:0; display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:4px;">
            <strong style="font-size:13.5px; color:var(--primary);">${a.icon} ${esc(a.title)}</strong>
            <span class="tag ${a.days === 0 ? "tag-ok" : "tag-neutral"}">${a.days} hari</span>
          </div>
          <p style="margin:0 0 8px; font-size:12px; color:var(--text-muted);">${esc(a.desc)}</p>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
          <span style="font-size:11px; color:var(--text-soft); font-weight:700;">
            ${a.cost ? `Kas Rp${a.cost.toFixed(1)}M` : a.personalCost ? `Pribadi Rp${a.personalCost.toFixed(1)}jt` : "Gratis"}
            ${a.eff.stres < 0 ? ` · Stres ${a.eff.stres}` : ""}
          </span>
          <button class="btn btn-xs ${grp === "kerja" ? "btn-primary" : "btn-accent"}" data-do-act="${a.id}" ${disabled ? "disabled" : ""}>${done ? "Sudah" : "Jalankan"}</button>
        </div>
      </div>`;
    }).join("");

    return `
      <div class="section-header">
        <h2>Kegiatan &amp; Pemulihan</h2>
        <p>Jaga keseimbangan antara kerja lapangan membangun Bolmut dan kesehatan pribadi Anda (Stres: <strong>${appState.stress}/100</strong>).</p>
      </div>
      <div class="card">
        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:800; margin-bottom:5px;">
          <span>Tingkat Stres Kepala Daerah</span>
          <span>${appState.stress}/100 ${appState.stress >= 85 ? "· ⚠️ Risiko kehilangan hari!" : appState.stress >= 60 ? "· Perlu rehat" : "· Prima"}</span>
        </div>
        <div class="progress-track"><div class="progress-fill ${appState.stress >= 80 ? "bad" : appState.stress >= 55 ? "warn" : "ok"}" style="width:${appState.stress}%"></div></div>
      </div>

      <div class="group-heading">🏛️ Kinerja, Pengawasan &amp; Lapangan</div>
      <div class="grid-2">${renderCards("kerja")}</div>

      <div class="group-heading" style="margin-top:18px">🌴 Rehat &amp; Kuliner Khas Bolmut</div>
      <div class="grid-2">${renderCards("santai")}</div>`;
  }

  function bindKegiatan() {
    document.querySelectorAll("[data-do-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = BolmutSim.Engine.doActivity(appState, btn.getAttribute("data-do-act"));
        if (!res.ok) { toast(res.msg, "warn"); BolmutSim.Sound.warn(); return; }
        BolmutSim.Sound.chime();
        toast(res.msg, "ok");
        celebrateBadges(res.badges);
        refreshAll();
      });
    });
  }

  /* =====================================================================
     TAB 3: WILAYAH (6 KECAMATAN, 106 DESA & 1 KELURAHAN)
     ===================================================================== */
  function viewWilayah() {
    const D = BolmutSim.Data;
    const avgSup = Math.round(appState.kecamatan.reduce((a, b) => a + b.support, 0) / appState.kecamatan.length);
    const q = desaSearch.trim().toLowerCase();
    const totalDesaCount = D.KECAMATAN.reduce((a, k) => a + (k.desas ? k.desas.length : 0), 0);

    const cards = D.KECAMATAN.map((k) => {
      const st = appState.kecamatan.find((x) => x.id === k.id);
      const sup = st ? st.support : k.initialSupport;
      const cnt = appState.activeIssues.filter((i) => i.kecamatanId === k.id).length;
      const isHi = highlightedKecId === k.id;
      const allDesas = k.desas || [];
      const matchedDesas = q ? allDesas.filter((d) => d.name.toLowerCase().includes(q)) : allDesas;
      if (q && !matchedDesas.length && !k.name.toLowerCase().includes(q)) return "";
      const desaList = (q ? matchedDesas : allDesas);

      return `<div class="card" style="${isHi ? "border:2px solid var(--accent); background:var(--accent-soft);" : ""}">
        <div class="card-title-row" style="margin-bottom:6px">
          <h3>${k.isCountyCapital ? "⭐ " : ""}Kec. ${esc(k.name)}</h3>
          <span class="tag ${sup >= 68 ? "tag-ok" : sup >= 50 ? "tag-warn" : "tag-bad"}">Dukungan ${sup}%</span>
        </div>
        <div class="progress-track" style="margin-bottom:8px"><div class="progress-fill ${barClass(sup)}" style="width:${sup}%"></div></div>
        <div style="font-size:12px; color:var(--text-muted); margin-bottom:4px;">
          <strong>Ibu kota:</strong> ${esc(k.capital)} · <strong>${k.desaCount} desa${k.kelCount ? `, ${k.kelCount} kelurahan` : ""}</strong> · ${cnt} isu aktif
        </div>
        <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:6px;">${esc(k.character)}</div>
        <div style="font-size:11.5px; margin-bottom:6px;"><strong>Prioritas:</strong> ${esc(k.priority)}</div>
        <details class="desa-details" ${q ? "open" : ""}>
          <summary>📋 Daftar lengkap ${desaList.length} desa/kelurahan</summary>
          <div style="display:flex; flex-wrap:wrap; gap:4px; margin-bottom:8px;">
            ${desaList.map((d) => `<span class="tag ${q && d.name.toLowerCase().includes(q) ? "tag-ok" : "tag-neutral"}">${esc(d.name)}</span>`).join("")}
          </div>
        </details>
        <button class="btn btn-xs btn-soft" data-focus-kec="${k.id}" style="margin-top:4px;">🔍 Sorot di Peta</button>
      </div>`;
    }).join("") || `<div class="empty-state">Nama desa atau kecamatan tidak ditemukan.</div>`;

    return `
      <div class="section-header">
        <h2>Wilayah Administratif Bolmut</h2>
        <p>Daftar lengkap 6 kecamatan, 106 desa, dan 1 kelurahan (Kelurahan Bintauna) di pesisir utara Sulawesi.</p>
      </div>
      <div class="grid-3" style="margin-bottom:12px">
        <div class="kpi-card"><div class="kpi-label">Kecamatan</div><div class="kpi-value">6</div><div class="kpi-sub">Ibu kota: Boroko</div></div>
        <div class="kpi-card"><div class="kpi-label">Desa &amp; Kelurahan</div><div class="kpi-value">${totalDesaCount}</div><div class="kpi-sub">106 desa · 1 kelurahan</div></div>
        <div class="kpi-card"><div class="kpi-label">Rata-rata Dukungan</div><div class="kpi-value">${avgSup}%</div><div class="kpi-sub">Seluruh Bolmut</div></div>
      </div>
      <div class="filter-bar">
        <input class="input" id="desa-search-input" type="search" placeholder="Cari nama desa / kelurahan (misal: Ampeng Sembeka, Vahuta, Tanjung Labou)..." value="${esc(desaSearch)}"/>
      </div>
      <div id="wilayah-cards-container">${cards}</div>`;
  }

  function bindWilayah() {
    const inp = document.getElementById("desa-search-input");
    if (inp) {
      inp.addEventListener("input", (e) => {
        desaSearch = e.target.value;
        const pos = inp.selectionStart;
        renderWorkspace();
        const nextInp = document.getElementById("desa-search-input");
        if (nextInp) { nextInp.focus(); try { nextInp.setSelectionRange(pos, pos); } catch (_) {} }
      });
    }
    document.querySelectorAll("[data-focus-kec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-focus-kec");
        highlightedKecId = id;
        BolmutSim.Map2D.selectKecamatan(id);
        BolmutSim.Sound.click();
        refreshAll();
      });
    });
  }

  /* =====================================================================
     TAB 4: OPD (25 PERANGKAT DAERAH)
     ===================================================================== */
  function buildOpdListHtml() {
    const filtered = BolmutSim.Data.OPDS.filter((o) => {
      const q = opdSearch.trim().toLowerCase();
      const matchQ = !q || o.name.toLowerCase().includes(q) || o.head.toLowerCase().includes(q) || o.short.toLowerCase().includes(q);
      const matchC = opdCatFilter === "semua" || o.category === opdCatFilter;
      return matchQ && matchC;
    });

    return filtered.map((o) => {
      const st = appState.opds.find((x) => x.id === o.id) || o;
      const headName = (appState.opdHeads && appState.opdHeads[o.id]) || o.head;
      const rotReady = (appState.opdRotateCooldown && appState.opdRotateCooldown[o.id]) || 0;
      const rotDisabled = appState.daysLeft < 1 || appState.kasDaerah < 0.6 || appState.week < rotReady;
      return `<div class="item-row" style="flex-direction:column; align-items:stretch; gap:8px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <div class="item-avatar">${BolmutSim.Avatars.portraitSVG({ style: o.style, skinTone: o.skinTone, uniform: "asn" })}</div>
          <div style="flex:1; min-width:0;">
            <div style="display:flex; justify-content:space-between; gap:6px; align-items:center;">
              <strong style="font-size:13px; color:var(--primary);">${esc(o.name)}</strong>
              <span class="tag tag-neutral">${esc(o.category)}</span>
            </div>
            <div style="font-size:11.5px; color:var(--text-muted);">Kepala: ${esc(headName)}${appState.opdHeads && appState.opdHeads[o.id] ? ` <span class="tag tag-ok" style="font-size:9.5px;">Baru</span>` : ""}</div>
          </div>
        </div>
        <div class="grid-2" style="gap:10px;">
          <div>
            <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:700; margin-bottom:2px;"><span>Kinerja</span><span>${st.kinerja}%</span></div>
            <div class="progress-track"><div class="progress-fill ${barClass(st.kinerja)}" style="width:${st.kinerja}%"></div></div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:700; margin-bottom:2px;"><span>Hubungan</span><span>${st.hubungan}%</span></div>
            <div class="progress-track"><div class="progress-fill info" style="width:${st.hubungan}%"></div></div>
          </div>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn btn-xs btn-primary" data-opd-act="${o.id}|evaluasi" ${appState.daysLeft < 1 ? "disabled" : ""}>Evaluasi tegas (1 hari, +7 kinerja)</button>
          <button class="btn btn-xs btn-soft" data-opd-act="${o.id}|koordinasi" ${appState.daysLeft < 1 ? "disabled" : ""}>Koordinasi akrab (1 hari, +9 hubungan)</button>
          <button class="btn btn-xs btn-outline" data-opd-rotate="${o.id}" ${rotDisabled ? "disabled" : ""}>${appState.week < rotReady ? `Rotasi (Pekan ${rotReady})` : "🔄 Rotasi Kadis (1 hari · Rp0,6M)"}</button>
        </div>
      </div>`;
    }).join("") || `<div class="empty-state">OPD tidak ditemukan.</div>`;
  }

  function viewOpd() {
    const cats = ["semua", ...Array.from(new Set(BolmutSim.Data.OPDS.map((o) => o.category)))];
    return `
      <div class="section-header">
        <h2>Direktori 25 OPD Bolmut</h2>
        <p>Kinerja perangkat daerah menentukan keberhasilan disposisi isu dan laju penerimaan daerah.</p>
      </div>
      <div class="filter-bar">
        <input class="input" id="opd-search-input" type="search" placeholder="Cari dinas, badan, atau nama kepala OPD..." value="${esc(opdSearch)}"/>
        <select class="select" id="opd-cat-select" style="width:auto; min-width:150px;">
          ${cats.map((c) => `<option value="${esc(c)}" ${opdCatFilter === c ? "selected" : ""}>${c === "semua" ? "Semua bidang" : esc(c)}</option>`).join("")}
        </select>
      </div>
      <div id="opd-list-container">${buildOpdListHtml()}</div>`;
  }

  function bindOpdListActions() {
    document.querySelectorAll("[data-opd-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [id, act] = btn.getAttribute("data-opd-act").split("|");
        const res = BolmutSim.Engine.opdAction(appState, id, act);
        if (!res.ok) { toast(res.msg, "warn"); return; }
        BolmutSim.Sound.chime();
        toast(res.msg, "ok");
        refreshAll();
      });
    });
    document.querySelectorAll("[data-opd-rotate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = BolmutSim.Engine.rotateOpdHead(appState, btn.getAttribute("data-opd-rotate"));
        if (!res.ok) { toast(res.msg, "warn"); BolmutSim.Sound.warn(); return; }
        BolmutSim.Sound.stamp();
        toast(res.msg, "ok");
        celebrateBadges(res.badges);
        refreshAll();
      });
    });
  }

  function bindOpd() {
    const updateList = () => {
      const box = document.getElementById("opd-list-container");
      if (!box) return;
      box.innerHTML = buildOpdListHtml();
      bindOpdListActions();
    };
    document.getElementById("opd-search-input").addEventListener("input", (e) => {
      opdSearch = e.target.value;
      updateList();
    });
    document.getElementById("opd-cat-select").addEventListener("change", (e) => {
      opdCatFilter = e.target.value;
      updateList();
    });
    bindOpdListActions();
  }

  /* =====================================================================
     TAB 5: STAF PRIBADI & WAKIL BUPATI
     ===================================================================== */
  function viewStaf() {
    const cards = BolmutSim.Data.STAFF.map((meta) => {
      const st = appState.staff.find((x) => x.id === meta.id) || meta;
      return `<div class="card">
        <div style="display:flex; gap:12px; align-items:center; margin-bottom:10px;">
          <div class="item-avatar" style="width:48px; height:48px;">${BolmutSim.Avatars.portraitSVG({ style: meta.style, skinTone: meta.skinTone, uniform: "asn" })}</div>
          <div style="flex:1;">
            <strong style="font-size:14px; color:var(--primary);">${esc(meta.role)}</strong>
            <div style="font-size:12px; color:var(--text-muted);">${esc(meta.name)}</div>
          </div>
          <span class="tag ${st.semangat >= 65 ? "tag-ok" : "tag-warn"}">Semangat ${st.semangat}%</span>
        </div>
        <div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill ${barClass(st.semangat)}" style="width:${st.semangat}%"></div></div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <label class="switch-label">
            <input type="checkbox" data-staff-auto="${meta.id}" ${st.autoTask ? "checked" : ""}/>
            <span>${esc(meta.taskLabel)}</span>
          </label>
          <button class="btn btn-xs btn-accent" data-staff-boost="${meta.id}" ${appState.dompet.operational < 0.8 ? "disabled" : ""}>Beri apresiasi (Rp0,8jt ops)</button>
        </div>
      </div>`;
    }).join("");

    return `
      <div class="section-header">
        <h2>Staf Pimpinan &amp; Wakil Bupati</h2>
        <p>Aktifkan tugas otomatis mingguan agar pemerintahan tetap lancar bahkan saat pekan sibuk.</p>
      </div>
      <div class="card" style="background:var(--primary-soft); border-color:var(--primary-light);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
          <div>
            <strong style="font-size:14px; color:var(--primary);">🤝 Wakil Bupati: ${esc(appState.profile.deputyName)}</strong>
            <div style="font-size:12px; color:var(--text-muted);">Kekompakan dwitunggal Bupati–Wabup mendukung kelancaran perwakilan undangan &amp; koordinasi OPD.</div>
          </div>
          <strong style="font-size:20px; color:var(--primary);">${appState.deputyCohesion}%</strong>
        </div>
        <div class="progress-track" style="margin-top:8px;"><div class="progress-fill ok" style="width:${appState.deputyCohesion}%"></div></div>
      </div>
      <div style="font-size:12px; color:var(--text-muted); margin-bottom:10px;">Saldo Dana Operasional Pribadi: <strong>Rp${appState.dompet.operational.toFixed(1)} juta</strong></div>
      ${cards}`;
  }

  function bindStaf() {
    document.querySelectorAll("[data-staff-auto]").forEach((chk) => {
      chk.addEventListener("change", () => {
        BolmutSim.Engine.toggleStaffAuto(appState, chk.getAttribute("data-staff-auto"));
        BolmutSim.Sound.click();
        toast("Pengaturan tugas otomatis diperbarui.", "ok");
      });
    });
    document.querySelectorAll("[data-staff-boost]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = BolmutSim.Engine.motivateStaff(appState, btn.getAttribute("data-staff-boost"));
        if (!res.ok) { toast(res.msg, "warn"); return; }
        BolmutSim.Sound.success();
        toast(res.msg, "ok");
        refreshAll();
      });
    });
  }

  /* =====================================================================
     TAB 6: PENDAPATAN & BUMD
     ===================================================================== */
  function viewPendapatan() {
    const pct = Math.min(100, Math.round((appState.padRealized / appState.padTarget) * 100));
    const bumdHtml = BolmutSim.Data.BUMDS.map((meta) => {
      const b = appState.bumds.find((x) => x.id === meta.id) || meta;
      return `<div class="card">
        <div class="card-title-row" style="margin-bottom:4px">
          <h3>${esc(meta.name)}</h3>
          <span class="tag ${b.health >= 70 ? "tag-ok" : "tag-warn"}">Kesehatan ${b.health}%</span>
        </div>
        <p style="margin:0 0 8px; font-size:12px; color:var(--text-muted);">${esc(meta.desc)}</p>
        <div class="progress-track" style="margin-bottom:8px;"><div class="progress-fill info" style="width:${b.health}%"></div></div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span style="font-size:12px; font-weight:700;">Proyeksi dividen: <strong>Rp${b.dividend.toFixed(1)} M/thn</strong></span>
          <button class="btn btn-xs btn-primary" data-invest-bumd="${meta.id}" ${appState.kasDaerah < 2.5 ? "disabled" : ""}>Suntik modal (Rp2,5 M)</button>
        </div>
      </div>`;
    }).join("");

    return `
      <div class="section-header">
        <h2>Pendapatan Asli Daerah (PAD) &amp; BUMD</h2>
        <p>Kelola target PAD tahunan dan dorong kemandirian fiskal Kabupaten Bolaang Mongondow Utara.</p>
      </div>
      <div class="grid-3" style="margin-bottom:12px;">
        <div class="kpi-card"><div class="kpi-label">Realisasi PAD</div><div class="kpi-value">Rp${appState.padRealized.toFixed(1)}M</div><div class="kpi-sub">${pct}% dari target</div></div>
        <div class="kpi-card"><div class="kpi-label">Target Tahunan</div><div class="kpi-value">Rp${appState.padTarget.toFixed(1)}M</div><div class="kpi-sub">Mode: ${appState.padAmbition}</div></div>
        <div class="kpi-card"><div class="kpi-label">Kas Operasional</div><div class="kpi-value">Rp${appState.kasDaerah.toFixed(1)}M</div><div class="kpi-sub">Siap dipakai</div></div>
      </div>
      <div class="card">
        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:800; margin-bottom:5px;">
          <span>Capaian PAD Tahun Berjalan</span><span>${pct}%</span>
        </div>
        <div class="progress-track" style="height:12px; margin-bottom:12px;"><div class="progress-fill ok" style="width:${pct}%"></div></div>
        <div style="font-size:12px; font-weight:700; margin-bottom:6px;">Pilih tingkat ambisi target PAD:</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="chip-btn ${appState.padAmbition === "aman" ? "active" : ""}" data-pad-amb="aman">Aman (Rp32 M)</button>
          <button class="chip-btn ${appState.padAmbition === "wajar" ? "active" : ""}" data-pad-amb="wajar">Wajar (Rp38 M)</button>
          <button class="chip-btn ${appState.padAmbition === "ambisius" ? "active" : ""}" data-pad-amb="ambisius">Ambisius (Rp46 M · -2%/pekan)</button>
        </div>
      </div>
      <div class="group-heading">🏢 BUMD &amp; Unit Usaha Daerah</div>
      ${bumdHtml}`;
  }

  function bindPendapatan() {
    document.querySelectorAll("[data-pad-amb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        BolmutSim.Engine.setPadAmbition(appState, btn.getAttribute("data-pad-amb"));
        BolmutSim.Sound.click();
        toast("Target ambisi PAD diperbarui.", "ok");
        refreshAll();
      });
    });
    document.querySelectorAll("[data-invest-bumd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = BolmutSim.Engine.investBumd(appState, btn.getAttribute("data-invest-bumd"));
        if (!res.ok) { toast(res.msg, "warn"); return; }
        BolmutSim.Sound.success();
        toast(res.msg, "ok");
        refreshAll();
      });
    });
  }

  /* =====================================================================
     TAB 7: DPRD KAB. BOLMUT (20 KURSI) & KALKULATOR APBD
     ===================================================================== */
  function buildHemicycleSVG() {
    const D = BolmutSim.Data;
    const seats = [];
    D.FACTIONS.forEach((f) => {
      for (let i = 0; i < f.seats; i++) seats.push({ color: f.color, faction: f.name });
    });
    // Arrange 20 seats neatly in 2 concentric semicircular rows (outer 12, inner 8)
    const cx = 180, cy = 148;
    const rowCfg = [
      { count: 8, radius: 74 },
      { count: 12, radius: 112 }
    ];
    let idx = 0;
    let dots = "";
    rowCfg.forEach((row) => {
      for (let i = 0; i < row.count; i++) {
        const angle = Math.PI - (i / (row.count - 1)) * Math.PI;
        const x = cx + Math.cos(angle) * row.radius;
        const y = cy - Math.sin(angle) * row.radius;
        const seat = seats[idx++] || { color: "#999", faction: "" };
        dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10.5" fill="${seat.color}" stroke="#ffffff" stroke-width="2"><title>${esc(seat.faction)}</title></circle>`;
      }
    });
    return `<svg viewBox="0 0 360 172" style="width:100%; max-width:360px; height:auto;">
      <path d="M40 150 A140 140 0 0 1 320 150" fill="none" stroke="var(--border)" stroke-width="2" stroke-dasharray="4 4"/>
      ${dots}
      <text x="${cx}" y="${cy - 14}" text-anchor="middle" font-size="24" font-weight="900" fill="var(--primary)">20</text>
      <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-muted)">Kursi DPRD Bolmut</text>
    </svg>`;
  }

  function viewDprd() {
    const val = BolmutSim.Engine.validateApbd(appState.apbd);
    const curYear = BolmutSim.Engine.getDateLabel(appState).year;
    const alreadyPassed = appState.apbd.passedYear === curYear;

    const legendHtml = BolmutSim.Data.FACTIONS.map((f) =>
      `<span style="display:inline-flex; align-items:center; gap:5px;"><span class="legend-dot" style="background:${f.color}"></span>${esc(f.name)} (${f.seats})</span>`
    ).join("");

    const factionRows = BolmutSim.Data.FACTIONS.map((meta) => {
      const st = appState.factions.find((x) => x.id === meta.id) || meta;
      return `<div class="item-row" style="flex-direction:column; align-items:stretch; gap:6px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <strong style="font-size:13px; display:flex; align-items:center; gap:6px;"><span class="legend-dot" style="background:${meta.color}"></span>${esc(meta.name)}</strong>
          <span class="tag tag-neutral">${meta.seats} kursi · Dukungan ${st.support}%</span>
        </div>
        <div style="font-size:11.5px; color:var(--text-muted);">Ketua: ${esc(meta.leader)} · Fokus: ${esc(meta.focus)}</div>
        <div style="display:flex; align-items:center; gap:10px;">
          <div class="progress-track" style="flex:1;"><div class="progress-fill ${barClass(st.support)}" style="width:${st.support}%"></div></div>
          <button class="btn btn-xs btn-soft" data-audiensi="${meta.id}" ${appState.daysLeft < 1 ? "disabled" : ""}>Audiensi (1 hari)</button>
        </div>
      </div>`;
    }).join("");

    const sliders = [
      { key: "pendidikan", label: "🎓 Pendidikan (min. 20%)", max: 40 },
      { key: "kesehatan", label: "🏥 Kesehatan (min. 10%)", max: 30 },
      { key: "infrastruktur", label: "🛣️ Infrastruktur Pelayanan Publik (min. 40%)", max: 60 },
      { key: "pegawai", label: "👥 Belanja Pegawai (maks. 30%)", max: 45 },
      { key: "lainnya", label: "📌 Program Lainnya & Sosial", max: 30 },
      { key: "defisit", label: "⚖️ Rencana Defisit (maks. 5%)", max: 10 }
    ];

    const sliderHtml = sliders.map((s) => `
      <div class="slider-row">
        <div class="slider-top"><span>${s.label}</span><strong>${appState.apbd[s.key]}%</strong></div>
        <input type="range" min="0" max="${s.max}" step="1" value="${appState.apbd[s.key]}" data-apbd-key="${s.key}"/>
      </div>`).join("");

    const rulesHtml = val.rules.map((r) =>
      `<span class="tag ${r.ok ? "tag-ok" : "tag-bad"}">${r.ok ? "✓" : "✗"} ${esc(r.label)}</span>`
    ).join("");

    return `
      <div class="section-header">
        <h2>DPRD Kabupaten Bolmut &amp; APBD</h2>
        <p>Jaga hubungan lintas fraksi (total 20 kursi, mayoritas 11 kursi) untuk mengesahkan KUA-PPAS ${curYear}.</p>
      </div>

      <div class="card">
        <div class="hemicycle-wrap">
          ${buildHemicycleSVG()}
          <div class="hemicycle-legend">${legendHtml}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title-row">
          <h3>🧮 Kalkulator KUA-PPAS APBD ${curYear}</h3>
          ${alreadyPassed ? `<span class="tag tag-ok">✓ Sudah disahkan</span>` : `<button class="btn btn-xs btn-outline" id="btn-apbd-balance">Seimbangkan 100%</button>`}
        </div>
        <div class="rule-pills">${rulesHtml}</div>
        ${sliderHtml}
        <button class="btn btn-primary btn-block" id="btn-submit-paripurna" ${(!val.allValid || alreadyPassed) ? "disabled" : ""}>
          ${alreadyPassed ? `KUA-PPAS ${curYear} Telah Disahkan Paripurna` : "🔨 Bawa KUA-PPAS ke Rapat Paripurna"}
        </button>
      </div>

      <div class="group-heading">🏛️ 5 Fraksi DPRD Kabupaten Bolaang Mongondow Utara</div>
      ${factionRows}`;
  }

  function bindDprd() {
    document.querySelectorAll("[data-audiensi]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = BolmutSim.Engine.audiensiFraksi(appState, btn.getAttribute("data-audiensi"));
        if (!res.ok) { toast(res.msg, "warn"); return; }
        BolmutSim.Sound.chime();
        toast(res.msg, "ok");
        celebrateBadges(res.badges);
        refreshAll();
      });
    });

    document.querySelectorAll("[data-apbd-key]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const k = inp.getAttribute("data-apbd-key");
        appState.apbd[k] = Number(inp.value);
        BolmutSim.Engine.saveGame(appState);
        renderWorkspace();
      });
    });

    const balBtn = document.getElementById("btn-apbd-balance");
    if (balBtn) {
      balBtn.addEventListener("click", () => {
        const a = appState.apbd;
        a.pendidikan = 22;
        a.kesehatan = 12;
        a.infrastruktur = 42;
        a.pegawai = 18;
        a.lainnya = 6;
        a.defisit = 2;
        BolmutSim.Engine.saveGame(appState);
        BolmutSim.Sound.click();
        toast("Alokasi diseimbangkan sesuai aturan wajib APBD.", "ok");
        renderWorkspace();
      });
    }

    const parBtn = document.getElementById("btn-submit-paripurna");
    if (parBtn) {
      parBtn.addEventListener("click", () => {
        const res = BolmutSim.Engine.submitParipurna(appState);
        if (!res.ok) { toast(res.msg, "warn"); return; }
        BolmutSim.Sound.gavel();
        refreshAll();
        openParipurnaModal(res.result);
        celebrateBadges(res.badges);
      });
    }
  }

  /* =====================================================================
     TAB 8: WARGA (OPINI & WARGANET)
     ===================================================================== */
  function viewWarga() {
    const posts = appState.warganet.map((w) => `
      <div class="post-card">
        <div class="post-head">
          <span class="post-author">${esc(w.author)}</span>
          <div style="display:flex; gap:4px; align-items:center;">
            ${w.isReactive ? `<span class="tag tag-warn">Terkini</span>` : ""}
            <span class="tag tag-neutral">📍 ${esc(w.loc)}</span>
          </div>
        </div>
        <p class="post-text">“${esc(w.text)}”</p>
        ${w.replied
          ? `<div class="post-reply-done"><strong>Balasan Anda:</strong> ${esc(w.replyText)}</div>`
          : `<div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="btn btn-xs btn-primary" data-reply="${w.id}|empatik" ${appState.warganetRepliesLeft <= 0 ? "disabled" : ""}>Balas empatik &amp; terbuka</button>
              <button class="btn btn-xs btn-outline" data-reply="${w.id}|formal" ${appState.warganetRepliesLeft <= 0 ? "disabled" : ""}>Balas formal</button>
            </div>`}
      </div>`).join("");

    return `
      <div class="section-header">
        <h2>Suara Warga &amp; Warganet Bolmut</h2>
        <p>Tanggapi komentar masyarakat secara bijak. Kuota balasan pekan ini: <strong>${appState.warganetRepliesLeft} tersisa</strong>.</p>
      </div>
      <div class="grid-2" style="margin-bottom:12px;">
        <div class="kpi-card"><div class="kpi-label">Kepercayaan Publik</div><div class="kpi-value">${appState.kepercayaan}%</div><div class="kpi-sub">Pengaruh besar di DPRD</div></div>
        <div class="kpi-card"><div class="kpi-label">Integritas Kepemimpinan</div><div class="kpi-value">${appState.integrity}%</div><div class="kpi-sub">Dari ketegasan berkas</div></div>
      </div>
      ${posts}`;
  }

  function bindWarga() {
    document.querySelectorAll("[data-reply]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [id, tone] = btn.getAttribute("data-reply").split("|");
        const res = BolmutSim.Engine.replyWarganet(appState, id, tone);
        if (!res.ok) { toast(res.msg, "warn"); return; }
        BolmutSim.Sound.chime();
        toast(res.msg, "ok");
        celebrateBadges(res.badges);
        refreshAll();
      });
    });
  }

  /* =====================================================================
     TAB 9: DOMPET PRIBADI
     ===================================================================== */
  function viewDompet() {
    const dm = appState.dompet;
    const owned = dm.businesses || [];
    const grat = dm.gratificationOffer;
    const bizHtml = (BolmutSim.Data.BUSINESSES || []).map((b) => {
      const has = owned.includes(b.id);
      return `<div class="card" style="margin-bottom:8px;">
        <div class="card-title-row" style="margin-bottom:4px;">
          <h3>${b.icon} ${esc(b.name)}</h3>
          <span class="tag ${has ? "tag-ok" : "tag-neutral"}">${has ? "✓ Aktif" : `Modal Rp${b.cost.toFixed(1)} jt`}</span>
        </div>
        <p style="margin:0 0 8px; font-size:12px; color:var(--text-muted);">${esc(b.desc)}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span style="font-size:12px; font-weight:700;">Penghasilan: +Rp${b.monthlyIncome.toFixed(1)} jt / 4 pekan</span>
          <button class="btn btn-xs ${has ? "btn-outline" : "btn-primary"}" data-buy-biz="${b.id}" ${(has || dm.savings < b.cost) ? "disabled" : ""}>${has ? "Sudah Dimiliki" : "Buka Usaha"}</button>
        </div>
      </div>`;
    }).join("");

    return `
      <div class="section-header">
        <h2>Dompet &amp; Kepatuhan Pribadi</h2>
        <p>Pisahkan keuangan pribadi dari kas daerah. Kelola usaha halal &amp; jaga integritas dari gratifikasi.</p>
      </div>
      <div class="grid-3" style="margin-bottom:12px;">
        <div class="kpi-card"><div class="kpi-label">Tabungan Pribadi</div><div class="kpi-value">Rp${dm.savings.toFixed(1)}jt</div><div class="kpi-sub">Simulasi aset lancar</div></div>
        <div class="kpi-card"><div class="kpi-label">Dana Operasional</div><div class="kpi-value">Rp${dm.operational.toFixed(1)}jt</div><div class="kpi-sub">Untuk apresiasi staf</div></div>
        <div class="kpi-card"><div class="kpi-label">Gaji &amp; Tunjangan</div><div class="kpi-value">Rp${dm.monthlySalary.toFixed(1)}jt</div><div class="kpi-sub">Masuk tiap 4 pekan</div></div>
      </div>

      ${grat ? `<div class="grat-banner">
        <div class="card-title-row" style="margin-bottom:4px;">
          <h3 style="color:#8f1d1d;">⚠️ Dilema Integritas: ${esc(grat.title)}</h3>
          <span class="tag tag-bad">Rp${grat.amount.toFixed(1)} jt</span>
        </div>
        <div style="font-size:11.5px; color:#6b2222; margin-bottom:4px;">Dari: <strong>${esc(grat.sender)}</strong></div>
        <p style="margin:0 0 10px; font-size:12px; color:#541a1a;">${esc(grat.summary)}</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-xs btn-primary" data-grat-act="tolak">🚫 Tolak &amp; Laporkan (+integritas)</button>
          <button class="btn btn-xs btn-danger" data-grat-act="terima">Terima Diam-Diam (+Rp${grat.amount.toFixed(1)} jt, risiko berat)</button>
        </div>
      </div>` : ""}

      <div class="card">
        <div class="card-title-row"><h3>📋 Kepatuhan LHKPN</h3><span class="tag ${dm.lhkpnDone ? "tag-ok" : "tag-warn"}">${dm.lhkpnDone ? "✓ Sudah lapor" : "Belum lapor"}</span></div>
        <p style="margin:0 0 10px; font-size:12px; color:var(--text-muted);">Laporkan harta kekayaan penyelenggara negara secara transparan untuk memperkuat integritas pemerintahan.</p>
        <button class="btn btn-sm btn-primary" id="btn-dompet-lhkpn" ${dm.lhkpnDone ? "disabled" : ""}>${dm.lhkpnDone ? "LHKPN Terverifikasi" : "Laporkan LHKPN Sekarang"}</button>
      </div>

      <div class="card">
        <div class="card-title-row"><h3>🤲 Sedekah &amp; Aksi Sosial Pribadi</h3><span class="tag tag-neutral">${dm.sedekahCount}× tersalurkan</span></div>
        <p style="margin:0 0 10px; font-size:12px; color:var(--text-muted);">Salurkan bantuan pribadi bagi anak yatim &amp; warga membutuhkan di sekitar Boroko (-Rp2,0 jt tabungan, -6 stres, +2% kepercayaan).</p>
        <button class="btn btn-sm btn-accent" id="btn-dompet-sedekah" ${dm.savings < 2 ? "disabled" : ""}>Salurkan Sedekah (Rp2,0 jt)</button>
      </div>

      <div class="group-heading">💼 Usaha Sampingan Halal (Pribadi)</div>
      ${bizHtml}`;
  }

  function bindDompet() {
    document.getElementById("btn-dompet-lhkpn").addEventListener("click", () => {
      const res = BolmutSim.Engine.dompetAction(appState, "lhkpn");
      if (!res.ok) { toast(res.msg, "warn"); return; }
      BolmutSim.Sound.success();
      toast(res.msg, "ok");
      celebrateBadges(res.badges);
      refreshAll();
    });
    document.getElementById("btn-dompet-sedekah").addEventListener("click", () => {
      const res = BolmutSim.Engine.dompetAction(appState, "sedekah");
      if (!res.ok) { toast(res.msg, "warn"); return; }
      BolmutSim.Sound.chime();
      toast(res.msg, "ok");
      celebrateBadges(res.badges);
      refreshAll();
    });
    document.querySelectorAll("[data-buy-biz]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = BolmutSim.Engine.buyBusiness(appState, btn.getAttribute("data-buy-biz"));
        if (!res.ok) { toast(res.msg, "warn"); return; }
        BolmutSim.Sound.success();
        toast(res.msg, "ok");
        refreshAll();
      });
    });
    document.querySelectorAll("[data-grat-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = BolmutSim.Engine.decideGratification(appState, btn.getAttribute("data-grat-act"));
        if (!res.ok) { toast(res.msg, "warn"); return; }
        if (res.kind === "bad") BolmutSim.Sound.warn();
        else BolmutSim.Sound.success();
        toast(res.msg, res.kind === "bad" ? "bad" : "ok");
        celebrateBadges(res.badges);
        refreshAll();
      });
    });
  }

  /* =====================================================================
     TAB 10: MISI & LENCANA
     ===================================================================== */
  function viewMisi() {
    const lv = BolmutSim.Scenarios.getLevel(appState.pengabdianPoints);
    const pct = lv.next
      ? Math.round(((appState.pengabdianPoints - lv.current.min) / (lv.next.min - lv.current.min)) * 100)
      : 100;
    const badgesHtml = BolmutSim.Scenarios.BADGES.map((b) => {
      const open = appState.unlockedBadges.includes(b.id);
      return `<div class="badge-card ${open ? "" : "locked"}">
        <div class="badge-icon">${b.icon}</div>
        <div style="min-width:0;">
          <div style="font-size:12.5px; font-weight:800;">${esc(b.name)}</div>
          <div style="font-size:11px; color:var(--text-muted);">${esc(b.desc)}</div>
        </div>
      </div>`;
    }).join("");

    return `
      <div class="section-header">
        <h2>Poin Pengabdian &amp; Lencana</h2>
        <p>Kumpulkan capaian kepemimpinan selama memimpin Kabupaten Bolaang Mongondow Utara.</p>
      </div>
      <div class="mission-banner">
        <div class="mission-banner-left">
          <div class="mission-icon">🏅</div>
          <div>
            <div class="mission-title">Level ${lv.current.level}: ${esc(lv.current.title)}</div>
            <div class="mission-sub">${lv.next ? `${lv.next.min - appState.pengabdianPoints} poin menuju Level ${lv.next.level}` : "Level tertinggi tercapai!"}</div>
          </div>
        </div>
        <div class="mission-points"><strong>${appState.pengabdianPoints}</strong><span>poin</span></div>
      </div>
      <div class="progress-track" style="height:11px; margin-bottom:14px;"><div class="progress-fill ok" style="width:${pct}%"></div></div>

      <div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <div>
          <strong style="font-size:13.5px; color:var(--primary);">📜 Kartu Riwayat Kepemimpinan</strong>
          <div style="font-size:12px; color:var(--text-muted);">Ringkasan kinerja Anda untuk dibagikan atau disimpan.</div>
        </div>
        <button class="btn btn-sm btn-primary" id="btn-open-report">Lihat Rapor</button>
      </div>

      <div class="group-heading">🎖️ Lencana (${appState.unlockedBadges.length}/${BolmutSim.Scenarios.BADGES.length})</div>
      <div class="badge-grid">${badgesHtml}</div>`;
  }

  function bindMisi() {
    document.getElementById("btn-open-report").addEventListener("click", () => {
      BolmutSim.Sound.click();
      openReportModal();
    });
  }

  /* =====================================================================
     TAB 11: DAERAH (10 INDEKS SEKTOR & LOG)
     ===================================================================== */
  function viewDaerah() {
    const sectorsHtml = BolmutSim.Data.SECTORS.map((meta) => {
      const s = appState.sectors.find((x) => x.id === meta.id) || meta;
      return `<div class="card" style="margin-bottom:0; padding:10px 12px;">
        <div style="display:flex; justify-content:space-between; font-size:12.5px; font-weight:800; margin-bottom:5px;">
          <span>${meta.icon} ${esc(meta.name)}</span>
          <span>${s.value}/100</span>
        </div>
        <div class="progress-track"><div class="progress-fill ${barClass(s.value)}" style="width:${s.value}%"></div></div>
      </div>`;
    }).join("");

    const avgSector = Math.round(appState.sectors.reduce((a, b) => a + b.value, 0) / appState.sectors.length);
    const elec = BolmutSim.Engine.getElectability(appState);
    const sl = appState.sanctionLevel || 0;
    const slLabels = [
      "Aman — Tata kelola stabil",
      "Tingkat 1 — Teguran Tertulis Gubernur",
      "Tingkat 2 — Peringatan Keras Kemendagri (-1 hari kerja)",
      "Tingkat 3 — Pemberhentian Sementara"
    ];
    const logsHtml = appState.activityLog.map((l) => `
      <div class="log-item ${l.kind}">
        <small>${esc(l.time)}</small>
        ${esc(l.text)}
      </div>`).join("");

    return `
      <div class="section-header">
        <h2>Indeks Kabupaten Bolmut</h2>
        <p>Pantau 10 indeks pembangunan sektor, pengawasan UU 23/2014, serta proyeksi elektabilitas.</p>
      </div>
      <div class="card sanction-card lvl-${sl}">
        <div class="card-title-row" style="margin-bottom:4px;">
          <h3>⚖️ Status Pengawasan UU 23/2014</h3>
          <span class="tag ${sl === 0 ? "tag-ok" : sl === 1 ? "tag-warn" : "tag-bad"}">${sl === 0 ? "Normal" : `Sanksi Lv.${sl}`}</span>
        </div>
        <div style="font-size:12px; color:var(--text-muted); margin-bottom:8px;">${slLabels[sl]} (streak rendah: ${appState.lowPerfStreak || 0}/6 pekan)</div>
        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:800; margin-bottom:4px;">
          <span>🗳️ Proyeksi Elektabilitas Periode 2</span>
          <span>${elec}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill ${barClass(elec)}" style="width:${elec}%"></div></div>
      </div>
      <div class="grid-3" style="margin-bottom:12px;">
        <div class="kpi-card"><div class="kpi-label">Indeks Rata-rata</div><div class="kpi-value">${avgSector}</div><div class="kpi-sub">Dari 10 sektor</div></div>
        <div class="kpi-card"><div class="kpi-label">Isu Ditangani</div><div class="kpi-value">${appState.stats.issuesResolved}</div><div class="kpi-sub">${appState.stats.dynamicResolved || 0} isu desa dinamis</div></div>
        <div class="kpi-card"><div class="kpi-label">Opini WTP &amp; Pekan</div><div class="kpi-value">${appState.stats.wtpCount || 0}× WTP</div><div class="kpi-sub">Pekan ke-${appState.week} menjabat</div></div>
      </div>
      <div class="grid-2" style="margin-bottom:16px;">${sectorsHtml}</div>
      <div class="group-heading">📝 Catatan Perjalanan Kepemimpinan</div>
      <div class="card"><div class="log-list">${logsHtml}</div></div>`;
  }

  /* =====================================================================
     MODALS: ISSUE, RECAP, PARIPURNA, REPORT, MENU, THEME, HELP
     ===================================================================== */
  function openIssueModal(issueId) {
    const iss = appState.activeIssues.find((i) => i.id === issueId);
    if (!iss) return;
    const k = BolmutSim.Data.getKecamatan(iss.kecamatanId);
    const recOpd = BolmutSim.Data.getOpd(iss.recommendedOpd);
    let selectedOpd = iss.recommendedOpd;

    const renderBody = () => {
      const opdOptions = BolmutSim.Data.OPDS.map((o) =>
        `<option value="${o.id}" ${selectedOpd === o.id ? "selected" : ""}>${esc(o.short)} — ${esc(o.name)}${o.id === iss.recommendedOpd ? " (Saran)" : ""}</option>`
      ).join("");

      const prof = BolmutSim.Engine.getDifficultyProfile(appState);
      const choicesHtml = iss.choices.map((ch, idx) => {
        const disabled = ch.days > appState.daysLeft || ch.cost > appState.kasDaerah;
        const isBestHint = iss.inspected && ch.best && prof.showBestStar;
        return `<button class="choice-card ${isBestHint ? "best-hint" : ""}" data-choose="${idx}" ${disabled ? "disabled" : ""}>
          <div class="choice-card-top">
            <span>${isBestHint ? "⭐ " : ""}${esc(ch.label)}</span>
            <span class="tag ${ch.days === 0 ? "tag-ok" : "tag-neutral"}">${ch.days} hari</span>
          </div>
          <div class="choice-card-desc">${esc(ch.desc)}</div>
          <div class="choice-card-tags">
            <span class="tag tag-neutral">Kas Rp${ch.cost.toFixed(1)} M</span>
            ${ch.eff.pad ? `<span class="tag tag-ekonomi">Potensi PAD +Rp${ch.eff.pad.toFixed(1)} M</span>` : ""}
            ${isBestHint ? `<span class="tag tag-ok">Rekomendasi hasil tinjauan</span>` : ""}
          </div>
        </button>`;
      }).join("");

      return `
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
          <span class="tag tag-${iss.category}">${catLabel(iss.category)}</span>
          <span class="tag tag-neutral">📍 ${esc(iss.desa)}, Kec. ${esc(k.name)}</span>
          <span class="tag tag-neutral">⚖️ ${esc(iss.legalRef)}</span>
        </div>
        <p style="margin:0 0 12px; font-size:13px; color:var(--text);">${esc(iss.summary)}</p>

        ${iss.inspected
          ? `<div class="tip-banner" style="background:var(--ok-soft); border-color:#88d6ae; border-left-color:var(--ok); color:#10462a;">✅ <strong>Hasil tinjauan lapangan:</strong> ${esc(iss.inspectHint)}</div>`
          : `<div style="margin-bottom:12px;"><button class="btn btn-sm btn-soft" id="btn-modal-inspect" ${appState.daysLeft < 1 ? "disabled" : ""}>🔍 Tinjau lapangan dulu (1 hari · ungkap opsi terbaik)</button></div>`}

        <div class="form-field" style="margin-bottom:12px;">
          <label for="modal-opd-select">Pilih OPD Mitra Pelaksana (rekomendasi: ${esc(recOpd.short)})</label>
          <select id="modal-opd-select" class="select">${opdOptions}</select>
        </div>

        <div style="font-size:12px; font-weight:800; color:var(--primary); margin-bottom:6px;">Pilih Langkah Kebijakan Bupati:</div>
        ${choicesHtml}`;
    };

    openModal(
      esc(iss.title),
      `Sisa ${appState.daysLeft} hari pekan ini · Kas daerah Rp${appState.kasDaerah.toFixed(1)} M`,
      renderBody(),
      `<button class="btn btn-outline" id="btn-modal-delegate">Disposisi ke OPD (0 hari)</button>
       <button class="btn btn-ghost" data-modal-close-footer="1">Tutup</button>`,
      true
    );

    const modalCard = document.querySelector("#modal-root .modal-card");
    const bindInner = () => {
      const sel = modalCard.querySelector("#modal-opd-select");
      if (sel) sel.addEventListener("change", (e) => { selectedOpd = e.target.value; });

      const inspBtn = modalCard.querySelector("#btn-modal-inspect");
      if (inspBtn) {
        inspBtn.addEventListener("click", () => {
          const res = BolmutSim.Engine.inspectIssue(appState, issueId);
          if (!res.ok) { toast(res.msg, "warn"); return; }
          BolmutSim.Sound.chime();
          toast("Tinjauan lapangan selesai!", "ok");
          celebrateBadges(res.badges);
          refreshAll();
          openIssueModal(issueId);
        });
      }

      modalCard.querySelectorAll("[data-choose]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-choose"));
          const res = BolmutSim.Engine.resolveIssue(appState, issueId, idx, selectedOpd);
          if (!res.ok) { toast(res.msg, "warn"); return; }
          if (res.best) BolmutSim.Sound.success();
          else BolmutSim.Sound.stamp();
          closeModal();
          toast(res.msg, res.best ? "ok" : "warn");
          celebrateBadges(res.badges);
          refreshAll();
        });
      });

      const delBtn = modalCard.querySelector("#btn-modal-delegate");
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          const res = BolmutSim.Engine.delegateIssue(appState, issueId, selectedOpd);
          if (!res.ok) { toast(res.msg, "warn"); BolmutSim.Sound.warn(); return; }
          BolmutSim.Sound.stamp();
          closeModal();
          toast(res.msg, "ok");
          celebrateBadges(res.badges);
          refreshAll();
        });
      }

      const closeFooter = modalCard.querySelector("[data-modal-close-footer]");
      if (closeFooter) closeFooter.addEventListener("click", closeModal);
    };
    bindInner();
  }

  function openWeekRecapModal(res) {
    const d = res.deltas;
    const body = `
      ${res.burnout ? `<div class="tip-banner" style="background:var(--danger-soft); border-color:#e5a5a5; border-left-color:var(--danger); color:#6e1a1a;"><strong>⚠️ Kelelahan Tinggi!</strong> Stres menyentuh batas maksimal sehingga pekan ini Anda hanya mendapat 3 hari kerja.</div>` : ""}
      <div class="grid-2" style="margin-bottom:12px;">
        <div class="kpi-card"><div class="kpi-label">Kepuasan Warga</div><div class="kpi-value">${appState.kepuasan}%</div><div class="kpi-sub">${fmtDelta(d.kepuasan, "%")} pekan ini</div></div>
        <div class="kpi-card"><div class="kpi-label">Kepercayaan Publik</div><div class="kpi-value">${appState.kepercayaan}%</div><div class="kpi-sub">${fmtDelta(d.kepercayaan, "%")} pekan ini</div></div>
        <div class="kpi-card"><div class="kpi-label">Tingkat Stres</div><div class="kpi-value">${appState.stress}/100</div><div class="kpi-sub">${fmtDelta(d.stress)} pekan ini</div></div>
        <div class="kpi-card"><div class="kpi-label">PAD Masuk</div><div class="kpi-value">+Rp${d.pad.toFixed(1)}M</div><div class="kpi-sub">Total Rp${appState.padRealized.toFixed(1)}M</div></div>
      </div>
      <div style="font-size:12.5px; font-weight:800; color:var(--primary); margin-bottom:6px;">Ringkasan Pekan:</div>
      <div class="log-list">${res.notes.map((n) => `<div class="log-item">${esc(n)}</div>`).join("")}</div>`;
    openModal(
      `🗓️ Memasuki ${res.dateLabel}`,
      `Pekan ke-${res.week} kepemimpinan Bupati ${esc(appState.profile.name)}`,
      body,
      `<button class="btn btn-primary" id="btn-recap-ok">Mulai Pekan Baru</button>`
    );
    document.getElementById("btn-recap-ok").addEventListener("click", () => {
      BolmutSim.Sound.click();
      closeModal();
    });
  }

  function openParipurnaModal(result) {
    const rows = result.breakdown.map((b) => `
      <div class="item-row" style="margin-bottom:6px;">
        <span style="display:flex; align-items:center; gap:6px; font-weight:700;"><span class="legend-dot" style="background:${b.color}"></span>${esc(b.name)} (${b.seats} kursi)</span>
        <span class="tag ${b.agree ? "tag-ok" : "tag-bad"}">${b.agree ? "Setuju" : "Menunda"}</span>
      </div>`).join("");

    openModal(
      result.passed ? "🎉 Rapat Paripurna Disetujui!" : "⚠️ KUA-PPAS Ditunda",
      `Hasil voting: ${result.yesSeats} setuju · ${result.noSeats} menunda (dari 20 kursi DPRD Bolmut)`,
      `<p style="margin:0 0 12px; font-size:13px;">${result.passed
        ? `Rancangan KUA-PPAS Tahun ${result.year} resmi disahkan DPRD Kabupaten Bolaang Mongondow Utara! Kas daerah bertambah Rp14,0 Miliar.`
        : `Dukungan mayoritas (11 kursi) belum tercapai. Lakukan audiensi dengan fraksi terkait lalu ajukan kembali.`}</p>
       ${rows}`,
      `<button class="btn btn-primary" id="btn-pari-ok">Tutup</button>`
    );
    document.getElementById("btn-pari-ok").addEventListener("click", closeModal);
  }

  function downloadReportPNG() {
    const lv = BolmutSim.Scenarios.getLevel(appState.pengabdianPoints);
    const d = BolmutSim.Engine.getDateLabel(appState);
    const elec = BolmutSim.Engine.getElectability(appState);
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1080;
    const c = canvas.getContext("2d");

    // Emerald gradient background
    const g = c.createLinearGradient(0, 0, 1080, 1080);
    g.addColorStop(0, "#0f4c3a");
    g.addColorStop(0.65, "#0a3528");
    g.addColorStop(1, "#062119");
    c.fillStyle = g;
    c.fillRect(0, 0, 1080, 1080);

    // Decorative gold border
    c.strokeStyle = "#d99b26";
    c.lineWidth = 14;
    c.strokeRect(36, 36, 1008, 1008);
    c.strokeStyle = "rgba(247,213,116,0.4)";
    c.lineWidth = 3;
    c.strokeRect(56, 56, 968, 968);

    // Header text
    c.fillStyle = "#f7d574";
    c.font = "bold 26px sans-serif";
    c.textAlign = "center";
    c.fillText("KARTU RIWAYAT KEPEMIMPINAN", 540, 128);
    c.fillStyle = "#ffffff";
    c.font = "800 44px sans-serif";
    c.fillText("Bupati " + appState.profile.name, 540, 198);
    c.fillStyle = "rgba(255,255,255,0.85)";
    c.font = "600 24px sans-serif";
    c.fillText(`Kab. Bolaang Mongondow Utara · ${d.label}`, 540, 242);
    c.fillStyle = "#f7d574";
    c.font = "700 24px sans-serif";
    c.fillText(`Level ${lv.current.level}: ${lv.current.title} (${appState.pengabdianPoints} poin)`, 540, 286);

    // KPI grid
    const items = [
      ["Kepuasan Warga", `${appState.kepuasan}%`],
      ["Kepercayaan Publik", `${appState.kepercayaan}%`],
      ["Integritas", `${appState.integrity}%`],
      ["Elektabilitas", `${elec}%`],
      ["Isu Tuntas", `${appState.stats.issuesResolved}`],
      ["Realisasi PAD", `Rp${appState.padRealized.toFixed(1)}M`],
      ["Opini BPK", `${appState.stats.wtpCount || 0}× WTP`],
      ["Lencana", `${appState.unlockedBadges.length}/${BolmutSim.Scenarios.BADGES.length}`]
    ];
    items.forEach((it, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 96 + col * 462;
      const y = 344 + row * 142;
      c.fillStyle = "rgba(255,255,255,0.1)";
      c.fillRect(x, y, 426, 118);
      c.strokeStyle = "rgba(247,213,116,0.45)";
      c.lineWidth = 2;
      c.strokeRect(x, y, 426, 118);
      c.fillStyle = "#f7d574";
      c.font = "800 44px sans-serif";
      c.fillText(it[1], x + 213, y + 62);
      c.fillStyle = "rgba(255,255,255,0.88)";
      c.font = "600 20px sans-serif";
      c.fillText(it[0], x + 213, y + 96);
    });

    // Motto footer
    c.fillStyle = "#f7d574";
    c.font = "italic 600 24px sans-serif";
    c.fillText("“Mototompiaan, Mototabian, bo Mototanoban”", 540, 956);
    c.fillStyle = "rgba(255,255,255,0.6)";
    c.font = "500 18px sans-serif";
    c.fillText(`Simulator Pemkab Bolaang Mongondow Utara v3.0 · Mode ${BolmutSim.Engine.getDifficultyProfile(appState).label}`, 540, 994);

    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    const safeName = appState.profile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    a.href = url;
    a.download = `rapor-bupati-${safeName}-pekan${appState.week}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    BolmutSim.Sound.success();
    toast("Gambar rapor PNG siap dibagikan ke medsos!", "ok");
  }

  function openReportModal() {
    const lv = BolmutSim.Scenarios.getLevel(appState.pengabdianPoints);
    const d = BolmutSim.Engine.getDateLabel(appState);
    const elec = BolmutSim.Engine.getElectability(appState);
    const body = `
      <div class="report-card">
        <div style="display:flex; align-items:center; gap:14px;">
          <div class="avatar-frame" style="width:68px; height:68px;">${BolmutSim.Avatars.portraitSVG({ ...appState.profile, uniform: "bupati" })}</div>
          <div>
            <div style="font-size:11px; color:#f6cd6c; font-weight:700; text-transform:uppercase; letter-spacing:0.08em;">Kartu Riwayat Kepemimpinan</div>
            <h3 style="margin:2px 0; font-size:18px;">Bupati ${esc(appState.profile.name)}</h3>
            <div style="font-size:12px; opacity:0.9;">Wakil: ${esc(appState.profile.deputyName)} · ${d.label}</div>
            <div style="font-size:11.5px; color:#f6cd6c; margin-top:2px;">Level ${lv.current.level}: ${esc(lv.current.title)} (${appState.pengabdianPoints} poin)</div>
          </div>
        </div>
        <div class="report-stats">
          <div class="report-stat"><strong>${appState.kepuasan}%</strong><span>Kepuasan Warga</span></div>
          <div class="report-stat"><strong>${appState.kepercayaan}%</strong><span>Kepercayaan</span></div>
          <div class="report-stat"><strong>${elec}%</strong><span>Elektabilitas</span></div>
          <div class="report-stat"><strong>${appState.integrity}%</strong><span>Integritas</span></div>
          <div class="report-stat"><strong>${appState.stats.issuesResolved}</strong><span>Isu Tuntas</span></div>
          <div class="report-stat"><strong>${appState.stats.wtpCount || 0}× WTP</strong><span>Opini BPK</span></div>
          <div class="report-stat"><strong>Rp${appState.padRealized.toFixed(1)}M</strong><span>Realisasi PAD</span></div>
          <div class="report-stat"><strong>${appState.unlockedBadges.length}/${BolmutSim.Scenarios.BADGES.length}</strong><span>Lencana</span></div>
        </div>
      </div>`;
    openModal("📜 Rapor Kepemimpinan Bolmut", "Kabupaten Bolaang Mongondow Utara · Boroko", body,
      `<button class="btn btn-accent" id="btn-rep-png">🖼️ Unduh Gambar Rapor (.png)</button>
       <button class="btn btn-primary" id="btn-rep-ok">Tutup</button>`);
    document.getElementById("btn-rep-png").addEventListener("click", downloadReportPNG);
    document.getElementById("btn-rep-ok").addEventListener("click", closeModal);
  }

  function openOnboardingModal() {
    openModal(
      "👋 Selamat Datang di Kantor Bupati Boroko!",
      `Panduan singkat hari pertama Bupati ${esc(appState.profile.name)}`,
      `<div class="tip-banner">Anda memimpin <strong>6 kecamatan, 106 desa &amp; 1 kelurahan</strong> dengan <strong>5 hari kerja per pekan</strong>.</div>
       <ul style="margin:0; padding-left:18px; font-size:12.5px; color:var(--text-muted); display:grid; gap:6px;">
         <li><strong>Klik pin berwarna</strong> di peta 2D kiri (atau tombol <em>Tangani langsung</em>) untuk menyelesaikan masalah warga.</li>
         <li>Gunakan <strong>Tinjau lapangan dulu</strong> untuk analisis mendalam sebelum memilih kebijakan.</li>
         <li>Pantau <strong>DPRD 20 kursi</strong> &amp; sahkan APBD lewat Rapat Paripurna, lalu jaga integritas dari berkas rawan &amp; gratifikasi!</li>
         <li>Di akhir pekan, tekan <strong>Akhiri pekan</strong>. Jaga <em>Stres</em> &lt; 85 dan hindari sanksi <strong>UU 23/2014</strong>.</li>
       </ul>`,
      `<button class="btn btn-primary" id="btn-onboard-go">Siap Bertugas!</button>`
    );
    document.getElementById("btn-onboard-go").addEventListener("click", () => {
      appState.onboardingSeen = true;
      BolmutSim.Engine.saveGame(appState);
      BolmutSim.Sound.chime();
      closeModal();
    });
  }

  function openGameOverModal() {
    openModal(
      "🚨 Evaluasi Akhir — Pemberhentian Sementara",
      "Sanksi Administratif UU 23/2014 Tingkat 3",
      `<p style="font-size:13px;">Kinerja pemerintahan atau integritas berada di bawah ambang aman terlalu lama. Anda dapat mengunduh Kartu Riwayat Kepemimpinan untuk evaluasi atau memulai pemerintahan baru dari awal.</p>`,
      `<button class="btn btn-accent" id="btn-go-png">🖼️ Unduh Rapor (.png)</button>
       <button class="btn btn-primary" id="btn-go-new">Mulai Baru</button>`
    );
    document.getElementById("btn-go-png").addEventListener("click", downloadReportPNG);
    document.getElementById("btn-go-new").addEventListener("click", () => {
      closeModal();
      appState = null;
      renderLanding();
    });
  }

  function openThemeModal() {
    const cur = getTheme();
    const body = `
      <div class="theme-grid">
        <button class="theme-swatch ${cur === "zamrud" ? "active" : ""}" data-set-theme="zamrud">
          <div class="swatch-colors"><span style="background:#0f4c3a"></span><span style="background:#d99b26"></span><span style="background:#f5f1e6"></span></div>
          Hijau Zamrud
        </button>
        <button class="theme-swatch ${cur === "laut" ? "active" : ""}" data-set-theme="laut">
          <div class="swatch-colors"><span style="background:#10375c"></span><span style="background:#e09f3e"></span><span style="background:#eef3f8"></span></div>
          Biru Laut
        </button>
        <button class="theme-swatch ${cur === "adat" ? "active" : ""}" data-set-theme="adat">
          <div class="swatch-colors"><span style="background:#4a2c1d"></span><span style="background:#d49a2a"></span><span style="background:#f4ece1"></span></div>
          Cokelat Adat
        </button>
      </div>`;
    openModal("🎨 Pilih Tema Tampilan", "Ubah nuansa warna sesuai selera Anda.", body,
      `<button class="btn btn-primary" id="btn-theme-done">Selesai</button>`);
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.getAttribute("data-set-theme"));
        BolmutSim.Sound.click();
        openThemeModal();
      });
    });
    document.getElementById("btn-theme-done").addEventListener("click", closeModal);
  }

  function openMenuModal() {
    const cur = getTheme();
    const body = `
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px;">
        <div class="avatar-frame" style="width:62px; height:62px;">${BolmutSim.Avatars.portraitSVG({ ...appState.profile, uniform: "bupati" })}</div>
        <div style="flex:1;">
          <strong style="font-size:15px; color:var(--primary);">Bupati ${esc(appState.profile.name)}</strong>
          <div style="font-size:12px; color:var(--text-muted);">Pekan ${appState.week} · Wakil: ${esc(appState.profile.deputyName)}</div>
          <label class="btn btn-xs btn-outline" style="cursor:pointer; margin-top:4px;">
            📷 Ganti Foto
            <input type="file" id="input-menu-photo" accept="image/*" class="hidden"/>
          </label>
        </div>
      </div>

      <div style="font-size:12px; font-weight:800; color:var(--primary); margin-bottom:6px;">🎨 Warna Tampilan</div>
      <div class="theme-grid" style="margin-bottom:14px;">
        <button class="theme-swatch ${cur === "zamrud" ? "active" : ""}" data-menu-theme="zamrud">
          <div class="swatch-colors"><span style="background:#0f4c3a"></span><span style="background:#d99b26"></span><span style="background:#f5f1e6"></span></div>
          Hijau Zamrud
        </button>
        <button class="theme-swatch ${cur === "laut" ? "active" : ""}" data-menu-theme="laut">
          <div class="swatch-colors"><span style="background:#10375c"></span><span style="background:#e09f3e"></span><span style="background:#eef3f8"></span></div>
          Biru Laut
        </button>
        <button class="theme-swatch ${cur === "adat" ? "active" : ""}" data-menu-theme="adat">
          <div class="swatch-colors"><span style="background:#4a2c1d"></span><span style="background:#d49a2a"></span><span style="background:#f4ece1"></span></div>
          Cokelat Adat
        </button>
      </div>

      <div style="font-size:12px; font-weight:800; color:var(--primary); margin-bottom:6px;">⚖️ Tingkat Kesulitan</div>
      <div class="avatar-controls-row" style="margin-bottom:14px;">
        <button class="chip-btn ${appState.difficulty !== "santai" ? "active" : ""}" data-menu-diff="realistis">⚖️ Realistis</button>
        <button class="chip-btn ${appState.difficulty === "santai" ? "active" : ""}" data-menu-diff="santai">🌴 Santai</button>
      </div>

      <div style="display:grid; gap:8px;">
        <button class="btn btn-outline btn-block" id="btn-menu-sound">${BolmutSim.Sound.isMuted() ? "🔇 Aktifkan Efek Suara" : "🔊 Matikan Efek Suara"}</button>
        <button class="btn btn-outline btn-block" id="btn-menu-music">${BolmutSim.Sound.isMusicOn() ? "🎵 Matikan Musik Latar" : "🎶 Aktifkan Musik Latar Santai"}</button>
        <button class="btn btn-soft btn-block" id="btn-menu-report">📜 Lihat &amp; Unduh Rapor (.png)</button>
        <button class="btn btn-outline btn-block" id="btn-menu-export">💾 Unduh Backup Save (.json)</button>
        <label class="btn btn-outline btn-block" style="cursor:pointer;">
          📂 Impor Backup Save (.json)
          <input type="file" id="input-menu-import" accept=".json,application/json" class="hidden"/>
        </label>
        <button class="btn btn-soft btn-block" id="btn-menu-help">📖 Cara Bermain</button>
        <button class="btn btn-outline btn-block" id="btn-menu-home">🏠 Simpan &amp; Kembali ke Halaman Muka</button>
      </div>`;

    openModal("⚙️ Menu Permainan · v3.0", "Progres tersimpan otomatis di browser ini (kompatibel simpanan v1–v2.3).", body,
      `<button class="btn btn-primary" id="btn-menu-close">Lanjut Bermain</button>`);

    document.getElementById("input-menu-photo").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      compressImageFile(file, 180, (dataUrl) => {
        appState.profile.photoDataUrl = dataUrl;
        BolmutSim.Engine.saveGame(appState);
        toast("Foto profil berhasil diperbarui!", "ok");
        refreshAll();
        openMenuModal();
      });
    });
    document.getElementById("btn-menu-music").addEventListener("click", () => {
      const on = BolmutSim.Sound.toggleMusic();
      toast(on ? "Musik latar santai diaktifkan." : "Musik latar dimatikan.", "ok");
      openMenuModal();
    });

    document.querySelectorAll("[data-menu-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.getAttribute("data-menu-theme"));
        BolmutSim.Sound.click();
        openMenuModal();
      });
    });
    document.querySelectorAll("[data-menu-diff]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-menu-diff");
        BolmutSim.Engine.setDifficulty(appState, mode);
        BolmutSim.Sound.click();
        toast(`Mode kesulitan diubah ke ${BolmutSim.Engine.getDifficultyProfile(appState).label}.`, "ok");
        refreshAll();
        openMenuModal();
      });
    });
    document.getElementById("btn-menu-export").addEventListener("click", () => {
      const json = BolmutSim.Engine.exportSaveJSON(appState);
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const safeName = appState.profile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      a.href = url;
      a.download = `backup-bolmut-${safeName}-pekan${appState.week}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      BolmutSim.Sound.chime();
      toast("File backup JSON berhasil diunduh!", "ok");
    });
    document.getElementById("input-menu-import").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const res = BolmutSim.Engine.importSaveJSON(ev.target.result);
        if (!res.ok) { toast(res.msg, "bad"); BolmutSim.Sound.warn(); return; }
        appState = res.state;
        BolmutSim.Sound.success();
        closeModal();
        refreshAll();
        toast(res.msg, "ok");
      };
      reader.readAsText(file);
    });
    document.getElementById("btn-menu-sound").addEventListener("click", () => {
      BolmutSim.Sound.toggleMute();
      openMenuModal();
      const mapAud = document.getElementById("btn-map-audio");
      if (mapAud) mapAud.textContent = BolmutSim.Sound.isMuted() ? "🔇" : "🔊";
    });
    document.getElementById("btn-menu-report").addEventListener("click", openReportModal);
    document.getElementById("btn-menu-help").addEventListener("click", openHelpModal);
    document.getElementById("btn-menu-home").addEventListener("click", () => {
      BolmutSim.Engine.saveGame(appState);
      closeModal();
      appState = null;
      renderLanding();
    });
    document.getElementById("btn-menu-close").addEventListener("click", closeModal);
  }

  function openCrisisModal() {
    const crs = appState.activeCrisis;
    if (!crs) return;
    const choicesHtml = crs.choices.map((ch, idx) => {
      const disabled = ch.days > appState.daysLeft || ch.cost > appState.kasDaerah;
      return `<button class="choice-card" data-crs-choose="${idx}" ${disabled ? "disabled" : ""}>
        <div class="choice-card-top">
          <span>${esc(ch.label)}</span>
          <span class="tag ${ch.days === 0 ? "tag-ok" : "tag-neutral"}">${ch.days} hari</span>
        </div>
        <div class="choice-card-desc">${esc(ch.desc)}</div>
        <div class="choice-card-tags">
          <span class="tag tag-neutral">Kas Rp${ch.cost.toFixed(1)} M</span>
          ${ch.eff && ch.eff.kas ? `<span class="tag tag-ok">Tambahan kas +Rp${ch.eff.kas.toFixed(1)} M</span>` : ""}
        </div>
      </button>`;
    }).join("");

    openModal(
      `🚨 ${esc(crs.title)}`,
      `${esc(crs.tag)} · Sisa ${appState.daysLeft} hari · Kas Rp${appState.kasDaerah.toFixed(1)} M`,
      `<div class="tip-banner" style="background:var(--danger-soft); border-color:#e5a5a5; border-left-color:var(--danger); color:#6e1a1a;"><strong>Peringatan:</strong> Jika tidak ditangani hingga akhir pekan, krisis ini menurunkan kepuasan (-7%) dan kepercayaan (-6%).</div>
       <p style="margin:0 0 12px; font-size:13px;">${esc(crs.summary)}</p>${choicesHtml}`,
      `<button class="btn btn-ghost" id="btn-crs-later">Nanti saja</button>`,
      true
    );

    document.querySelectorAll("[data-crs-choose]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = BolmutSim.Engine.resolveCrisis(appState, Number(btn.getAttribute("data-crs-choose")));
        if (!res.ok) { toast(res.msg, "warn"); BolmutSim.Sound.warn(); return; }
        if (res.kind === "bad") BolmutSim.Sound.warn();
        else BolmutSim.Sound.stamp();
        closeModal();
        toast(res.msg, res.kind === "bad" ? "bad" : "warn");
        celebrateBadges(res.badges);
        refreshAll();
      });
    });
    document.getElementById("btn-crs-later").addEventListener("click", closeModal);
  }

  function openEventModal() {
    const evt = appState.activeEvent;
    if (!evt) return;
    const biro = (appState.sectors.find((s) => s.id === "birokrasi") || { value: 60 }).value;
    const auditChecklist = evt.specialType === "audit_bpk"
      ? `<div class="tip-banner" style="background:var(--info-soft); border-color:#9bc9e0; border-left-color:var(--info); color:#123c54;">
          <strong>Cek Kesiapan Opini WTP:</strong><br/>
          ${appState.integrity >= 72 ? "✅" : "⚠️"} Integritas: ${appState.integrity}% (syarat ≥ 72%) ·
          ${biro >= 62 ? "✅" : "⚠️"} Indeks Birokrasi: ${biro} (syarat ≥ 62) ·
          ${appState.dompet.lhkpnDone ? "✅" : "⚠️"} LHKPN: ${appState.dompet.lhkpnDone ? "Sudah lapor" : "Belum lapor (tab Dompet)"}
        </div>`
      : "";

    const choicesHtml = evt.choices.map((ch, idx) => {
      const disabled = ch.days > appState.daysLeft || ch.cost > appState.kasDaerah;
      return `<button class="choice-card" data-evt-choose="${idx}" ${disabled ? "disabled" : ""}>
        <div class="choice-card-top">
          <span>${esc(ch.label)}</span>
          <span class="tag ${ch.days === 0 ? "tag-ok" : "tag-neutral"}">${ch.days} hari</span>
        </div>
        <div class="choice-card-desc">${esc(ch.desc)}</div>
        <div class="choice-card-tags">
          <span class="tag tag-neutral">Kas Rp${ch.cost.toFixed(1)} M</span>
          ${ch.eff && ch.eff.pad ? `<span class="tag tag-ekonomi">Potensi PAD +Rp${ch.eff.pad.toFixed(1)} M</span>` : ""}
        </div>
      </button>`;
    }).join("");

    openModal(
      `${evt.icon} ${esc(evt.title)}`,
      `${esc(evt.badge)} · Sisa ${appState.daysLeft} hari · Kas Rp${appState.kasDaerah.toFixed(1)} M`,
      `<p style="margin:0 0 12px; font-size:13px;">${esc(evt.summary)}</p>${auditChecklist}${choicesHtml}`,
      `<button class="btn btn-ghost" id="btn-evt-later">Nanti saja</button>`,
      true
    );

    document.querySelectorAll("[data-evt-choose]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = BolmutSim.Engine.resolveSeasonalEvent(appState, Number(btn.getAttribute("data-evt-choose")));
        if (!res.ok) { toast(res.msg, "warn"); return; }
        if (res.kind === "bad") BolmutSim.Sound.warn();
        else BolmutSim.Sound.success();
        closeModal();
        toast(res.msg, res.kind === "bad" ? "bad" : (res.kind === "warn" ? "warn" : "ok"));
        celebrateBadges(res.badges);
        refreshAll();
      });
    });
    document.getElementById("btn-evt-later").addEventListener("click", closeModal);
  }

  function openHelpModal() {
    const faqs = [
      { q: "Bagaimana alur bermain setiap pekan?", a: "Setiap pekan Anda memiliki 5 hari kerja (balok emas di bilah atas). Gunakan hari kerja untuk meninjau lapangan, menyelesaikan isu di 6 kecamatan, audiensi DPRD, atau menjaga kebugaran. Setelah selesai, tekan Akhiri pekan untuk memproses laporan, PAD, dan pekan baru." },
      { q: "Bagaimana cara memakai peta 2D interaktif?", a: "Geser peta dengan menyeret mouse/jari, perbesar dengan scroll atau tombol +/−. Klik wilayah kecamatan untuk melihat info singkat, klik Boroko untuk menyorot ibu kota, dan klik Dukungan untuk melihat peta warna dukungan warga. Pin berwarna adalah isu aktif yang bisa langsung Anda tangani." },
      { q: "Apa gunanya Tinjau lapangan dulu?", a: "Menggunakan 1 hari kerja untuk meninjau lokasi isu memberi bonus kepercayaan, menaikkan dukungan kecamatan setempat, dan menandai opsi kebijakan paling efektif dengan bintang hijau." },
      { q: "Bagaimana cara mengesahkan APBD di DPRD?", a: "Buka tab DPRD. Total 5 fraksi berjumlah 20 kursi (butuh minimal 11 kursi setuju). Atur slider KUA-PPAS agar memenuhi aturan: Total 100%, Pendidikan ≥ 20%, Kesehatan ≥ 10%, Infrastruktur ≥ 40%, Belanja Pegawai ≤ 30%, dan Defisit ≤ 5%. Lakukan audiensi jika dukungan fraksi masih rendah." },
      { q: "Apa yang terjadi jika stres terlalu tinggi?", a: "Stres > 85 mengurangi jatah pekan depan menjadi 4 hari kerja. Jika menyentuh 95+, Bupati harus beristirahat medis dan hanya mendapat 3 hari kerja. Gunakan tab Kegiatan → Rehat & Kuliner Khas Bolmut untuk memulihkan stamina." },
      { q: "Apakah permainan ini menyimpan progres otomatis?", a: "Ya! Semua progres disimpan otomatis di perangkat ini (localStorage) hingga 3 slot karakter. Ini adalah permainan simulasi edukatif fiktif dan bukan kanal aduan resmi Pemkab Bolaang Mongondow Utara." }
    ];
    const body = faqs.map((f, i) => `
      <div class="faq-item">
        <button class="faq-q" data-faq-toggle="${i}"><span>${esc(f.q)}</span><span>+</span></button>
        <div class="faq-a ${i === 0 ? "" : "hidden"}" id="faq-ans-${i}">${esc(f.a)}</div>
      </div>`).join("");
    openModal("📖 Cara Bermain", "Panduan singkat memimpin Kabupaten Bolaang Mongondow Utara", body,
      `<button class="btn btn-primary" id="btn-help-ok">Mengerti</button>`);
    document.querySelectorAll("[data-faq-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.getAttribute("data-faq-toggle");
        const ans = document.getElementById(`faq-ans-${idx}`);
        if (ans) ans.classList.toggle("hidden");
        BolmutSim.Sound.click();
      });
    });
    document.getElementById("btn-help-ok").addEventListener("click", closeModal);
  }

  function init() {
    applyTheme(getTheme());
    renderLanding();
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  return {
    init: init,
    closeModal: closeModal
  };
})();
