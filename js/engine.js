/* =====================================================================
   Simulator Pemkab Bolaang Mongondow Utara
   Simulation Engine, Core Weekly Loop, APBD/DPRD & Multi-Slot Storage
   ===================================================================== */
window.BolmutSim = window.BolmutSim || {};

BolmutSim.Engine = (function () {
  const SAVE_KEY = "bolmut_sim_saves_v1";
  const MAX_SLOTS = 3;

  const DIFFICULTY_PROFILES = {
    realistis: {
      id: "realistis",
      label: "Realistis",
      startKepuasan: 54,
      startKepercayaan: 56,
      startKas: 12.5,
      weeklyKasBase: 1.4,
      paripurnaKas: 8.5,
      gainScale: 0.42,
      approvalScale: 0.42,
      eventScale: 0.5,
      warganetSat: 0,
      warganetTrust: 2,
      unresolvedNormal: 3,
      unresolvedDarurat: 5,
      maxDelegationsPerWeek: 2,
      delegationCost: 0.5,
      delegationSatGood: 1,
      dprdAgreeThreshold: 62,
      crisisInterval: 3,
      expectationDecay: true,
      showBestStar: false
    },
    santai: {
      id: "santai",
      label: "Santai",
      startKepuasan: 62,
      startKepercayaan: 64,
      startKas: 22.0,
      weeklyKasBase: 2.3,
      paripurnaKas: 12.5,
      gainScale: 0.75,
      approvalScale: 0.75,
      eventScale: 0.8,
      warganetSat: 1,
      warganetTrust: 2,
      unresolvedNormal: 2,
      unresolvedDarurat: 4,
      maxDelegationsPerWeek: 4,
      delegationCost: 0,
      delegationSatGood: 2,
      dprdAgreeThreshold: 56,
      crisisInterval: 6,
      expectationDecay: false,
      showBestStar: true
    }
  };

  function getDifficultyProfile(stateOrMode) {
    const key = typeof stateOrMode === "string"
      ? stateOrMode
      : (stateOrMode && stateOrMode.difficulty) || "realistis";
    return DIFFICULTY_PROFILES[key] || DIFFICULTY_PROFILES.realistis;
  }

  function scalePositiveStat(currentVal, rawDelta, scale, useDiminishing) {
    if (!rawDelta) return 0;
    if (rawDelta < 0) return rawDelta; // Penalties always apply in full
    let factor = scale;
    if (useDiminishing) {
      if (currentVal >= 90) factor *= 0.12;
      else if (currentVal >= 82) factor *= 0.25;
      else if (currentVal >= 72) factor *= 0.5;
    }
    const scaled = Math.round(rawDelta * factor);
    if (scaled === 0 && rawDelta >= 2 && (!useDiminishing || currentVal < 90)) return 1;
    return scaled;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, Math.round(v)));
  }

  function clampF(v, lo, hi) {
    return Math.max(lo, Math.min(hi, Math.round(v * 10) / 10));
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function uid(prefix) {
    return `${prefix}_${Math.random().toString(36).slice(2, 8)}_${Date.now().toString(36).slice(-3)}`;
  }

  /* ---- Backward-compatible v1..v2.3 -> v3.0 Save Migration ---- */
  function migrateState(state) {
    if (!state || typeof state !== "object") return state;
    if (typeof state.dynamicSeq !== "number") state.dynamicSeq = 1;
    if (state.activeEvent === undefined) state.activeEvent = null;
    if (!Array.isArray(state.handledEvents)) state.handledEvents = [];
    if (state.activeCrisis === undefined) state.activeCrisis = null;
    if (!Array.isArray(state.recentCrisisIds)) state.recentCrisisIds = [];
    if (!Array.isArray(state.recentDynamicTplIds)) state.recentDynamicTplIds = [];
    if (!Array.isArray(state.recentApprovalTplIds)) state.recentApprovalTplIds = [];
    if (!Array.isArray(state.recentInvitationIds)) state.recentInvitationIds = [];
    if (!Array.isArray(state.recentInvitationTplIds)) state.recentInvitationTplIds = [];
    if (!Array.isArray(state.recentWarganetIds)) state.recentWarganetIds = [];
    if (typeof state.weeklyDelegationsUsed !== "number") state.weeklyDelegationsUsed = 0;
    if (typeof state.sanctionLevel !== "number") state.sanctionLevel = 0;
    if (typeof state.lowPerfStreak !== "number") state.lowPerfStreak = 0;
    if (typeof state.gameOver !== "boolean") state.gameOver = false;
    if (typeof state.onboardingSeen !== "boolean") state.onboardingSeen = true;
    if (!state.opdHeads || typeof state.opdHeads !== "object") state.opdHeads = {};
    if (!state.opdRotateCooldown || typeof state.opdRotateCooldown !== "object") state.opdRotateCooldown = {};
    if (!state.dompet || typeof state.dompet !== "object") state.dompet = { savings: 42, operational: 12.5, monthlySalary: 18.5, lhkpnDone: false, sedekahCount: 0 };
    if (!Array.isArray(state.dompet.businesses)) state.dompet.businesses = [];
    if (state.dompet.gratificationOffer === undefined) state.dompet.gratificationOffer = null;
    if (!state.stats || typeof state.stats !== "object") state.stats = {};
    if (typeof state.stats.wtpCount !== "number") state.stats.wtpCount = 0;
    if (typeof state.stats.musimBaratHandled !== "number") state.stats.musimBaratHandled = 0;
    if (typeof state.stats.hutBolmutCount !== "number") state.stats.hutBolmutCount = 0;
    if (typeof state.stats.dynamicResolved !== "number") state.stats.dynamicResolved = 0;
    if (typeof state.stats.crisesHandled !== "number") state.stats.crisesHandled = 0;
    if (typeof state.stats.rotationsDone !== "number") state.stats.rotationsDone = 0;
    if (typeof state.stats.gratRejected !== "number") state.stats.gratRejected = 0;
    if (!DIFFICULTY_PROFILES[state.difficulty]) state.difficulty = "realistis";
    state.version = "3.0";
    return state;
  }

  /* ---- Storage ---- */
  function loadSaves() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.map(migrateState) : [];
    } catch (_) {
      return [];
    }
  }

  function writeSaves(list) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(list.slice(0, MAX_SLOTS)));
    } catch (_) {}
  }

  function saveGame(state) {
    if (!state || !state.id) return;
    state.updatedAt = new Date().toISOString();
    const list = loadSaves();
    const idx = list.findIndex((s) => s.id === state.id);
    if (idx >= 0) {
      list[idx] = state;
    } else {
      list.unshift(state);
    }
    writeSaves(list);
  }

  function deleteSave(id) {
    const list = loadSaves().filter((s) => s.id !== id);
    writeSaves(list);
  }

  function getDateLabel(state) {
    const totalMonthsFromStart = Math.floor((state.week - 1) / 4);
    const weekInMonth = ((state.week - 1) % 4) + 1;
    const monthIdx = (6 + totalMonthsFromStart) % 12; // Starts July 2027 (index 6)
    const year = 2027 + Math.floor((6 + totalMonthsFromStart) / 12);
    return {
      monthIdx: monthIdx,
      month: BolmutSim.Data.MONTHS[monthIdx],
      year: year,
      weekInMonth: weekInMonth,
      label: `${BolmutSim.Data.MONTHS[monthIdx]} ${year} · Pekan ${weekInMonth}`
    };
  }

  function addLog(state, text, kind) {
    const d = getDateLabel(state);
    state.activityLog.unshift({
      time: `Pekan ${state.week} (${d.month} ${d.year})`,
      text: text,
      kind: kind || "normal"
    });
    if (state.activityLog.length > 40) state.activityLog.length = 40;
  }

  function pushCooldown(arr, val, limit) {
    if (!Array.isArray(arr) || !val) return;
    const idx = arr.indexOf(val);
    if (idx >= 0) arr.splice(idx, 1);
    arr.unshift(val);
    if (arr.length > limit) arr.length = limit;
  }

  function pickWeeklyItems(state) {
    const S = BolmutSim.Scenarios;
    const D = BolmutSim.Data;
    const activeIds = new Set((state.activeIssues || []).map((i) => i.id));
    if (!Array.isArray(state.recentDynamicTplIds)) state.recentDynamicTplIds = [];
    if (!Array.isArray(state.recentApprovalIds)) state.recentApprovalIds = [];
    if (!Array.isArray(state.recentApprovalTplIds)) state.recentApprovalTplIds = [];
    if (!Array.isArray(state.recentInvitationIds)) state.recentInvitationIds = [];
    if (!Array.isArray(state.recentInvitationTplIds)) state.recentInvitationTplIds = [];
    if (!Array.isArray(state.recentWarganetIds)) state.recentWarganetIds = [];

    const recentlyUsedIss = new Set(state.recentIssueIds || []);

    // Mix 2 curated issues + 2 dynamic procedural village issues across distinct kecamatans
    const pool = shuffle(S.ISSUES.filter((i) => !activeIds.has(i.id) && !recentlyUsedIss.has(i.id)));
    const fallback = shuffle(S.ISSUES.filter((i) => !activeIds.has(i.id)));
    const chosen = [];
    const usedKec = new Set();

    const tryPickCurated = (src, limit) => {
      for (const item of src) {
        if (chosen.length >= limit) break;
        if (!usedKec.has(item.kecamatanId) && !chosen.some((c) => c.id === item.id)) {
          chosen.push({ ...item, inspected: false });
          usedKec.add(item.kecamatanId);
          pushCooldown(state.recentIssueIds, item.id, 14);
        }
      }
    };
    tryPickCurated(pool, 2);
    if (chosen.length < 2) tryPickCurated(fallback, 2);

    // Find lowest sectors to steer dynamic issues realistically (with template cooldown!)
    const lowSectors = (state.sectors || []).slice().sort((a, b) => a.value - b.value).filter((s) => s.value < 62).map((s) => s.id);
    const remainingKecs = shuffle(D.KECAMATAN.map((k) => k.id).filter((id) => !usedKec.has(id)));

    for (let i = 0; chosen.length < 4; i++) {
      const kId = remainingKecs[i % remainingKecs.length] || D.KECAMATAN[i % D.KECAMATAN.length].id;
      const lowKey = lowSectors.length ? lowSectors[i % lowSectors.length] : null;
      state.dynamicSeq = (state.dynamicSeq || 0) + 1;
      const dynIss = S.generateDynamicIssue(kId, state.dynamicSeq, lowKey, state.recentDynamicTplIds);
      pushCooldown(state.recentDynamicTplIds, dynIss.tplId, 8);
      chosen.push(dynIss);
      usedKec.add(kId);
    }
    state.activeIssues = chosen;

    // 2 approvals: 1 curated (cooldown 8) + 1 dynamic (cooldown 5)
    const usedApp = new Set(state.recentApprovalIds);
    let appPool = shuffle(S.APPROVALS.filter((a) => !usedApp.has(a.id)));
    if (!appPool.length) appPool = shuffle(S.APPROVALS);
    const curatedApp = { ...appPool[0] };
    pushCooldown(state.recentApprovalIds, curatedApp.id, 8);
    state.dynamicSeq = (state.dynamicSeq || 0) + 1;
    const dynApp = S.generateDynamicApproval(state.dynamicSeq, state.recentApprovalTplIds);
    pushCooldown(state.recentApprovalTplIds, dynApp.tplId, 6);
    state.approvals = [curatedApp, dynApp];

    // 2 invitations: 1 curated (cooldown 6) + 1 dynamic (cooldown 5)
    const usedInv = new Set(state.recentInvitationIds);
    let invPool = shuffle(S.INVITATIONS.filter((i) => !usedInv.has(i.id)));
    if (!invPool.length) invPool = shuffle(S.INVITATIONS);
    const curatedInv = { ...invPool[0] };
    pushCooldown(state.recentInvitationIds, curatedInv.id, 6);
    state.dynamicSeq = (state.dynamicSeq || 0) + 1;
    const invKecId = D.KECAMATAN[(state.week + state.dynamicSeq) % D.KECAMATAN.length].id;
    const dynInv = S.generateDynamicInvitation(state.dynamicSeq, invKecId, state.recentInvitationTplIds);
    pushCooldown(state.recentInvitationTplIds, dynInv.tplId, 6);
    state.invitations = [curatedInv, dynInv];

    // Check seasonal calendar event trigger for this month & year
    const dateInfo = getDateLabel(state);
    if (!state.activeEvent) {
      const evt = S.SEASONAL_EVENTS.find((ev) => {
        if (ev.monthIdx !== dateInfo.monthIdx) return false;
        if (ev.minWeek && state.week < ev.minWeek) return false;
        const key = `${ev.id}_${dateInfo.year}`;
        return !(state.handledEvents || []).includes(key);
      });
      if (evt) {
        state.activeEvent = { ...evt, year: dateInfo.year, eventKey: `${evt.id}_${dateInfo.year}` };
      }
    }

    // 3 warganet posts: 2 reactive dynamic + 1 curated (cooldown 12)
    const usedWg = new Set(state.recentWarganetIds);
    let wgPool = shuffle(S.WARGANET.filter((w) => !usedWg.has(w.id)));
    if (!wgPool.length) wgPool = shuffle(S.WARGANET);
    const curatedWg = { ...wgPool[0], replied: false, replyText: "" };
    pushCooldown(state.recentWarganetIds, curatedWg.id, 12);
    const reactiveWg = S.generateReactiveWarganet(state);
    state.warganet = [...reactiveWg, curatedWg];
    state.warganetRepliesLeft = 2;

    // Weekly mission
    const mPool = S.WEEKLY_MISSIONS;
    const m = mPool[(state.week - 1) % mPool.length];
    state.weeklyMission = { ...m, progress: 0, claimed: false };

    state.weeklyActivitiesDone = [];
    state.weeklyDelegationsUsed = 0;
  }

  function createNewGame(config) {
    const D = BolmutSim.Data;
    const name = (config.name || "").trim() || D.randomName();
    const deputyName = (config.deputyName || "").trim() || D.randomName();
    const diffKey = DIFFICULTY_PROFILES[config.difficulty] ? config.difficulty : "realistis";
    const prof = DIFFICULTY_PROFILES[diffKey];

    const state = {
      id: uid("bolmut"),
      difficulty: diffKey,
      profile: {
        name: name,
        deputyName: deputyName,
        style: config.style || "pria_peci",
        skinTone: config.skinTone || "sawo",
        glasses: Boolean(config.glasses),
        photoDataUrl: config.photoDataUrl || null
      },
      week: 1,
      maxDays: 5,
      daysLeft: 5,
      kepuasan: prof.startKepuasan,
      kepercayaan: prof.startKepercayaan,
      stress: 18,
      integrity: 74,
      deputyCohesion: 72,
      kasDaerah: prof.startKas, // Miliar Rp flexible operational pool
      padRealized: 8.5, // Miliar Rp (skala realistis Bolmut ~Rp31-46 M/thn)
      padTarget: 38.0, // Miliar Rp (annual)
      padAmbition: "wajar",
      dompet: {
        savings: 42.0, // Juta Rp
        operational: 12.5, // Juta Rp
        monthlySalary: 18.5, // Juta Rp (gaji + tunjangan jabatan/operasional simulasi)
        lhkpnDone: false,
        sedekahCount: 0,
        businesses: [],
        gratificationOffer: null
      },
      kecamatan: D.KECAMATAN.map((k) => ({
        id: k.id,
        name: k.name,
        support: k.initialSupport,
        visitedCount: 0,
        issuesHandled: 0
      })),
      opds: D.OPDS.map((o) => ({
        id: o.id,
        kinerja: o.kinerja,
        hubungan: o.hubungan
      })),
      staff: D.STAFF.map((s) => ({
        id: s.id,
        semangat: s.semangat,
        autoTask: s.autoTask
      })),
      factions: D.FACTIONS.map((f) => ({
        id: f.id,
        support: f.support,
        audiensiCount: 0
      })),
      apbd: {
        pendidikan: 22,
        kesehatan: 12,
        infrastruktur: 42,
        pegawai: 18,
        lainnya: 6,
        defisit: 2,
        passedYear: null,
        lastVoteResult: null
      },
      bumds: D.BUMDS.map((b) => ({
        id: b.id,
        health: b.health,
        dividend: b.dividend
      })),
      sectors: D.SECTORS.map((s) => ({
        id: s.id,
        value: s.value
      })),
      activeIssues: [],
      approvals: [],
      invitations: [],
      warganet: [],
      warganetRepliesLeft: 2,
      weeklyMission: null,
      weeklyActivitiesDone: [],
      recentIssueIds: [],
      recentDynamicTplIds: [],
      recentApprovalIds: [],
      recentApprovalTplIds: [],
      recentInvitationIds: [],
      recentInvitationTplIds: [],
      recentWarganetIds: [],
      unlockedBadges: [],
      pengabdianPoints: 0,
      version: "3.0",
      sanctionLevel: 0,
      lowPerfStreak: 0,
      gameOver: false,
      onboardingSeen: false,
      opdHeads: {},
      opdRotateCooldown: {},
      dynamicSeq: 0,
      activeEvent: null,
      handledEvents: [],
      activeCrisis: null,
      recentCrisisIds: [],
      weeklyDelegationsUsed: 0,
      stats: {
        issuesResolved: 0,
        dynamicResolved: 0,
        delegatedCount: 0,
        inspectionsDone: 0,
        approvalsDone: 0,
        rawanRejected: 0,
        warganetReplied: 0,
        relaxActivities: 0,
        audiensiTotal: 0,
        paripurnaPassed: 0,
        wtpCount: 0,
        musimBaratHandled: 0,
        hutBolmutCount: 0,
        crisesHandled: 0,
        rotationsDone: 0,
        gratRejected: 0
      },
      activityLog: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    pickWeeklyItems(state);
    addLog(state, `Pelantikan Bupati ${name} & Wakil Bupati ${deputyName} di Boroko selesai. Masa kerja dimulai!`, "accent");
    saveGame(state);
    return state;
  }

  function bumpMission(state, type, amount) {
    const m = state.weeklyMission;
    if (!m || m.claimed) return;
    if (m.type === type) {
      m.progress = Math.min(m.target, m.progress + (amount || 1));
      if (m.progress >= m.target && !m.claimed) {
        m.claimed = true;
        state.pengabdianPoints += m.reward;
        addLog(state, `Misi pekan tuntas: "${m.title}" (+${m.reward} poin pengabdian).`, "accent");
      }
    }
  }

  function checkBadges(state) {
    const newly = [];
    const unlock = (id) => {
      if (!state.unlockedBadges.includes(id)) {
        state.unlockedBadges.push(id);
        const b = BolmutSim.Scenarios.BADGES.find((x) => x.id === id);
        if (b) {
          newly.push(b);
          state.pengabdianPoints += 25;
          addLog(state, `Lencana terbuka: ${b.icon} ${b.name} (+25 poin).`, "accent");
        }
      }
    };

    if (state.stats.issuesResolved >= 1) unlock("bdg_first_step");
    if (state.stats.inspectionsDone >= 3) unlock("bdg_field");
    if (state.stats.rawanRejected >= 2) unlock("bdg_integrity");
    if (state.stats.paripurnaPassed >= 1) unlock("bdg_apbd");
    if (state.kepercayaan >= 75) unlock("bdg_trust75");
    if (state.kepuasan >= 75) unlock("bdg_satis75");
    if (state.kecamatan.every((k) => k.visitedCount > 0 || k.issuesHandled > 0)) unlock("bdg_all6");
    if (state.stats.warganetReplied >= 5) unlock("bdg_warganet");
    if (state.stats.relaxActivities >= 3) unlock("bdg_culinary");
    if (state.padRealized / state.padTarget >= 0.35) unlock("bdg_pad");
    if (state.stats.audiensiTotal >= 3) unlock("bdg_dprd_ally");
    if (state.week >= 5) unlock("bdg_month1");
    if (state.week >= 12 && state.kepuasan >= 65) unlock("bdg_quarter");
    if (state.dompet.sedekahCount >= 2) unlock("bdg_sedekah");
    if (state.stats.delegatedCount >= 3) unlock("bdg_opd");
    if (state.dompet.lhkpnDone) unlock("bdg_lhkpn");
    if (state.stats.wtpCount >= 1) unlock("bdg_wtp");
    if (state.stats.musimBaratHandled >= 1) unlock("bdg_musim_barat");
    if (state.stats.hutBolmutCount >= 1) unlock("bdg_hut_bolmut");
    if (state.week >= 49) unlock("bdg_year1");
    if ((state.stats.crisesHandled || 0) >= 3) unlock("bdg_crisis_mgr");
    if (state.difficulty !== "santai" && state.kepuasan >= 80) unlock("bdg_realistis_80");
    if ((state.stats.rotationsDone || 0) >= 1) unlock("bdg_rotasi");
    if ((state.stats.gratRejected || 0) >= 1) unlock("bdg_antigrat");
    return newly;
  }

  function applySectorEffects(state, secMap) {
    if (!secMap) return;
    Object.keys(secMap).forEach((sid) => {
      const s = state.sectors.find((x) => x.id === sid);
      if (s) s.value = clamp(s.value + secMap[sid], 10, 100);
    });
  }

  function applyKecSupport(state, kecId, delta) {
    const k = state.kecamatan.find((x) => x.id === kecId);
    if (k) k.support = clamp(k.support + delta, 10, 100);
  }

  /* ---- Core Actions ---- */
  function inspectIssue(state, issueId) {
    const iss = state.activeIssues.find((i) => i.id === issueId);
    if (!iss) return { ok: false, msg: "Isu tidak ditemukan." };
    if (iss.inspected) return { ok: false, msg: "Isu ini sudah ditinjau di lapangan." };
    if (state.daysLeft < 1) return { ok: false, msg: "Sisa hari pekan ini habis. Akhiri pekan terlebih dahulu." };

    state.daysLeft -= 1;
    iss.inspected = true;
    state.stress = clamp(state.stress + 3, 0, 100);
    state.kepercayaan = clamp(state.kepercayaan + 2, 0, 100);
    state.stats.inspectionsDone += 1;
    state.pengabdianPoints += 12;
    const k = state.kecamatan.find((x) => x.id === iss.kecamatanId);
    if (k) {
      k.visitedCount += 1;
      k.support = clamp(k.support + 3, 10, 100);
    }
    bumpMission(state, "inspections_done", 1);
    const badges = checkBadges(state);
    addLog(state, `Tinjau lapangan "${iss.title}" di ${iss.desa}. Catatan analisis lapangan tersedia.`);
    saveGame(state);
    return { ok: true, msg: `Tinjauan lapangan selesai! ${iss.inspectHint}`, badges: badges };
  }

  function resolveIssue(state, issueId, choiceIdx, partnerOpdId) {
    const idx = state.activeIssues.findIndex((i) => i.id === issueId);
    if (idx < 0) return { ok: false, msg: "Isu tidak ditemukan." };
    const iss = state.activeIssues[idx];
    const ch = iss.choices[choiceIdx];
    if (!ch) return { ok: false, msg: "Pilihan tidak valid." };
    if (ch.days > state.daysLeft) return { ok: false, msg: `Butuh ${ch.days} hari kerja (sisa ${state.daysLeft} hari).` };
    if (ch.cost > state.kasDaerah) return { ok: false, msg: `Kas operasional tidak cukup (butuh Rp${ch.cost.toFixed(1)} M).` };

    state.daysLeft -= ch.days;
    state.kasDaerah = clampF(state.kasDaerah - ch.cost, 0, 999);

    const eff = ch.eff || {};
    const prof = getDifficultyProfile(state);
    const useDim = prof.expectationDecay;
    const matchedOpd = partnerOpdId === iss.recommendedOpd;
    const opdObj = state.opds.find((o) => o.id === (partnerOpdId || iss.recommendedOpd));

    let rawSat = eff.kepuasan || 0;
    let rawTrust = eff.kepercayaan || 0;
    let opdNote = "";

    if (matchedOpd && rawSat > 0) {
      if (prof.id === "realistis") {
        if (opdObj && opdObj.kinerja >= 68) rawSat += 1;
      } else {
        rawSat += 2;
        rawTrust += 1;
      }
    }
    if (iss.inspected && ch.best && rawSat > 0) {
      rawSat += prof.id === "realistis" ? 1 : 2;
    }

    // All bonuses go through diminishing returns together (closes 100% bypass loophole)
    let satDelta = scalePositiveStat(state.kepuasan, rawSat, prof.gainScale, useDim);
    let trustDelta = scalePositiveStat(state.kepercayaan, rawTrust, prof.gainScale, useDim);

    if (prof.id === "realistis" && opdObj && opdObj.kinerja < 62 && satDelta > 0) {
      satDelta = Math.max(0, satDelta - 1);
      opdNote = " Eksekusi tersendat karena kinerja OPD masih rendah (<62%).";
    }

    const extraStress = (prof.id === "realistis" && ch.cost >= 1.8) ? 1 : 0;

    state.kepuasan = clamp(state.kepuasan + satDelta, 0, 100);
    state.kepercayaan = clamp(state.kepercayaan + trustDelta, 0, 100);
    state.stress = clamp(state.stress + (eff.stres || 0) + extraStress, 0, 100);
    if (eff.pad) state.padRealized = clampF(state.padRealized + eff.pad, 0, 999);
    if (eff.sector) applySectorEffects(state, eff.sector);

    const k = state.kecamatan.find((x) => x.id === iss.kecamatanId);
    if (k) {
      const supDelta = scalePositiveStat(k.support, eff.support || 0, prof.gainScale + 0.15, useDim);
      k.support = clamp(k.support + supDelta + (matchedOpd && supDelta > 0 ? 1 : 0), 10, 100);
      k.issuesHandled += 1;
    }
    if (opdObj) {
      opdObj.kinerja = clamp(opdObj.kinerja + (ch.best ? 2 : 1), 30, 100);
      opdObj.hubungan = clamp(opdObj.hubungan + (matchedOpd ? 3 : 1), 20, 100);
    }

    state.activeIssues.splice(idx, 1);
    if (!iss.isDynamic) {
      state.recentIssueIds.unshift(iss.id);
      if (state.recentIssueIds.length > 12) state.recentIssueIds.length = 12;
    } else {
      state.stats.dynamicResolved = (state.stats.dynamicResolved || 0) + 1;
    }

    state.stats.issuesResolved += 1;
    state.pengabdianPoints += ch.best ? 22 : 10;
    bumpMission(state, "issues_resolved", 1);
    const badges = checkBadges(state);

    const opdName = BolmutSim.Data.getOpd(partnerOpdId || iss.recommendedOpd).short;
    addLog(
      state,
      `Menyelesaikan "${iss.title}" (${iss.desa}) bersama ${opdName}: ${ch.label} (Kepuasan ${satDelta >= 0 ? "+" : ""}${satDelta}%).`,
      ch.best ? "accent" : (satDelta < 0 ? "bad" : "normal")
    );
    saveGame(state);

    return {
      ok: true,
      best: Boolean(ch.best),
      msg: `Keputusan diterapkan (${satDelta >= 0 ? "+" : ""}${satDelta}% kepuasan, ${trustDelta >= 0 ? "+" : ""}${trustDelta}% kepercayaan).${opdNote}`,
      badges: badges
    };
  }

  function delegateIssue(state, issueId, opdId) {
    const idx = state.activeIssues.findIndex((i) => i.id === issueId);
    if (idx < 0) return { ok: false, msg: "Isu tidak ditemukan." };
    const prof = getDifficultyProfile(state);
    const used = state.weeklyDelegationsUsed || 0;
    if (used >= prof.maxDelegationsPerWeek) {
      return { ok: false, msg: `Kuota disposisi pekan ini habis (maks. ${prof.maxDelegationsPerWeek}/pekan). Tangani langsung atau akhiri pekan.` };
    }
    if (prof.delegationCost > state.kasDaerah) {
      return { ok: false, msg: `Kas operasional tidak cukup untuk disposisi (butuh Rp${prof.delegationCost.toFixed(1)} M).` };
    }

    const iss = state.activeIssues[idx];
    const opd = state.opds.find((o) => o.id === opdId) || state.opds[0];
    const matched = opdId === iss.recommendedOpd;
    const score = prof.id === "realistis"
      ? opd.kinerja + (matched ? 10 : -12)
      : opd.kinerja + (matched ? 15 : -8);
    const good = score >= (prof.id === "realistis" ? 78 : 72);

    state.weeklyDelegationsUsed = used + 1;
    state.kasDaerah = clampF(state.kasDaerah - prof.delegationCost, 0, 999);
    state.activeIssues.splice(idx, 1);
    if (!iss.isDynamic) {
      state.recentIssueIds.unshift(iss.id);
      if (state.recentIssueIds.length > 12) state.recentIssueIds.length = 12;
    } else {
      state.stats.dynamicResolved = (state.stats.dynamicResolved || 0) + 1;
    }

    const satDelta = good
      ? scalePositiveStat(state.kepuasan, prof.delegationSatGood, 1, prof.expectationDecay)
      : (prof.id === "realistis" ? -2 : -1);
    const trustDelta = good
      ? scalePositiveStat(state.kepercayaan, 1, 1, prof.expectationDecay)
      : (prof.id === "realistis" ? -2 : -1);

    state.kepuasan = clamp(state.kepuasan + satDelta, 0, 100);
    state.kepercayaan = clamp(state.kepercayaan + trustDelta, 0, 100);
    state.stress = clamp(state.stress + 1, 0, 100);
    opd.hubungan = clamp(opd.hubungan + 1, 20, 100);
    opd.kinerja = clamp(opd.kinerja + (matched ? 1 : 0), 30, 100);
    applyKecSupport(state, iss.kecamatanId, good ? 2 : -2);

    state.stats.delegatedCount += 1;
    state.stats.issuesResolved += 1;
    state.pengabdianPoints += good ? 8 : 3;
    bumpMission(state, "issues_resolved", 1);
    const badges = checkBadges(state);

    const opdShort = BolmutSim.Data.getOpd(opdId).short;
    addLog(state, `Disposisi "${iss.title}" ke ${opdShort} (${good ? "baik" : "kurang optimal"}, ${satDelta >= 0 ? "+" : ""}${satDelta}% kepuasan).`, good ? "normal" : "bad");
    saveGame(state);

    return {
      ok: true,
      msg: `Disposisi ke ${opdShort} (${prof.delegationCost ? `Rp${prof.delegationCost.toFixed(1)}M` : "gratis"}). ${good ? "Berjalan cukup baik" : "Kurang optimal (tingkatkan kinerja OPD!)"} (${satDelta >= 0 ? "+" : ""}${satDelta}% kepuasan).`,
      badges: badges
    };
  }

  function decideApproval(state, approvalId, action) {
    const idx = state.approvals.findIndex((a) => a.id === approvalId);
    if (idx < 0) return { ok: false, msg: "Berkas tidak ditemukan." };
    const app = state.approvals[idx];
    const eff = app.effects[action];
    if (!eff) return { ok: false, msg: "Tindakan tidak valid." };

    const prof = getDifficultyProfile(state);
    const satD = scalePositiveStat(state.kepuasan, eff.kepuasan || 0, prof.approvalScale, prof.expectationDecay);
    const trustD = scalePositiveStat(state.kepercayaan, eff.kepercayaan || 0, prof.approvalScale, prof.expectationDecay);
    state.kepuasan = clamp(state.kepuasan + satD, 0, 100);
    state.kepercayaan = clamp(state.kepercayaan + trustD, 0, 100);
    state.integrity = clamp(state.integrity + (eff.integritas || 0), 0, 100);
    if (eff.kas) state.kasDaerah = clampF(state.kasDaerah + eff.kas, 0, 999);
    if (eff.pad) state.padRealized = clampF(state.padRealized + eff.pad, 0, 999);
    state.stress = clamp(state.stress + 2, 0, 100);

    state.approvals.splice(idx, 1);
    state.recentApprovalIds.unshift(app.id);
    if (state.recentApprovalIds.length > 8) state.recentApprovalIds.length = 8;

    state.stats.approvalsDone += 1;
    if (app.risk === "rawan" && action === "kembalikan") {
      state.stats.rawanRejected += 1;
      state.pengabdianPoints += 20;
    } else {
      state.pengabdianPoints += 8;
    }
    bumpMission(state, "approvals_done", 1);
    const badges = checkBadges(state);

    addLog(state, `Persetujuan "${app.title}": ${action.toUpperCase()} — ${eff.msg}`, app.risk === "rawan" && action === "setujui" ? "bad" : "normal");
    saveGame(state);
    return { ok: true, msg: eff.msg, kind: app.risk === "rawan" && action === "setujui" ? "bad" : "ok", badges: badges };
  }

  function respondInvitation(state, invId, mode) {
    const idx = state.invitations.findIndex((i) => i.id === invId);
    if (idx < 0) return { ok: false, msg: "Undangan tidak ditemukan." };
    const inv = state.invitations[idx];

    if (mode === "hadir") {
      if (state.daysLeft < 1) return { ok: false, msg: "Butuh 1 hari kerja untuk hadir langsung." };
      state.daysLeft -= 1;
      const e = inv.hadir;
      const prof = getDifficultyProfile(state);
      state.kepuasan = clamp(state.kepuasan + scalePositiveStat(state.kepuasan, e.kepuasan || 0, prof.gainScale, prof.expectationDecay), 0, 100);
      state.kepercayaan = clamp(state.kepercayaan + scalePositiveStat(state.kepercayaan, e.kepercayaan || 0, prof.gainScale, prof.expectationDecay), 0, 100);
      state.stress = clamp(state.stress + (e.stres || 0), 0, 100);
      if (e.pad) state.padRealized = clampF(state.padRealized + e.pad, 0, 999);
      if (e.supportKec) applyKecSupport(state, e.supportKec.id, e.supportKec.val);
      if (e.dprdAll) state.factions.forEach((f) => { f.support = clamp(f.support + e.dprdAll, 10, 100); });
      if (e.sector) applySectorEffects(state, e.sector);
      state.pengabdianPoints += 14;
      addLog(state, `Hadir langsung di "${inv.title}" (${inv.loc}).`);
    } else if (mode === "wakilkan") {
      const e = inv.wakil;
      const prof = getDifficultyProfile(state);
      state.kepuasan = clamp(state.kepuasan + scalePositiveStat(state.kepuasan, e.kepuasan || 0, prof.gainScale, prof.expectationDecay), 0, 100);
      state.kepercayaan = clamp(state.kepercayaan + scalePositiveStat(state.kepercayaan, e.kepercayaan || 0, prof.gainScale, prof.expectationDecay), 0, 100);
      state.deputyCohesion = clamp(state.deputyCohesion + (e.cohesion || 0), 0, 100);
      if (e.supportKec) applyKecSupport(state, e.supportKec.id, e.supportKec.val);
      if (e.dprdAll) state.factions.forEach((f) => { f.support = clamp(f.support + e.dprdAll, 10, 100); });
      if (e.sector) applySectorEffects(state, e.sector);
      state.pengabdianPoints += 8;
      addLog(state, `Menugaskan Wakil Bupati/Sekda menghadiri "${inv.title}".`);
    } else {
      state.kepuasan = clamp(state.kepuasan - 2, 0, 100);
      state.deputyCohesion = clamp(state.deputyCohesion - 2, 0, 100);
      addLog(state, `Menolak undangan "${inv.title}".`, "bad");
    }

    state.invitations.splice(idx, 1);
    const badges = checkBadges(state);
    saveGame(state);
    return {
      ok: true,
      msg: mode === "hadir" ? `Anda menghadiri "${inv.title}".` : mode === "wakilkan" ? `Undangan diwakilkan dengan rapi.` : `Undangan dilewati.`,
      badges: badges
    };
  }

  function doActivity(state, activityId) {
    const act = BolmutSim.Scenarios.ACTIVITIES.find((a) => a.id === activityId);
    if (!act) return { ok: false, msg: "Kegiatan tidak ditemukan." };
    if (act.oncePerWeek && state.weeklyActivitiesDone.includes(activityId)) {
      return { ok: false, msg: "Kegiatan ini sudah dilakukan pekan ini." };
    }
    if (act.days > state.daysLeft) return { ok: false, msg: `Butuh ${act.days} hari kerja (sisa ${state.daysLeft} hari).` };
    if (act.cost > state.kasDaerah) return { ok: false, msg: `Kas operasional daerah tidak mencukupi.` };
    if (act.personalCost > state.dompet.savings) return { ok: false, msg: `Saldo tabungan pribadi tidak mencukupi.` };

    state.daysLeft -= act.days;
    state.kasDaerah = clampF(state.kasDaerah - act.cost, 0, 999);
    state.dompet.savings = clampF(state.dompet.savings - act.personalCost, 0, 9999);
    state.weeklyActivitiesDone.push(activityId);

    const e = act.eff || {};
    const prof = getDifficultyProfile(state);
    const rawSat = (prof.id === "realistis" && act.group === "santai") ? 0 : (e.kepuasan || 0);
    state.kepuasan = clamp(state.kepuasan + scalePositiveStat(state.kepuasan, rawSat, prof.gainScale, prof.expectationDecay), 0, 100);
    state.kepercayaan = clamp(state.kepercayaan + scalePositiveStat(state.kepercayaan, e.kepercayaan || 0, prof.gainScale, prof.expectationDecay), 0, 100);
    state.stress = clamp(state.stress + (e.stres || 0), 0, 100);
    if (e.cohesion) state.deputyCohesion = clamp(state.deputyCohesion + e.cohesion, 0, 100);
    if (e.pad) state.padRealized = clampF(state.padRealized + e.pad, 0, 999);
    if (e.dprdAll) state.factions.forEach((f) => { f.support = clamp(f.support + e.dprdAll, 10, 100); });
    if (e.opdAll) state.opds.forEach((o) => { o.kinerja = clamp(o.kinerja + e.opdAll, 30, 100); });
    if (e.supportKec) applyKecSupport(state, e.supportKec.id, e.supportKec.val);
    if (e.lowestKec) {
      const sorted = state.kecamatan.slice().sort((a, b) => a.support - b.support);
      if (sorted[0]) {
        sorted[0].support = clamp(sorted[0].support + e.lowestKec, 10, 100);
        sorted[0].visitedCount += 1;
      }
    }
    if (e.sector) applySectorEffects(state, e.sector);

    if (act.group === "santai") state.stats.relaxActivities += 1;
    state.pengabdianPoints += act.group === "kerja" ? 12 : 5;
    bumpMission(state, "activities_done", 1);
    const badges = checkBadges(state);

    addLog(state, `Kegiatan: ${act.title}.`);
    saveGame(state);
    return { ok: true, msg: `${act.title} selesai!`, badges: badges };
  }

  function replyWarganet(state, postId, tone) {
    if (state.warganetRepliesLeft <= 0) return { ok: false, msg: "Kuota balas warganet pekan ini habis (maks 2/pekan)." };
    const post = state.warganet.find((w) => w.id === postId);
    if (!post || post.replied) return { ok: false, msg: "Komentar sudah dibalas." };

    post.replied = true;
    state.warganetRepliesLeft -= 1;
    const prof = getDifficultyProfile(state);
    if (tone === "empatik") {
      post.replyText = "Terima kasih masukannya! Tim OPD terkait kami instruksikan menindaklanjuti secara terbuka.";
      state.kepercayaan = clamp(state.kepercayaan + scalePositiveStat(state.kepercayaan, prof.warganetTrust, 1, prof.expectationDecay), 0, 100);
      state.kepuasan = clamp(state.kepuasan + prof.warganetSat, 0, 100);
      state.pengabdianPoints += 8;
    } else {
      post.replyText = "Semua program sudah sesuai jadwal anggaran. Mohon masyarakat bersabar mengikuti mekanisme.";
      state.kepercayaan = clamp(state.kepercayaan - 1, 0, 100);
      state.stress = clamp(state.stress + 1, 0, 100);
      state.pengabdianPoints += 3;
    }
    state.stats.warganetReplied += 1;
    bumpMission(state, "warganet_replied", 1);
    const badges = checkBadges(state);
    addLog(state, `Membalas ${post.author} (${tone}).`);
    saveGame(state);
    return { ok: true, msg: tone === "empatik" ? "Balasan empatik mendapat respons positif warga!" : "Balasan formal terkirim.", badges: badges };
  }

  function opdAction(state, opdId, action) {
    const o = state.opds.find((x) => x.id === opdId);
    const info = BolmutSim.Data.getOpd(opdId);
    if (!o) return { ok: false, msg: "OPD tidak ditemukan." };
    if (state.daysLeft < 1) return { ok: false, msg: "Sisa hari pekan ini habis." };

    state.daysLeft -= 1;
    if (action === "evaluasi") {
      o.kinerja = clamp(o.kinerja + 7, 30, 100);
      o.hubungan = clamp(o.hubungan - 2, 20, 100);
      state.stress = clamp(state.stress + 3, 0, 100);
      addLog(state, `Evaluasi kinerja ${info.short}: kinerja naik (+7).`);
      saveGame(state);
      return { ok: true, msg: `Evaluasi tegas ${info.short} selesai (+7 kinerja).` };
    } else {
      o.hubungan = clamp(o.hubungan + 9, 20, 100);
      o.kinerja = clamp(o.kinerja + 3, 30, 100);
      state.stress = clamp(state.stress + 2, 0, 100);
      addLog(state, `Rapat koordinasi santai dengan ${info.short}: hubungan erat (+9).`);
      saveGame(state);
      return { ok: true, msg: `Koordinasi ${info.short} berjalan akrab (+9 hubungan, +3 kinerja).` };
    }
  }

  function toggleStaffAuto(state, staffId) {
    const s = state.staff.find((x) => x.id === staffId);
    if (!s) return;
    s.autoTask = !s.autoTask;
    saveGame(state);
  }

  function motivateStaff(state, staffId) {
    const s = state.staff.find((x) => x.id === staffId);
    if (!s) return { ok: false, msg: "Staf tidak ditemukan." };
    if (state.dompet.operational < 0.8) return { ok: false, msg: "Dana operasional pribadi tidak cukup." };
    state.dompet.operational = clampF(state.dompet.operational - 0.8, 0, 999);
    s.semangat = clamp(s.semangat + 16, 20, 100);
    state.stress = clamp(state.stress - 2, 0, 100);
    saveGame(state);
    return { ok: true, msg: "Apresiasi diberikan! Semangat staf meningkat." };
  }

  function setPadAmbition(state, mode) {
    state.padAmbition = mode;
    if (mode === "aman") state.padTarget = 32.0;
    else if (mode === "wajar") state.padTarget = 38.0;
    else state.padTarget = 46.0;
    saveGame(state);
  }

  function investBumd(state, bumdId) {
    const b = state.bumds.find((x) => x.id === bumdId);
    const meta = BolmutSim.Data.BUMDS.find((x) => x.id === bumdId);
    if (!b) return { ok: false, msg: "BUMD tidak ditemukan." };
    if (state.kasDaerah < 2.5) return { ok: false, msg: "Butuh Rp2,5 M dari kas daerah." };
    state.kasDaerah = clampF(state.kasDaerah - 2.5, 0, 999);
    b.health = clamp(b.health + 12, 20, 100);
    b.dividend = clampF(b.dividend + 0.5, 0.5, 10);
    state.padRealized = clampF(state.padRealized + 1.1, 0, 999);
    addLog(state, `Penyertaan modal ${meta.name}: layanan membaik & dividen naik.`);
    saveGame(state);
    return { ok: true, msg: `Modal kerja untuk ${meta.name} disalurkan (+12% kesehatan BUMD).` };
  }

  function audiensiFraksi(state, factionId) {
    const f = state.factions.find((x) => x.id === factionId);
    const meta = BolmutSim.Data.FACTIONS.find((x) => x.id === factionId);
    if (!f) return { ok: false, msg: "Fraksi tidak ditemukan." };
    if (state.daysLeft < 1) return { ok: false, msg: "Butuh 1 hari kerja untuk audiensi." };
    state.daysLeft -= 1;
    f.support = clamp(f.support + 12, 10, 100);
    f.audiensiCount += 1;
    state.stress = clamp(state.stress + 4, 0, 100);
    state.stats.audiensiTotal += 1;
    state.pengabdianPoints += 10;
    const badges = checkBadges(state);
    addLog(state, `Audiensi bersama ${meta.name}: dukungan fraksi naik menjadi ${f.support}%.`);
    saveGame(state);
    return { ok: true, msg: `Audiensi hangat bersama ${meta.name} (+12% dukungan fraksi).`, badges: badges };
  }

  function validateApbd(apbd) {
    const total = apbd.pendidikan + apbd.kesehatan + apbd.infrastruktur + apbd.pegawai + apbd.lainnya;
    const rules = [
      { key: "total", ok: total === 100, label: `Total = ${total}% (harus 100%)` },
      { key: "pendidikan", ok: apbd.pendidikan >= 20, label: `Pendidikan ≥ 20% (${apbd.pendidikan}%)` },
      { key: "kesehatan", ok: apbd.kesehatan >= 10, label: `Kesehatan ≥ 10% (${apbd.kesehatan}%)` },
      { key: "infrastruktur", ok: apbd.infrastruktur >= 40, label: `Infrastruktur ≥ 40% (${apbd.infrastruktur}%)` },
      { key: "pegawai", ok: apbd.pegawai <= 30, label: `Pegawai ≤ 30% (${apbd.pegawai}%)` },
      { key: "defisit", ok: apbd.defisit <= 5, label: `Defisit ≤ 5% (${apbd.defisit}%)` }
    ];
    return {
      total: total,
      rules: rules,
      allValid: rules.every((r) => r.ok)
    };
  }

  function submitParipurna(state) {
    const val = validateApbd(state.apbd);
    if (!val.allValid) {
      return { ok: false, msg: "Rancangan KUA-PPAS belum memenuhi aturan wajib APBD!" };
    }
    const year = getDateLabel(state).year;
    if (state.apbd.passedYear === year) {
      return { ok: false, msg: `KUA-PPAS Tahun ${year} sudah disahkan di Paripurna.` };
    }

    const prof = getDifficultyProfile(state);
    let yesSeats = 0;
    const breakdown = state.factions.map((f) => {
      const meta = BolmutSim.Data.FACTIONS.find((x) => x.id === f.id);
      // Alignment bonuses
      let score = f.support;
      if (f.id === "bintang" && state.apbd.pendidikan >= 22 && state.apbd.kesehatan >= 12) score += 7;
      if (f.id === "pesisir" && state.apbd.infrastruktur >= 42) score += 6;
      if (f.id === "harmoni" && state.apbd.pegawai <= 24 && state.apbd.defisit <= 3) score += 7;
      if (f.id === "kelapa" && state.apbd.infrastruktur >= 40) score += 5;
      if (f.id === "karya" && state.apbd.lainnya >= 5) score += 5;
      const agree = score >= prof.dprdAgreeThreshold;
      if (agree) yesSeats += meta.seats;
      return { name: meta.name, seats: meta.seats, color: meta.color, agree: agree, score: score };
    });

    const passed = yesSeats >= 11; // Majority of 20 seats
    state.apbd.lastVoteResult = { year: year, yesSeats: yesSeats, noSeats: 20 - yesSeats, passed: passed, breakdown: breakdown };
    if (passed) {
      const prof = getDifficultyProfile(state);
      state.apbd.passedYear = year;
      state.kasDaerah = clampF(state.kasDaerah + prof.paripurnaKas, 0, 999);
      state.kepuasan = clamp(state.kepuasan + scalePositiveStat(state.kepuasan, 6, prof.eventScale, prof.expectationDecay), 0, 100);
      state.kepercayaan = clamp(state.kepercayaan + scalePositiveStat(state.kepercayaan, 7, prof.eventScale, prof.expectationDecay), 0, 100);
      state.stats.paripurnaPassed += 1;
      state.pengabdianPoints += 60;
      addLog(state, `Rapat Paripurna DPRD sahkan KUA-PPAS ${year} (${yesSeats}/20 kursi setuju)! Kas daerah +Rp${prof.paripurnaKas.toFixed(1)} M.`, "accent");
    } else {
      state.kepercayaan = clamp(state.kepercayaan - 5, 0, 100);
      state.stress = clamp(state.stress + 8, 0, 100);
      addLog(state, `KUA-PPAS ${year} ditunda Paripurna (${yesSeats}/20 kursi setuju). Perlu audiensi fraksi.`, "bad");
    }
    const badges = checkBadges(state);
    saveGame(state);
    return { ok: true, passed: passed, result: state.apbd.lastVoteResult, badges: badges };
  }

  function dompetAction(state, action) {
    if (action === "sedekah") {
      if (state.dompet.savings < 2.0) return { ok: false, msg: "Tabungan tidak mencukupi (butuh Rp2,0 jt)." };
      state.dompet.savings = clampF(state.dompet.savings - 2.0, 0, 9999);
      state.dompet.sedekahCount += 1;
      state.kepercayaan = clamp(state.kepercayaan + 2, 0, 100);
      state.stress = clamp(state.stress - 6, 0, 100);
      state.pengabdianPoints += 12;
      const badges = checkBadges(state);
      addLog(state, "Bersedekah untuk panti asuhan & warga kurang mampu di Boroko.");
      saveGame(state);
      return { ok: true, msg: "Sedekah tersalurkan! Hati tenang (-6 stres, +2 kepercayaan).", badges: badges };
    }
    if (action === "lhkpn") {
      if (state.dompet.lhkpnDone) return { ok: false, msg: "LHKPN periode ini sudah dilaporkan." };
      state.dompet.lhkpnDone = true;
      state.integrity = clamp(state.integrity + 8, 0, 100);
      state.kepercayaan = clamp(state.kepercayaan + 4, 0, 100);
      state.pengabdianPoints += 25;
      const badges = checkBadges(state);
      addLog(state, "Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) tuntas dilaporkan.", "accent");
      saveGame(state);
      return { ok: true, msg: "LHKPN diterima tepat waktu! Integritas & kepercayaan publik naik.", badges: badges };
    }
    return { ok: false, msg: "Aksi tidak dikenali." };
  }

  /* ---- Seasonal Event Resolution ---- */
  function resolveSeasonalEvent(state, choiceIdx) {
    const evt = state.activeEvent;
    if (!evt) return { ok: false, msg: "Tidak ada event aktif." };
    const ch = evt.choices[choiceIdx];
    if (!ch) return { ok: false, msg: "Pilihan tidak valid." };
    if (ch.days > state.daysLeft) return { ok: false, msg: `Butuh ${ch.days} hari kerja (sisa ${state.daysLeft} hari).` };
    if (ch.cost > state.kasDaerah) return { ok: false, msg: `Kas operasional tidak cukup (butuh Rp${ch.cost.toFixed(1)} M).` };

    state.daysLeft -= ch.days;
    state.kasDaerah = clampF(state.kasDaerah - ch.cost, 0, 999);
    const e = ch.eff || {};

    let resultMsg = `Event "${evt.title}": ${ch.label}.`;
    let kind = "ok";

    if (evt.specialType === "audit_bpk") {
      const biro = (state.sectors.find((s) => s.id === "birokrasi") || { value: 60 }).value;
      const wtpOk = ch.special === "audit_open" && state.integrity >= 72 && biro >= 62 && state.dompet.lhkpnDone;
      if (ch.special === "audit_open" && wtpOk) {
        state.stats.wtpCount = (state.stats.wtpCount || 0) + 1;
        state.kepercayaan = clamp(state.kepercayaan + 10, 0, 100);
        state.kepuasan = clamp(state.kepuasan + 8, 0, 100);
        state.pengabdianPoints += 100;
        resultMsg = "🏆 SELAMAT! BPK RI menganugerahkan OPINI WTP (Wajar Tanpa Pengecualian) untuk Kabupaten Bolmut! (+100 poin)";
      } else if (ch.special === "audit_open") {
        state.kepercayaan = clamp(state.kepercayaan + 3, 0, 100);
        state.kepuasan = clamp(state.kepuasan + 2, 0, 100);
        state.pengabdianPoints += 25;
        resultMsg = "Opini BPK: WDP (Wajar Dengan Pengecualian). Tingkatkan Integritas ≥72%, Birokrasi ≥62, & LHKPN untuk WTP tahun depan!";
        kind = "warn";
      } else if (ch.special === "audit_delay") {
        kind = "bad";
        resultMsg = "Keterlambatan dokumen menurunkan opini pemeriksaan & kepercayaan publik.";
      } else {
        resultMsg = "Laporan standar diterima dengan sejumlah catatan perbaikan administrasi.";
        kind = "warn";
      }
    } else if (evt.specialType === "evaluasi_tahun") {
      const avgSec = Math.round(state.sectors.reduce((a, b) => a + b.value, 0) / state.sectors.length);
      const score = Math.round((state.kepuasan + state.kepercayaan + avgSec) / 3);
      const grade = score >= 75 ? "Sangat Memuaskan (A)" : score >= 62 ? "Baik (B)" : "Perlu Perbaikan (C)";
      const bonus = score >= 75 ? 120 : score >= 62 ? 60 : 20;
      state.pengabdianPoints += bonus;
      state.kepuasan = clamp(state.kepuasan + (score >= 62 ? 5 : 1), 0, 100);
      state.kepercayaan = clamp(state.kepercayaan + (score >= 62 ? 5 : 2), 0, 100);
      resultMsg = `Evaluasi Tahunan Bolmut: Predikat ${grade} (Skor ${score}/100, +${bonus} poin pengabdian)!`;
    } else {
      if (ch.special === "musim_barat") state.stats.musimBaratHandled = (state.stats.musimBaratHandled || 0) + 1;
      if (ch.special === "hut_bolmut") state.stats.hutBolmutCount = (state.stats.hutBolmutCount || 0) + 1;
      state.pengabdianPoints += 30;
    }

    const prof = getDifficultyProfile(state);
    state.kepuasan = clamp(state.kepuasan + scalePositiveStat(state.kepuasan, e.kepuasan || 0, prof.eventScale, prof.expectationDecay), 0, 100);
    state.kepercayaan = clamp(state.kepercayaan + scalePositiveStat(state.kepercayaan, e.kepercayaan || 0, prof.eventScale, prof.expectationDecay), 0, 100);
    state.integrity = clamp(state.integrity + (e.integritas || 0), 0, 100);
    state.stress = clamp(state.stress + (e.stres || 0), 0, 100);
    if (e.pad) state.padRealized = clampF(state.padRealized + e.pad, 0, 999);
    if (e.allKec) state.kecamatan.forEach((k) => { k.support = clamp(k.support + e.allKec, 10, 100); });
    if (e.kecId) applyKecSupport(state, e.kecId, e.kecVal || 0);
    if (e.dprdAll) state.factions.forEach((f) => { f.support = clamp(f.support + e.dprdAll, 10, 100); });
    if (e.sector) applySectorEffects(state, e.sector);

    if (!Array.isArray(state.handledEvents)) state.handledEvents = [];
    state.handledEvents.push(evt.eventKey || `${evt.id}_${evt.year}`);
    state.activeEvent = null;

    const badges = checkBadges(state);
    addLog(state, resultMsg, kind === "bad" ? "bad" : "accent");
    saveGame(state);
    return { ok: true, kind: kind, msg: resultMsg, badges: badges };
  }

  /* ---- Breaking Crisis Resolution ---- */
  function resolveCrisis(state, choiceIdx) {
    const crs = state.activeCrisis;
    if (!crs) return { ok: false, msg: "Tidak ada krisis aktif." };
    const ch = crs.choices[choiceIdx];
    if (!ch) return { ok: false, msg: "Pilihan tidak valid." };
    if (ch.days > state.daysLeft) return { ok: false, msg: `Butuh ${ch.days} hari kerja (sisa ${state.daysLeft} hari).` };
    if (ch.cost > state.kasDaerah) return { ok: false, msg: `Kas operasional tidak cukup (butuh Rp${ch.cost.toFixed(1)} M).` };

    const prof = getDifficultyProfile(state);
    state.daysLeft -= ch.days;
    state.kasDaerah = clampF(state.kasDaerah - ch.cost, 0, 999);
    const e = ch.eff || {};

    const satD = scalePositiveStat(state.kepuasan, e.kepuasan || 0, 1, prof.expectationDecay);
    const trustD = scalePositiveStat(state.kepercayaan, e.kepercayaan || 0, 1, prof.expectationDecay);

    state.kepuasan = clamp(state.kepuasan + satD, 0, 100);
    state.kepercayaan = clamp(state.kepercayaan + trustD, 0, 100);
    state.integrity = clamp(state.integrity + (e.integritas || 0), 0, 100);
    state.stress = clamp(state.stress + (e.stres || 0), 0, 100);
    if (e.kas) state.kasDaerah = clampF(state.kasDaerah + e.kas, 0, 999);
    if (e.pad) state.padRealized = clampF(state.padRealized + e.pad, 0, 999);
    if (e.allKec) state.kecamatan.forEach((k) => { k.support = clamp(k.support + e.allKec, 10, 100); });
    if (e.dprdAll) state.factions.forEach((f) => { f.support = clamp(f.support + e.dprdAll, 10, 100); });
    if (e.sector) applySectorEffects(state, e.sector);

    state.stats.crisesHandled = (state.stats.crisesHandled || 0) + 1;
    state.pengabdianPoints += 25;
    if (!Array.isArray(state.recentCrisisIds)) state.recentCrisisIds = [];
    state.recentCrisisIds.unshift(crs.id);
    if (state.recentCrisisIds.length > 4) state.recentCrisisIds.length = 4;
    state.activeCrisis = null;

    const badges = checkBadges(state);
    const msg = `Krisis "${crs.title}" ditangani: ${ch.label} (${satD >= 0 ? "+" : ""}${satD}% kepuasan, ${trustD >= 0 ? "+" : ""}${trustD}% kepercayaan).`;
    addLog(state, msg, satD <= -4 || trustD <= -4 ? "bad" : "accent");
    saveGame(state);
    return { ok: true, kind: satD <= -4 ? "bad" : "warn", msg: msg, badges: badges };
  }

  /* ---- End Week Tick ---- */
  function endWeek(state) {
    const before = {
      kepuasan: state.kepuasan,
      kepercayaan: state.kepercayaan,
      stress: state.stress,
      pad: state.padRealized
    };
    const notes = [];

    const prof = getDifficultyProfile(state);

    // 1. Unresolved emergency/service issues penalty
    const unresolved = state.activeIssues.length;
    if (unresolved > 0) {
      const daruratLeft = state.activeIssues.filter((i) => i.category === "darurat").length;
      const penSat = unresolved * prof.unresolvedNormal + daruratLeft * (prof.unresolvedDarurat - prof.unresolvedNormal);
      state.kepuasan = clamp(state.kepuasan - penSat, 0, 100);
      state.kepercayaan = clamp(state.kepercayaan - Math.ceil(penSat * 0.7), 0, 100);
      notes.push(`${unresolved} isu belum tertangani (-${penSat}% kepuasan${daruratLeft ? `, termasuk ${daruratLeft} isu darurat` : ""}).`);
    }

    // 1a. Unresolved breaking crisis penalty
    if (state.activeCrisis) {
      state.kepuasan = clamp(state.kepuasan - 7, 0, 100);
      state.kepercayaan = clamp(state.kepercayaan - 6, 0, 100);
      notes.push(`🚨 Krisis "${state.activeCrisis.title}" dibiarkan berlarut (-7% kepuasan, -6% kepercayaan)!`);
    }

    // 1b. Tiered realistic expectation decay & lagging sector/kecamatan drag
    if (prof.expectationDecay) {
      if (state.kepuasan > 88) {
        state.kepuasan = clamp(state.kepuasan - 6, 0, 100);
        notes.push("Ekspektasi publik sangat tinggi (>88%): kepuasan terkoreksi alami -6%.");
      } else if (state.kepuasan > 80) {
        state.kepuasan = clamp(state.kepuasan - 4, 0, 100);
        notes.push("Ekspektasi publik tinggi (>80%): kepuasan terkoreksi alami -4%.");
      } else if (state.kepuasan > 70) {
        state.kepuasan = clamp(state.kepuasan - 2, 0, 100);
        notes.push("Ekspektasi warga tinggi (>70%): kepuasan terkoreksi alami -2%.");
      }
      const lowKec = state.kecamatan.find((k) => k.support < 48);
      const lowSec = state.sectors.find((s) => s.value < 50);
      if (lowKec || lowSec) {
        state.kepuasan = clamp(state.kepuasan - 2, 0, 100);
        if (lowKec) {
          notes.push(`Ketimpangan wilayah: dukungan Kec. ${lowKec.name} rendah (${lowKec.support}%), kepuasan -2%.`);
        } else {
          const secMeta = BolmutSim.Data.SECTORS.find((x) => x.id === lowSec.id);
          notes.push(`Sektor tertinggal: ${secMeta ? secMeta.name : lowSec.id} (${lowSec.value}/100), kepuasan -2%.`);
        }
      }
      if (state.padAmbition === "ambisius") {
        state.kepuasan = clamp(state.kepuasan - 2, 0, 100);
        state.kasDaerah = clampF(state.kasDaerah + 0.6, 0, 999);
        notes.push("Target PAD Ambisius: tambahan kas +Rp0,6 M, namun beban retribusi menekan kepuasan (-2%).");
      }
    }

    // 1c. Critical DPRD watches priority sectors
    state.factions.forEach((f) => {
      const meta = BolmutSim.Data.FACTIONS.find((x) => x.id === f.id);
      if (!meta || !meta.watchSector) return;
      const sec = state.sectors.find((s) => s.id === meta.watchSector);
      if (!sec) return;
      if (sec.value < 55) f.support = clamp(f.support - 2, 10, 100);
      else if (sec.value >= 72) f.support = clamp(f.support + 1, 10, 100);
    });

    // 2. Staff auto-tasks
    state.staff.forEach((st) => {
      if (!st.autoTask) return;
      if (st.id === "sekda") {
        state.opds.forEach((o) => { o.kinerja = clamp(o.kinerja + 1, 30, 100); });
        notes.push("Sekda memacu disiplin OPD otomatis (+1 kinerja seluruh OPD).");
      } else if (st.id === "prokompim") {
        state.kepercayaan = clamp(state.kepercayaan + 2, 0, 100);
        notes.push("Prokompim meredam isu media (+2% kepercayaan).");
      } else if (st.id === "sespri") {
        state.stress = clamp(state.stress - 5, 0, 100);
        notes.push("Sespri merapikan agenda pekan depan (-5 stres).");
      } else if (st.id === "ajudan") {
        state.kecamatan.forEach((k) => { k.support = clamp(k.support + 1, 10, 100); });
        notes.push("Ajudan mengawal kunjungan ramah tamah (+1% dukungan kecamatan).");
      }
      st.semangat = clamp(st.semangat - 3, 20, 100);
    });

    // 3. Weekly PAD & BUMD contribution (realistic Bolmut fiscal scale ~Rp32-46M/yr)
    const avgOpd = state.opds.reduce((a, b) => a + b.kinerja, 0) / state.opds.length;
    const ambFactor = state.padAmbition === "ambisius" ? 1.2 : state.padAmbition === "aman" ? 0.85 : 1.0;
    const weeklyPad = clampF((0.62 + (avgOpd - 60) * 0.015) * ambFactor, 0.35, 1.8);
    const weeklyDividend = state.bumds.reduce((a, b) => a + b.dividend * 0.08, 0);
    state.padRealized = clampF(state.padRealized + weeklyPad + weeklyDividend, 0, 999);
    state.kasDaerah = clampF(state.kasDaerah + prof.weeklyKasBase + weeklyDividend * 0.9, 0, 999);
    notes.push(`Realisasi PAD +Rp${(weeklyPad + weeklyDividend).toFixed(1)} M · Kas operasional +Rp${(prof.weeklyKasBase + weeklyDividend * 0.9).toFixed(1)} M.`);

    // 4. Every 4 weeks: monthly salary, side business income, operational top-up & gratification dilemma
    if (state.week % 4 === 0) {
      const bizIds = state.dompet.businesses || [];
      let bizIncome = 0;
      bizIds.forEach((bid) => {
        const meta = (BolmutSim.Data.BUSINESSES || []).find((b) => b.id === bid);
        if (meta) bizIncome += meta.monthlyIncome;
      });
      const totalIn = state.dompet.monthlySalary * 0.55 + bizIncome;
      state.dompet.savings = clampF(state.dompet.savings + totalIn, 0, 9999);
      state.dompet.operational = clampF(state.dompet.operational + 8.0, 0, 999);
      notes.push(`Gaji bulanan${bizIncome > 0 ? ` + usaha sampingan (Rp${bizIncome.toFixed(1)} jt)` : ""} masuk tabungan (+Rp${totalIn.toFixed(1)} jt) & dana operasional terisi.`);
      if (!state.dompet.gratificationOffer && BolmutSim.Scenarios.GRATIFICATION_OFFERS) {
        const pick = shuffle(BolmutSim.Scenarios.GRATIFICATION_OFFERS)[0];
        if (pick) {
          state.dompet.gratificationOffer = { ...pick };
          notes.push(`⚠️ Tawaran gratifikasi masuk di tab Dompet: "${pick.title}".`);
        }
      }
    }

    // 4b. UU 23/2014 Supervision & Sanction Ladder
    if (state.kepuasan < 30 || state.kepercayaan < 30 || state.integrity < 40) {
      state.lowPerfStreak = (state.lowPerfStreak || 0) + 1;
      if (state.lowPerfStreak >= 6) {
        state.sanctionLevel = 3;
        state.gameOver = true;
        notes.push("🚨 UU 23/2014 Tingkat 3: Evaluasi berat & pemberhentian sementara. Masa kepemimpinan berakhir.");
      } else if (state.lowPerfStreak >= 4) {
        state.sanctionLevel = 2;
        notes.push("⚠️ UU 23/2014 Tingkat 2: Peringatan Keras Kemendagri (jatah kerja berkurang 1 hari!).");
      } else if (state.lowPerfStreak >= 2) {
        state.sanctionLevel = 1;
        notes.push("⚠️ UU 23/2014 Tingkat 1: Teguran Tertulis Gubernur Sulawesi Utara.");
      }
    } else if (state.kepuasan >= 42 && state.kepercayaan >= 42 && state.integrity >= 52) {
      state.lowPerfStreak = Math.max(0, (state.lowPerfStreak || 0) - 1);
      if (state.lowPerfStreak < 2) state.sanctionLevel = 0;
      else if (state.lowPerfStreak < 4) state.sanctionLevel = Math.min(state.sanctionLevel, 1);
      else if (state.lowPerfStreak < 6) state.sanctionLevel = Math.min(state.sanctionLevel, 2);
    }

    // 5. Advance week & check stress burnout / sanction penalty
    state.week += 1;
    let burnout = false;
    if (state.stress >= 95) {
      burnout = true;
      state.stress = 55;
      state.daysLeft = 3;
      notes.push("⚠️ Stres mencapai puncak! Anda harus istirahat medis 2 hari kerja pekan depan.");
    } else if (state.stress >= 85) {
      state.daysLeft = 4;
      notes.push("Stres tinggi (>85): jatah pekan depan berkurang 1 hari kerja.");
    } else {
      state.daysLeft = state.maxDays;
    }
    if (state.sanctionLevel === 2) {
      state.daysLeft = Math.max(2, state.daysLeft - 1);
    }

    const pilkadaMilestone = state.week === 241;
    if (pilkadaMilestone) {
      notes.push("🗳️ Genap 1 Periode (5 Tahun)! Cek Proyeksi Elektabilitas di tab Daerah.");
    }

    // Natural slight stress ease over weekend
    if (!burnout) state.stress = clamp(state.stress - 4, 0, 100);

    // Pick new week content
    pickWeeklyItems(state);

    // Trigger Breaking News crisis periodically
    if (!state.activeCrisis && state.week % prof.crisisInterval === 0) {
      const recent = new Set(state.recentCrisisIds || []);
      let cPool = shuffle(BolmutSim.Scenarios.CRISES.filter((c) => !recent.has(c.id)));
      if (!cPool.length) cPool = shuffle(BolmutSim.Scenarios.CRISES);
      state.activeCrisis = { ...cPool[0], weekTriggered: state.week };
      notes.push(`🚨 Breaking News: ${state.activeCrisis.title}!`);
      // Refresh first reactive warganet post so citizens immediately react to the breaking crisis
      const freshWg = BolmutSim.Scenarios.generateReactiveWarganet(state);
      if (freshWg[0] && Array.isArray(state.warganet)) {
        state.warganet[0] = freshWg[0];
      }
    }

    const badges = checkBadges(state);
    const d = getDateLabel(state);
    addLog(state, `Memasuki Pekan ${state.week} (${d.month} ${d.year}).`, burnout ? "bad" : "accent");
    saveGame(state);

    return {
      week: state.week,
      dateLabel: d.label,
      burnout: burnout,
      deltas: {
        kepuasan: state.kepuasan - before.kepuasan,
        kepercayaan: state.kepercayaan - before.kepercayaan,
        stress: state.stress - before.stress,
        pad: Math.round((state.padRealized - before.pad) * 10) / 10
      },
      notes: notes,
      badges: badges,
      gameOver: Boolean(state.gameOver),
      pilkadaMilestone: pilkadaMilestone
    };
  }

  /* ---- v3.0: OPD Rotation, Personal Businesses, Gratification & Electability ---- */
  function rotateOpdHead(state, opdId) {
    const o = state.opds.find((x) => x.id === opdId);
    const info = BolmutSim.Data.getOpd(opdId);
    if (!o) return { ok: false, msg: "OPD tidak ditemukan." };
    if (state.daysLeft < 1) return { ok: false, msg: "Butuh 1 hari kerja untuk rotasi kepala OPD." };
    if (state.kasDaerah < 0.6) return { ok: false, msg: "Kas operasional tidak mencukupi (butuh Rp0,6 M)." };
    if (!state.opdRotateCooldown) state.opdRotateCooldown = {};
    const readyWeek = state.opdRotateCooldown[opdId] || 0;
    if (state.week < readyWeek) {
      return { ok: false, msg: `${info.short} baru saja dirotasi. Bisa dirotasi lagi mulai Pekan ${readyWeek}.` };
    }
    state.daysLeft -= 1;
    state.kasDaerah = clampF(state.kasDaerah - 0.6, 0, 999);
    if (!state.opdHeads) state.opdHeads = {};
    const newName = BolmutSim.Data.randomName();
    state.opdHeads[opdId] = newName;
    state.opdRotateCooldown[opdId] = state.week + 4;
    o.kinerja = clamp(Math.max(o.kinerja + 14, 76), 30, 92);
    o.hubungan = 68;
    state.stress = clamp(state.stress + 3, 0, 100);
    state.stats.rotationsDone = (state.stats.rotationsDone || 0) + 1;
    state.pengabdianPoints += 15;
    const badges = checkBadges(state);
    addLog(state, `Rotasi Kepala ${info.short} ke ${newName} (kinerja segar ${o.kinerja}%).`, "accent");
    saveGame(state);
    return { ok: true, msg: `Rotasi ${info.short} selesai! Kepala baru: ${newName} (kinerja ${o.kinerja}%).`, badges: badges };
  }

  function buyBusiness(state, bizId) {
    const biz = (BolmutSim.Data.BUSINESSES || []).find((b) => b.id === bizId);
    if (!biz) return { ok: false, msg: "Usaha tidak ditemukan." };
    if (!Array.isArray(state.dompet.businesses)) state.dompet.businesses = [];
    if (state.dompet.businesses.includes(bizId)) return { ok: false, msg: "Usaha ini sudah Anda miliki." };
    if (state.dompet.savings < biz.cost) return { ok: false, msg: `Tabungan pribadi tidak cukup (butuh Rp${biz.cost.toFixed(1)} jt).` };
    state.dompet.savings = clampF(state.dompet.savings - biz.cost, 0, 9999);
    state.dompet.businesses.push(bizId);
    addLog(state, `Membuka usaha sampingan halal: ${biz.name} (+Rp${biz.monthlyIncome.toFixed(1)} jt/bulan).`);
    saveGame(state);
    return { ok: true, msg: `${biz.name} aktif! Pendapatan +Rp${biz.monthlyIncome.toFixed(1)} jt setiap 4 pekan.` };
  }

  function decideGratification(state, action) {
    const offer = state.dompet && state.dompet.gratificationOffer;
    if (!offer) return { ok: false, msg: "Tidak ada tawaran gratifikasi." };
    state.dompet.gratificationOffer = null;
    if (action === "tolak") {
      state.integrity = clamp(state.integrity + 8, 0, 100);
      state.kepercayaan = clamp(state.kepercayaan + 5, 0, 100);
      state.pengabdianPoints += 30;
      state.stats.gratRejected = (state.stats.gratRejected || 0) + 1;
      const badges = checkBadges(state);
      const msg = `Tawaran "${offer.title}" ditolak tegas & dilaporkan! (+8% integritas, +5% kepercayaan)`;
      addLog(state, msg, "accent");
      saveGame(state);
      return { ok: true, kind: "ok", msg: msg, badges: badges };
    } else {
      state.dompet.savings = clampF(state.dompet.savings + offer.amount, 0, 9999);
      state.integrity = clamp(state.integrity - 20, 0, 100);
      state.kepercayaan = clamp(state.kepercayaan - 12, 0, 100);
      state.lowPerfStreak = (state.lowPerfStreak || 0) + 2;
      const msg = `Anda menerima Rp${offer.amount.toFixed(1)} jt. Integritas jatuh tajam (-20%) & risiko audit meningkat!`;
      addLog(state, msg, "bad");
      saveGame(state);
      return { ok: true, kind: "bad", msg: msg, badges: [] };
    }
  }

  function getElectability(state) {
    const avgKec = (state.kecamatan || []).reduce((a, b) => a + b.support, 0) / Math.max(1, (state.kecamatan || []).length);
    const avgSec = (state.sectors || []).reduce((a, b) => a + b.value, 0) / Math.max(1, (state.sectors || []).length);
    const wtpBonus = Math.min(10, ((state.stats && state.stats.wtpCount) || 0) * 5);
    const raw = state.kepuasan * 0.35 + state.kepercayaan * 0.25 + state.integrity * 0.15 + avgKec * 0.15 + Math.min(100, avgSec + wtpBonus) * 0.10;
    return clamp(raw, 0, 100);
  }

  function setDifficulty(state, mode) {
    if (!state || !DIFFICULTY_PROFILES[mode]) return false;
    state.difficulty = mode;
    saveGame(state);
    return true;
  }

  function exportSaveJSON(state) {
    if (!state) return "";
    return JSON.stringify(migrateState({ ...state }), null, 2);
  }

  function importSaveJSON(rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== "object" || !parsed.profile || !parsed.profile.name || !Array.isArray(parsed.kecamatan)) {
        return { ok: false, msg: "File backup tidak valid atau bukan simpanan Simulator Bolmut." };
      }
      const migrated = migrateState(parsed);
      if (!migrated.id) migrated.id = uid("bolmut");
      saveGame(migrated);
      return { ok: true, state: migrated, msg: `Backup Bupati ${migrated.profile.name} berhasil dipulihkan!` };
    } catch (_) {
      return { ok: false, msg: "Gagal membaca file JSON backup." };
    }
  }

  return {
    DIFFICULTY_PROFILES: DIFFICULTY_PROFILES,
    getDifficultyProfile: getDifficultyProfile,
    setDifficulty: setDifficulty,
    exportSaveJSON: exportSaveJSON,
    importSaveJSON: importSaveJSON,
    loadSaves: loadSaves,
    saveGame: saveGame,
    deleteSave: deleteSave,
    createNewGame: createNewGame,
    getDateLabel: getDateLabel,
    inspectIssue: inspectIssue,
    resolveIssue: resolveIssue,
    delegateIssue: delegateIssue,
    decideApproval: decideApproval,
    respondInvitation: respondInvitation,
    doActivity: doActivity,
    replyWarganet: replyWarganet,
    opdAction: opdAction,
    toggleStaffAuto: toggleStaffAuto,
    motivateStaff: motivateStaff,
    setPadAmbition: setPadAmbition,
    investBumd: investBumd,
    audiensiFraksi: audiensiFraksi,
    validateApbd: validateApbd,
    submitParipurna: submitParipurna,
    dompetAction: dompetAction,
    resolveSeasonalEvent: resolveSeasonalEvent,
    resolveCrisis: resolveCrisis,
    rotateOpdHead: rotateOpdHead,
    buyBusiness: buyBusiness,
    decideGratification: decideGratification,
    getElectability: getElectability,
    migrateState: migrateState,
    endWeek: endWeek
  };
})();
