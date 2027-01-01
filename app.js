(() => {
  const STORAGE_KEY = "winthor_youtube_links_v2";
  // Modo Consultor protegido pela autenticação real de GP (window.JWAuth)
  const VIDEO_ENABLED_PHASES = new Set([4, 5, 6, 8, 13, 14, 15, 16]);
  const BULK_VIDEO_PHASES = new Set([
    "parametrizacao",
    "parametrizacao-wms",
    "treinamento-essencial-1",
    "treinamento-essencial-2",
    "treinamento-wms"
  ]);
  const DATA = window.WINTHOR_SCHEDULE_DATA;

  if (!DATA || !Array.isArray(DATA.phases)) {
    console.error("Dados do cronograma não encontrados.");
    return;
  }

  // State (read ?etapa=<id> if opened directly on etapas.html)
  const initialEtapaParam = new URLSearchParams(window.location.search).get("etapa");
  const initialPhase = DATA.phases.find((p) => p.id === initialEtapaParam) || DATA.phases[0];
  const state = {
    activePhaseId: initialPhase.id,
    searchQuery: "",
    selectedResps: new Set(),
    onlyVideo: false,
    includeTreino2: true,
    includeWms: false,
    consultantUnlocked: false,
    consultantMode: false,
    editingTaskId: null,
    activeVideoTaskId: null,
    activeVideoIndex: 0,
    videoOverrides: loadOverrides(),
    // Multi-client Journey State (Supabase)
    activeClient: null,
    gpClients: [],
    completedPhases: new Map(),
    completedTasks: new Set(),
    watchedVideos: new Set(),
    commentsByPhase: new Map(),
    termoRespostas: new Map(),
    termoLogs: [],
    journeyLoading: false
  };

  // DOM Elements
  const elKpiPhases = document.getElementById("kpiPhases");
  const elKpiDuration = document.getElementById("kpiDuration");
  const elKpiDurationLabel = document.getElementById("kpiDurationLabel");
  const elKpiTasks = document.getElementById("kpiTasks");
  const elKpiVideos = document.getElementById("kpiVideos");
  const elGanttTotalPhasesText = document.getElementById("ganttTotalPhasesText");
  const elHeroTotalPhasesText = document.getElementById("heroTotalPhasesText");
  const elGanttTotalDurationText = document.getElementById("ganttTotalDurationText");
  const elGanttMonths = document.getElementById("ganttMonthsHeader");
  const elGanttRows = document.getElementById("ganttRows");
  const elPhaseSidebar = document.getElementById("phaseSidebar");
  const elPhaseDetail = document.getElementById("phaseDetail");
  const elGlobalSearch = document.getElementById("globalSearch");
  const elBtnClearSearch = document.getElementById("btnClearSearch");
  const elChkOnlyVideo = document.getElementById("chkOnlyVideo");
  const elChkTreino2 = document.getElementById("chkTreino2");
  const elChkWms = document.getElementById("chkWms");
  const elBtnGenerateReport = document.getElementById("btnGenerateReport");
  const elBtnNavHome = document.getElementById("btnNavHome");
  const elBtnConsultant = document.getElementById("btnConsultantMode");
  const elConsultantBar = document.getElementById("consultantBar");
  const elBtnDownloadJs = document.getElementById("btnDownloadJs");
  const elBtnExportJson = document.getElementById("btnExportJson");
  const elInputImportJson = document.getElementById("inputImportJson");

  // Auth Modal
  const elAuthModal = document.getElementById("authModal");
  const elAuthForm = document.getElementById("authForm");
  const elInputPassword = document.getElementById("inputConsultantPassword");
  const elAuthError = document.getElementById("authErrorMsg");
  const elBtnCloseAuth = document.getElementById("btnCloseAuthModal");
  const elBtnCancelAuth = document.getElementById("btnCancelAuth");

  // Video Modal
  const elVideoModal = document.getElementById("videoModal");
  const elVideoPlaylistBar = document.getElementById("videoPlaylistBar");
  const elVideoIframe = document.getElementById("videoIframe");
  const elVideoBadge = document.getElementById("videoModalBadge");
  const elVideoTitle = document.getElementById("videoModalTitle");
  const elVideoDesc = document.getElementById("videoModalDesc");
  const elVideoExtLink = document.getElementById("videoExternalLink");
  const elBtnToggleModalVideoWatched = document.getElementById("btnToggleModalVideoWatched");
  const elBtnCloseVideo = document.getElementById("btnCloseVideoModal");
  const elJourneyMount = document.getElementById("journeyDashboardMount");
  const elEtapasAuthGate = document.getElementById("etapasAuthGate");
  const elBtnAuthGateLogin = document.getElementById("btnAuthGateLogin");

  // Edit Modal
  const elEditModal = document.getElementById("editModal");
  const elEditBadge = document.getElementById("editModalBadge");
  const elEditTitle = document.getElementById("editModalTitle");
  const elEditVideoCount = document.getElementById("editVideoCount");
  const elEditVideosList = document.getElementById("editVideosList");
  const elEditForm = document.getElementById("editVideoForm");
  const elInputYtTitle = document.getElementById("inputYoutubeTitle");
  const elInputYtUrl = document.getElementById("inputYoutubeUrl");
  const elEditPreview = document.getElementById("editPreviewBox");
  const elEditPreviewThumb = document.getElementById("editPreviewThumb");
  const elBtnCancelEdit = document.getElementById("btnCancelEdit");
  const elBtnCloseEdit = document.getElementById("btnCloseEditModal");

  const elToast = document.getElementById("toast");

  // =========================================================
  // ACTIVE PHASES CALCULATION (DYNAMIC TRAINING SCOPE)
  // =========================================================
  function getActivePhases() {
    const filtered = DATA.phases.filter((p) => {
      if (!state.includeTreino2 && (p.number === 8 || p.number === 9)) return false;
      if (!state.includeWms && p.isWms) return false;
      return true;
    });

    let cursor = 0;
    return filtered.map((p, idx) => {
      const startDay = cursor;
      const endDay = cursor + p.durationDays;
      cursor = endDay;
      return {
        ...p,
        displayNumber: idx + 1,
        calcStartDay: startDay,
        calcEndDay: endDay
      };
    });
  }

  // =========================================================
  // HELPERS
  // =========================================================
  function loadOverrides() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveOverrides() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.videoOverrides));
    } catch (err) {
      console.warn("Não foi possível salvar no localStorage:", err);
    }
  }

  function getTaskVideos(task) {
    if (Object.prototype.hasOwnProperty.call(state.videoOverrides, task.id)) {
      return Array.isArray(state.videoOverrides[task.id]) ? state.videoOverrides[task.id] : [];
    }
    if (Array.isArray(task.videos)) {
      return task.videos;
    }
    if (task.youtubeUrl) {
      return [{ title: task.title, url: task.youtubeUrl }];
    }
    return [];
  }

  function extractYouTubeId(url) {
    if (!url || typeof url !== "string") return null;
    const trimmed = url.trim();
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
      /^([A-Za-z0-9_-]{11})$/
    ];
    for (const re of patterns) {
      const m = trimmed.match(re);
      if (m) return m[1];
    }
    return null;
  }

  function normalizeResp(resp) {
    const r = (resp || "").toUpperCase().replace(/\s*\/\s*/g, " / ").trim();
    if (r === "TOTVS") return "TOTVS";
    if (r === "CLIENTE") return "CLIENTE";
    return "TOTVS / CLIENTE";
  }

  function respClass(resp) {
    const norm = normalizeResp(resp);
    if (norm === "TOTVS") return "totvs";
    if (norm === "CLIENTE") return "cliente";
    return "shared";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    elToast.textContent = msg;
    elToast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.add("hidden"), 3200);
  }

  function findTaskById(taskId) {
    for (const phase of DATA.phases) {
      const found = phase.tasks.find((t) => t.id === taskId);
      if (found) return { phase, task: found };
    }
    return null;
  }

  function isVideoEnabledForTask(phaseNumber, task) {
    if (!VIDEO_ENABLED_PHASES.has(phaseNumber)) return false;
    if (task.noVideo) return false;
    if ((task.group || "").toUpperCase() === "MIGRAÇÃO") return false;
    return true;
  }

  function countVideosInPhase(phase) {
    return phase.tasks.reduce((acc, t) => acc + (isVideoEnabledForTask(phase.number, t) ? getTaskVideos(t).length : 0), 0);
  }

  function isLoggedIn() {
    return Boolean(window.JWAuth && window.JWAuth.isLoggedIn());
  }

  function isGpUser() {
    return Boolean(window.JWAuth && window.JWAuth.isGp());
  }

  function videoKeyFor(task, video, idx) {
    const ytId = extractYouTubeId(video && video.url);
    return `${task.id}::${ytId || idx}`;
  }

  function getTermoStats() {
    if (window.JWTermoVirada && typeof window.JWTermoVirada.getProgressStats === "function") {
      return window.JWTermoVirada.getProgressStats(state.activeClient, state.termoRespostas);
    }
    const totalItems = 21;
    const procTotal = 10;
    const fiscTotal = 11;
    let markedItems = 0;
    let procMarked = 0;
    let fiscMarked = 0;
    if (state.termoRespostas && typeof state.termoRespostas.forEach === "function") {
      state.termoRespostas.forEach((_val, key) => {
        const k = String(key);
        if (k.startsWith("termo_fisc_")) {
          markedItems++;
          fiscMarked++;
        } else if (k.startsWith("termo_proc_")) {
          markedItems++;
          procMarked++;
        }
      });
    }
    const contadorNomeOk = Boolean(state.activeClient && String(state.activeClient.contador_nome || "").trim());
    const contadorCrcOk = Boolean(state.activeClient && String(state.activeClient.contador_crc_cpf || "").trim());
    const contadorOk = contadorNomeOk && contadorCrcOk;
    return {
      totalItems,
      markedItems,
      pendingItemsCount: Math.max(0, totalItems - markedItems),
      procTotal,
      procMarked,
      fiscTotal,
      fiscMarked,
      contadorNomeOk,
      contadorCrcOk,
      contadorOk,
      totalUnits: totalItems + 1,
      doneUnits: markedItems + (contadorOk ? 1 : 0),
      isComplete: markedItems >= totalItems && contadorOk
    };
  }

  function getTermoWmsStats() {
    if (window.JWTermoViradaWms && typeof window.JWTermoViradaWms.getProgressStats === "function") {
      return window.JWTermoViradaWms.getProgressStats(state.activeClient, state.termoRespostas);
    }
    const totalItems = 28;
    const paramTotal = 5;
    const treinoTotal = 23;
    let markedItems = 0;
    let paramMarked = 0;
    let treinoMarked = 0;
    if (state.termoRespostas && typeof state.termoRespostas.forEach === "function") {
      state.termoRespostas.forEach((_val, key) => {
        const k = String(key);
        if (k.startsWith("termo_wms_p_")) {
          markedItems++;
          paramMarked++;
        } else if (k.startsWith("termo_wms_t_")) {
          markedItems++;
          treinoMarked++;
        }
      });
    }
    const gestorNomeOk = Boolean(state.activeClient && String(state.activeClient.gestor_logistica_nome || "").trim());
    const gestorCpfOk = Boolean(state.activeClient && String(state.activeClient.gestor_logistica_cpf || "").trim());
    const gestorOk = gestorNomeOk && gestorCpfOk;
    return {
      totalItems,
      markedItems,
      pendingItemsCount: Math.max(0, totalItems - markedItems),
      paramTotal,
      paramMarked,
      treinoTotal,
      treinoMarked,
      gestorNomeOk,
      gestorCpfOk,
      gestorOk,
      totalUnits: totalItems + 1,
      doneUnits: markedItems + (gestorOk ? 1 : 0),
      isComplete: markedItems >= totalItems && gestorOk
    };
  }

  function getStageDisplayNumber(phaseId, fallbackNum) {
    const active = getActivePhases();
    const found = active.find((p) => p.id === phaseId);
    return found ? found.displayNumber : fallbackNum;
  }

  function isGoLiveBlocked() {
    if (!isLoggedIn() || !state.activeClient) return false;
    if (!getTermoStats().isComplete) return true;
    if (state.includeWms && !getTermoWmsStats().isComplete) return true;
    return false;
  }

  function isPhaseFullyChecked(phase) {
    if (!phase) return true;
    const pm = computePhaseMetrics(phase);
    const total = pm.tasksTotal + pm.videosTotal;
    if (total === 0) return true;
    return pm.tasksDone >= pm.tasksTotal && pm.videosDone >= pm.videosTotal;
  }

  function getPreviousStageBlocker(phase, activePhases) {
    if (!isLoggedIn() || !state.activeClient || !phase) return null;
    const list = activePhases || getActivePhases();
    const idx = list.findIndex((p) => p.id === phase.id);
    if (idx <= 0) return null;
    const prev = list[idx - 1];
    if (state.completedPhases.has(prev.id) || isPhaseFullyChecked(prev)) {
      return null;
    }
    const pm = computePhaseMetrics(prev);
    return {
      prevPhase: prev,
      pm,
      message: `Bloqueado: conclua 100% da Etapa ${prev.displayNumber} — ${prev.title} (ou aguarde homologação do GP) antes de marcar esta etapa.`
    };
  }

  function computePhaseMetrics(phase) {
    const isPhaseDone = state.completedPhases.has(phase.id);
    const phaseDoneMeta = state.completedPhases.get(phase.id) || null;
    let tasksTotal = phase.tasks.length;
    let tasksDone = 0;
    let videosTotal = 0;
    let videosDone = 0;

    const allowVid = VIDEO_ENABLED_PHASES.has(phase.number);
    for (const t of phase.tasks) {
      if (state.completedTasks.has(t.id)) tasksDone++;
      if (allowVid && isVideoEnabledForTask(phase.number, t)) {
        const vids = getTaskVideos(t);
        videosTotal += vids.length;
        vids.forEach((v, idx) => {
          if (state.watchedVideos.has(videoKeyFor(t, v, idx))) videosDone++;
        });
      }
    }

    // Include Termo de Liberação de Virada (21 items + mandatory accountant block) in Etapa 11 & overall project evolution
    if (phase.id === "visita-inspecao") {
      const ts = getTermoStats();
      tasksTotal += ts.totalUnits;
      tasksDone += ts.doneUnits;
    }

    // Include Termo de Liberação da Virada — WMS (28 items + mandatory Gestor de Logística block) in Visita de Inspeção do WMS
    if (phase.id === "visita-inspecao-wms") {
      const tw = getTermoWmsStats();
      tasksTotal += tw.totalUnits;
      tasksDone += tw.doneUnits;
    }

    let pct = 0;
    if (isPhaseDone) {
      pct = 100;
    } else {
      const denom = tasksTotal + videosTotal;
      if (denom > 0) {
        // Up to 85% from tasks + videos; remaining 15% upon official GP stage sign-off
        pct = Math.min(85, Math.round(((tasksDone + videosDone) / denom) * 85));
      }
    }

    return { isPhaseDone, phaseDoneMeta, tasksTotal, tasksDone, videosTotal, videosDone, pct };
  }

  function computeJourneyMetrics(activePhases) {
    let phasesDone = 0;
    let tasksTotal = 0;
    let tasksDone = 0;
    let videosTotal = 0;
    let videosDone = 0;
    let sumPhasePct = 0;

    for (const p of activePhases) {
      const m = computePhaseMetrics(p);
      if (m.isPhaseDone) phasesDone++;
      tasksTotal += m.tasksTotal;
      tasksDone += m.tasksDone;
      videosTotal += m.videosTotal;
      videosDone += m.videosDone;
      sumPhasePct += m.pct;
    }

    const phasesTotal = activePhases.length;
    const overallPct = phasesTotal > 0 ? Math.round(sumPhasePct / phasesTotal) : 0;
    const videosPct = videosTotal > 0 ? Math.round((videosDone / videosTotal) * 100) : 0;

    return {
      phasesTotal,
      phasesDone,
      tasksTotal,
      tasksDone,
      videosTotal,
      videosDone,
      overallPct,
      videosPct
    };
  }

  function syncAuthGate() {
    if (!elEtapasAuthGate) return;
    const logged = isLoggedIn();
    elEtapasAuthGate.classList.toggle("hidden", logged);
    const secFases = document.getElementById("fases-projeto");
    const secFluxo = document.getElementById("fluxo-interativo");
    if (secFases) secFases.classList.toggle("hidden", !logged);
    if (secFluxo) secFluxo.classList.toggle("hidden", !logged);
  }

  function renderJourneyDashboard(activePhases) {
    if (!elJourneyMount) return;
    if (!isLoggedIn()) {
      elJourneyMount.innerHTML = "";
      return;
    }

    const isGp = isGpUser();
    const client = state.activeClient;

    if (!client) {
      elJourneyMount.innerHTML = `
        <div class="journey-dash-card">
          <div class="journey-dash-empty">
            <div>
              <strong>Nenhum cliente selecionado</strong>
              <p>Cadastre ou selecione um cliente no Painel do GP para acompanhar e homologar a jornada de implantação.</p>
            </div>
            ${isGp ? `<a href="clientes.html" class="btn-primary-sm" style="text-decoration:none;">Ir para Gestão de Acessos (GP)</a>` : ""}
          </div>
        </div>
      `;
      return;
    }

    const m = computeJourneyMetrics(activePhases);
    const startDateFormatted = client.start_date
      ? new Date(client.start_date + "T12:00:00").toLocaleDateString("pt-BR")
      : new Date().toLocaleDateString("pt-BR");

    elJourneyMount.innerHTML = `
      <div class="journey-dash-card">
        <div class="journey-dash-top">
          <div class="journey-client-info">
            <span class="journey-eyebrow">${isGp ? "VISÃO DO GERENTE DE PROJETOS (GP)" : "SUA JORNADA DE IMPLANTAÇÃO WINTHOR"}</span>
            <div class="journey-client-title-row">
              ${isGp && state.gpClients.length > 0 ? `
                <label class="sr-only" for="gpClientQuickSelect">Selecionar Cliente</label>
                <select id="gpClientQuickSelect" class="gp-client-select">
                  ${state.gpClients.map((c) => `
                    <option value="${c.id}" ${c.id === client.id ? "selected" : ""}>
                      ${escapeHtml(c.company_name)}${c.project_code ? ` (${escapeHtml(c.project_code)})` : ""}
                    </option>
                  `).join("")}
                </select>
                <a href="clientes.html" class="btn-gp-inline" style="text-decoration:none;">Gestão de Acessos</a>
                <button type="button" id="btnQuickEditClient" class="btn-gp-inline btn-gp-edit-inline" title="Editar dados cadastrais deste cliente">Editar Cliente</button>
              ` : `
                <h3 class="journey-company-name">${escapeHtml(client.company_name)}</h3>
                ${client.project_code ? `<span class="gp-code-pill">${escapeHtml(client.project_code)}</span>` : ""}
              `}
            </div>
            <div class="journey-client-meta">
              <span>Início do Projeto: <strong>${startDateFormatted}</strong></span>
              <span>·</span>
              <span>Escopo: <strong>${state.includeTreino2 ? "Essencial 1 + Essencial 2" : "Essencial 1 (Obrigatório)"}</strong></span>
              ${client.contact_name ? `<span>·</span><span>Ponto Focal: <strong>${escapeHtml(client.contact_name)}</strong></span>` : ""}
            </div>
          </div>

          <div class="journey-meters-grid">
            <div class="journey-meter-box">
              <div class="meter-head">
                <span class="meter-title">Evolução Geral da Jornada</span>
                <span class="meter-pct pct-primary">${m.overallPct}%</span>
              </div>
              <div class="meter-track">
                <div class="meter-fill fill-primary" style="width: ${m.overallPct}%;"></div>
              </div>
              <div class="meter-sub">
                <strong>${m.phasesDone}/${m.phasesTotal}</strong> etapas homologadas pelo GP · <strong>${m.tasksDone}/${m.tasksTotal}</strong> atividades marcadas
              </div>
            </div>

            <div class="journey-meter-box">
              <div class="meter-head">
                <span class="meter-title">Capacitação — Vídeos Assistidos</span>
                <span class="meter-pct pct-video">${m.videosPct}%</span>
              </div>
              <div class="meter-track">
                <div class="meter-fill fill-video" style="width: ${m.videosPct}%;"></div>
              </div>
              <div class="meter-sub">
                <strong>${m.videosDone} de ${m.videosTotal}</strong> vídeos tutoriais assistidos pelo cliente
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const sel = document.getElementById("gpClientQuickSelect");
    if (sel) {
      sel.addEventListener("change", (e) => {
        window.JWAuth.setSelectedClientId(e.target.value);
      });
    }
    const btnQuickEdit = document.getElementById("btnQuickEditClient");
    if (btnQuickEdit && isGp && state.activeClient) {
      btnQuickEdit.addEventListener("click", () => openQuickEditClientModal(state.activeClient));
    }
  }

  // =========================================================
  // RENDER KPIs & GANTT CHART
  // =========================================================
  function renderKpis(activePhases) {
    const totalDays = activePhases.reduce((acc, p) => acc + p.durationDays, 0);
    const approxMonths = Math.max(1, Math.round(totalDays / 30));
    const totalTasks = activePhases.reduce((acc, p) => acc + p.tasks.length, 0);
    const totalVideos = activePhases.reduce((acc, p) => acc + countVideosInPhase(p), 0);

    if (elKpiPhases) elKpiPhases.textContent = activePhases.length;
    if (elKpiDuration) elKpiDuration.textContent = `~${approxMonths} ${approxMonths === 1 ? "mês" : "meses"}`;
    if (elKpiDurationLabel) {
      elKpiDurationLabel.textContent = `Tempo Médio (${totalDays} dias)`;
    }
    if (elKpiTasks) elKpiTasks.textContent = totalTasks;
    if (elKpiVideos) elKpiVideos.textContent = totalVideos;

    if (elGanttTotalPhasesText) {
      elGanttTotalPhasesText.textContent = activePhases.length;
    }
    if (elHeroTotalPhasesText) {
      elHeroTotalPhasesText.textContent = activePhases.length;
    }
    if (elGanttTotalDurationText) {
      elGanttTotalDurationText.textContent = `${approxMonths} ${approxMonths === 1 ? "mês" : "meses"} (${totalDays} dias)`;
    }

    if (elChkTreino2) {
      elChkTreino2.checked = state.includeTreino2;
      // Only GP (or unlogged public visitor simulating) can toggle scope; logged-in client sees GP-defined scope
      elChkTreino2.disabled = isLoggedIn() && !isGpUser();
    }
    if (elChkWms) {
      elChkWms.checked = state.includeWms;
      elChkWms.disabled = isLoggedIn() && !isGpUser();
    }
  }

  function renderGantt(activePhases) {
    if (!elGanttMonths || !elGanttRows) return;
    const totalDays = activePhases.reduce((acc, p) => acc + p.durationDays, 0);
    const totalMonths = Math.max(4, Math.ceil(totalDays / 30));
    const axisDays = totalMonths * 30;

    elGanttMonths.style.gridTemplateColumns = `repeat(${totalMonths}, 1fr)`;
    elGanttMonths.innerHTML = Array.from({ length: totalMonths }, (_, i) =>
      `<div class="gantt-month-cell">Mês ${i + 1}</div>`
    ).join("");

    elGanttRows.innerHTML = activePhases.map((phase) => {
      const leftPct = (phase.calcStartDay / axisDays) * 100;
      const widthPct = Math.max((phase.durationDays / axisDays) * 100, 2.0);
      const rCls = respClass(phase.responsible);
      const isActive = phase.id === state.activePhaseId;
      const pm = isLoggedIn() && state.activeClient ? computePhaseMetrics(phase) : null;

      return `
        <div class="gantt-row ${isActive ? "active-row" : ""} ${pm && pm.isPhaseDone ? "gantt-row-done" : ""}" data-phase-id="${phase.id}" title="Clique para ver detalhes da Etapa ${phase.displayNumber}: ${escapeHtml(phase.title)} (${phase.durationLabel} · ${phase.responsible})">
          <div class="gantt-row-label">
            <span class="gantt-num ${pm && pm.isPhaseDone ? "gantt-num-done" : ""}">${pm && pm.isPhaseDone ? "✓" : phase.displayNumber}</span>
            <span>${escapeHtml(phase.title)}</span>
          </div>
          <div class="gantt-row-duration">${pm ? `<strong>${pm.pct}%</strong> · ${escapeHtml(phase.durationLabel)}` : escapeHtml(phase.durationLabel)}</div>
          <div class="gantt-track" style="background-size: ${(100 / totalMonths).toFixed(4)}% 100%;">
            <div class="gantt-bar bar-${rCls}" style="left: ${leftPct.toFixed(2)}%; width: ${widthPct.toFixed(2)}%;">
              ${phase.durationDays >= 15 ? escapeHtml(phase.durationLabel) : ""}
            </div>
          </div>
        </div>
      `;
    }).join("");

    elGanttRows.querySelectorAll(".gantt-row").forEach((row) => {
      row.addEventListener("click", () => {
        const targetId = row.dataset.phaseId;
        if (!elPhaseSidebar || !elPhaseDetail) {
          const dest = `etapas.html?etapa=${encodeURIComponent(targetId)}`;
          if (!isLoggedIn() && window.JWAuth) {
            window.JWAuth.openLoginModal(dest, "Faça login para abrir os detalhes, vídeos e atividades desta etapa.");
            return;
          }
          window.location.href = dest;
          return;
        }
        state.activePhaseId = targetId;
        state.searchQuery = "";
        if (elGlobalSearch) elGlobalSearch.value = "";
        if (elBtnClearSearch) elBtnClearSearch.classList.add("hidden");
        renderAll();
        const sec = document.getElementById("fases-projeto");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // =========================================================
  // RENDER SIDEBAR & PHASE DETAIL
  // =========================================================
  function renderSidebar(activePhases) {
    if (!elPhaseSidebar) return;
    const hasClient = isLoggedIn() && Boolean(state.activeClient);
    elPhaseSidebar.innerHTML = activePhases.map((phase) => {
      const isActive = phase.id === state.activePhaseId && !state.searchQuery;
      const vidCount = countVideosInPhase(phase);
      const pm = hasClient ? computePhaseMetrics(phase) : null;
      const prevBlocker = hasClient ? getPreviousStageBlocker(phase, activePhases) : null;
      const isLockedByPrev = Boolean(prevBlocker && !(pm && pm.isPhaseDone));
      const cmCount = hasClient ? (state.commentsByPhase.get(phase.id)?.length || 0) : 0;
      return `
        <button class="phase-nav-btn ${isActive ? "active" : ""} ${pm && pm.isPhaseDone ? "phase-done" : ""} ${isLockedByPrev ? "phase-locked" : ""}" data-phase-id="${phase.id}" type="button" ${isLockedByPrev ? `title="${escapeHtml(prevBlocker.message)}"` : ""}>
          <span class="phase-nav-num ${pm && pm.isPhaseDone ? "num-done" : ""}">${pm && pm.isPhaseDone ? "✓" : phase.displayNumber}</span>
          <span class="phase-nav-info">
            <span class="phase-nav-title-row">
              <span class="phase-nav-title">${escapeHtml(phase.title)}</span>
              ${isLockedByPrev ? `<span class="phase-nav-lock" aria-label="Etapa bloqueada">🔒</span>` : ""}
              ${pm ? `<span class="phase-mini-pct ${pm.isPhaseDone ? "pct-done" : ""}">${pm.pct}%</span>` : ""}
            </span>
            <span class="phase-nav-meta">
              <span>${escapeHtml(phase.durationLabel)} · ${pm ? `${pm.tasksDone}/${pm.tasksTotal}` : phase.tasks.length} itens</span>
              ${vidCount > 0 ? `<span class="video-count-badge">▶ ${pm ? `${pm.videosDone}/${vidCount}` : vidCount}</span>` : ""}
              ${cmCount > 0 ? `<span class="comment-count-badge" title="${cmCount} comentário(s)">💬 ${cmCount}</span>` : ""}
            </span>
          </span>
        </button>
      `;
    }).join("");

    elPhaseSidebar.querySelectorAll(".phase-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activePhaseId = btn.dataset.phaseId;
        state.searchQuery = "";
        elGlobalSearch.value = "";
        elBtnClearSearch.classList.add("hidden");
        renderAll();
        // UX fix: smoothly return viewport to the top of the stage section when switching stages
        const fasesSec = document.getElementById("fases-projeto");
        if (fasesSec) {
          const rect = fasesSec.getBoundingClientRect();
          if (rect.top < 0 || rect.top > 180) {
            const targetTop = Math.max(0, window.scrollY + rect.top - 84);
            window.scrollTo({ top: targetTop, behavior: "smooth" });
          }
        }
      });
    });
  }

  function renderFilterChips() {
    const isAll = state.selectedResps.size === 0;
    document.querySelectorAll("#respFilterGroup .filter-chip").forEach((chip) => {
      const val = chip.dataset.resp;
      if (val === "ALL") {
        chip.classList.toggle("active", isAll);
      } else {
        chip.classList.toggle("active", state.selectedResps.has(val));
      }
    });
  }

  function taskMatchesFilters(phaseNumber, task) {
    if (state.selectedResps.size > 0 && !state.selectedResps.has(normalizeResp(task.responsible))) {
      return false;
    }
    if (state.onlyVideo && (!isVideoEnabledForTask(phaseNumber, task) || getTaskVideos(task).length === 0)) {
      return false;
    }
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const vidsText = getTaskVideos(task).map((v) => v.title).join(" ");
      const hay = `${task.routine} ${task.title} ${task.description} ${task.group} ${vidsText}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  }

  function renderTaskRow(task, phasePrefix = "", allowVideos = true, keepActionsCol = false, phaseObj = null) {
    const videos = allowVideos ? getTaskVideos(task) : [];
    const count = videos.length;
    const rCls = respClass(task.responsible);
    const rLabel = normalizeResp(task.responsible);
    const canTrack = isLoggedIn() && Boolean(state.activeClient);
    const isTaskDone = canTrack && state.completedTasks.has(task.id);
    const resolvedPhase = phaseObj || (canTrack ? (findTaskById(task.id)?.phase || null) : null);
    const prevBlocker = canTrack && resolvedPhase ? getPreviousStageBlocker(resolvedPhase) : null;

    let watchedInTask = 0;
    if (canTrack && count > 0) {
      videos.forEach((v, idx) => {
        if (state.watchedVideos.has(videoKeyFor(task, v, idx))) watchedInTask++;
      });
    }

    const MIGRATION_TASK_ACTIONS = {
      "e4-t96": {
        label: "Manual Carga de Dados ↗",
        url: "https://tdn.totvs.com/download/attachments/1047364347/MA072%20-%20Manual%20Carga%20de%20Dados%20v3.3.pdf?version=1&modificationDate=1779042535940&api=v2",
        title: "Baixar layout de migração (Manual Carga de Dados v3.3 — MA072)",
        isDownload: true
      },
      "e5-t95": {
        label: "Manual Carga de Dados ↗",
        url: "https://tdn.totvs.com/download/attachments/1047364347/MA072%20-%20Manual%20Carga%20de%20Dados%20v3.3.pdf?version=1&modificationDate=1779042535940&api=v2",
        title: "Baixar layout de migração (Manual Carga de Dados v3.3 — MA072)",
        isDownload: true
      },
      "e4-t97": {
        label: "Validar TXT (TDN) ↗",
        url: "https://tdn.totvs.com/display/SVGIW/Carga+de+Dados",
        title: "Abrir página oficial Carga de Dados no TDN TOTVS",
        isDownload: false
      },
      "e5-t96": {
        label: "Validar TXT (TDN) ↗",
        url: "https://tdn.totvs.com/display/SVGIW/Carga+de+Dados",
        title: "Abrir página oficial Carga de Dados no TDN TOTVS",
        isDownload: false
      }
    };
    const customAction = MIGRATION_TASK_ACTIONS[task.id] || null;

    const customActionBtn = customAction
      ? `<a href="${customAction.url}" target="_blank" rel="noopener noreferrer" class="btn-migration-link ${customAction.isDownload ? "is-download" : ""}" title="${escapeHtml(customAction.title)}">
           ${customAction.isDownload
             ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
             : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`}
           <span>${escapeHtml(customAction.label)}</span>
         </a>`
      : "";

    const watchBtn = !customAction && allowVideos && count > 0
      ? `<button class="btn-watch-yt" data-action="watch" data-task-id="${task.id}" type="button">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
           ${count === 1 ? "Tutorial" : `${count} Tutoriais`}
         </button>`
      : (!customAction && allowVideos && !state.consultantMode ? `<span class="badge-no-video">Tutorial em breve</span>` : "");

    let watchedCtrl = "";
    if (!customAction && canTrack && allowVideos && count > 0) {
      if (count === 1) {
        const seen = watchedInTask === 1;
        const vidLocked = Boolean(prevBlocker && !seen);
        watchedCtrl = `
          <button type="button" class="btn-watched-chip ${seen ? "is-watched" : ""} ${vidLocked ? "is-locked" : ""}" data-action="toggle-video" data-task-id="${task.id}" data-video-idx="0" ${vidLocked ? `disabled title="${escapeHtml(prevBlocker.message)}"` : `title="${seen ? "Desmarcar vídeo assistido" : "Marcar que já assistiu a este vídeo"}"`}>
            ${seen ? "✓ Vídeo visto" : "Marcar visto"}
          </button>
        `;
      } else {
        const allSeen = watchedInTask === count;
        watchedCtrl = `
          <button type="button" class="btn-watched-chip ${allSeen ? "is-watched" : watchedInTask > 0 ? "is-partial" : ""}" data-action="watch" data-task-id="${task.id}" title="Abra os vídeos para marcar individualmente quais já assistiu">
            ${allSeen ? `✓ ${count}/${count} vistos` : `${watchedInTask}/${count} vistos`}
          </button>
        `;
      }
    }

    const editBtn = allowVideos && state.consultantMode
      ? `<button class="btn-edit-yt" data-action="edit" data-task-id="${task.id}" type="button">
           ${count > 0 ? `Gerenciar (${count})` : "+ Vincular YT"}
         </button>`
      : "";

    const goLiveTaskLocked = canTrack && String(task.id || "").startsWith("e12-") && isGoLiveBlocked();
    const visitaNum = goLiveTaskLocked ? getStageDisplayNumber("visita-inspecao", 11) : 11;
    const prevTaskLocked = Boolean(prevBlocker && !isTaskDone);
    const taskLocked = goLiveTaskLocked || prevTaskLocked;
    const lockTooltip = goLiveTaskLocked
      ? `Bloqueado: conclua 100% do Termo de Liberação de Virada na Etapa ${visitaNum} (Visita de Inspeção) antes de marcar atividades de Go-Live.`
      : (prevTaskLocked ? prevBlocker.message : (isTaskDone ? "Atividade concluída (clique para desmarcar)" : "Marcar esta atividade como concluída"));

    const checkCtrl = canTrack
      ? `<label class="task-check-wrap ${taskLocked ? "is-locked" : ""}" title="${escapeHtml(lockTooltip)}">
           <input type="checkbox" class="task-check-input" data-action="toggle-task" data-task-id="${task.id}" ${isTaskDone ? "checked" : ""} ${taskLocked ? "disabled" : ""} />
           <span class="task-check-box"></span>
         </label>`
      : "";

    const showActionsCol = keepActionsCol || allowVideos || Boolean(customAction);

    return `
      <div class="task-row ${showActionsCol ? "" : "no-video-col"} ${isTaskDone ? "task-row-done" : ""}">
        <div class="task-left-cell">
          ${checkCtrl}
          <div class="task-routine ${task.routine ? "" : "empty"}" title="${task.routine ? "Rotina WinThor " + escapeHtml(task.routine) : "Atividade"}">
            ${task.routine ? `Rot. ${escapeHtml(task.routine)}` : "Atividade"}
          </div>
        </div>
        <div class="task-main">
          <div class="task-main-title">${phasePrefix ? `<span style="color:#009EC2;margin-right:6px;">[${escapeHtml(phasePrefix)}]</span>` : ""}${escapeHtml(task.title)}</div>
          ${task.description ? `<div class="task-main-desc">${escapeHtml(task.description)}</div>` : ""}
        </div>
        <div>
          <span class="task-resp-badge resp-${rCls}">${escapeHtml(rLabel)}</span>
        </div>
        ${showActionsCol ? `<div class="task-actions">${customActionBtn}${watchBtn}${watchedCtrl}${editBtn}</div>` : ""}
      </div>
    `;
  }

  function renderDetail(activePhases) {
    if (state.searchQuery.trim().length > 0) {
      const matches = [];
      for (const phase of activePhases) {
        for (const task of phase.tasks) {
          if (taskMatchesFilters(phase.number, task)) {
            matches.push({ phase, task });
          }
        }
      }

      elPhaseDetail.innerHTML = `
        <div class="detail-hero">
          <div class="detail-top-badges">
            <span class="badge-step">Busca Global</span>
            <span class="badge-duration">${matches.length} resultado(s) encontrado(s)</span>
          </div>
          <h3 class="detail-title">Resultados para "${escapeHtml(state.searchQuery)}"</h3>
          <p class="detail-objective">Exibindo todas as rotinas e atividades correspondentes nas ${activePhases.length} etapas ativas do cronograma WinThor.</p>
        </div>
        <div class="tasks-container">
          ${matches.length === 0
            ? `<div class="empty-state">Nenhuma rotina ou atividade encontrada com os filtros atuais.</div>`
            : `<div class="group-block">
                 <div class="group-header">
                   <span>Resultados encontrados</span>
                   <span class="group-count">${matches.length} itens</span>
                 </div>
                 ${matches.map(({ phase, task }) => renderTaskRow(task, `Etapa ${phase.displayNumber}`, isVideoEnabledForTask(phase.number, task), true, phase)).join("")}
               </div>`
          }
        </div>
      `;
      bindTaskActionButtons();
      return;
    }

    const phase = activePhases.find((p) => p.id === state.activePhaseId) || activePhases[0];
    state.activePhaseId = phase.id;
    const filteredTasks = phase.tasks.filter((t) => taskMatchesFilters(phase.number, t));

    const groups = [];
    const groupMap = new Map();
    for (const t of filteredTasks) {
      const gName = t.group || "ATIVIDADES DA ETAPA";
      if (!groupMap.has(gName)) {
        const entry = { name: gName, items: [] };
        groupMap.set(gName, entry);
        groups.push(entry);
      }
      groupMap.get(gName).items.push(t);
    }

    const rCls = respClass(phase.responsible);
    const canTrack = isLoggedIn() && Boolean(state.activeClient);
    const isGp = isGpUser();
    const pm = canTrack ? computePhaseMetrics(phase) : null;

    let stageSignoffHtml = "";
    const prevBlocker = canTrack ? getPreviousStageBlocker(phase, activePhases) : null;
    if (canTrack && pm) {
      const remainingPhaseTasks = phase.tasks.filter((t) => !state.completedTasks.has(t.id));
      const blockGoLiveSignoff = phase.id === "go-live" && isGoLiveBlocked();
      const blockByPrevStage = Boolean(prevBlocker);
      const isActionLocked = blockGoLiveSignoff || blockByPrevStage;
      const visitaDisplayNum = getStageDisplayNumber("visita-inspecao", 11);
      const lockReasonMsg = blockByPrevStage
        ? prevBlocker.message
        : `Conclua 100% do Termo de Liberação de Virada na Etapa ${visitaDisplayNum} (Visita de Inspeção) primeiro.`;
      const markAllTasksBtnHtml = isGp && phase.tasks.length > 0
        ? (remainingPhaseTasks.length === 0
            ? `<button type="button" id="btnCompleteAllTasks" class="btn-mark-all-tasks" disabled title="Todas as atividades desta etapa já estão concluídas.">✓ Todas Concluídas</button>`
            : `<button type="button" id="btnCompleteAllTasks" class="btn-mark-all-tasks" ${isActionLocked ? `disabled title="${escapeHtml(lockReasonMsg)}"` : `title="Marcar todas as ${remainingPhaseTasks.length} atividades pendentes desta etapa como concluídas (exclusivo GP)."`}>✓ Marcar Todas (${remainingPhaseTasks.length})</button>`)
        : "";

      const pendingPhaseVideos = getPendingPhaseVideos(phase);
      const markAllVideosBtnHtml = isGp && BULK_VIDEO_PHASES.has(phase.id) && pm.videosTotal > 0
        ? (pendingPhaseVideos.length === 0
            ? `<button type="button" id="btnCompleteAllVideos" class="btn-mark-all-videos" disabled title="Todos os vídeos desta etapa já foram marcados como assistidos.">▶ Vídeos Vistos</button>`
            : `<button type="button" id="btnCompleteAllVideos" class="btn-mark-all-videos" ${isActionLocked ? `disabled title="${escapeHtml(lockReasonMsg)}"` : `title="Marcar todos os ${pendingPhaseVideos.length} vídeos pendentes desta etapa como assistidos (exclusivo GP)."`}>▶ Marcar Vídeos (${pendingPhaseVideos.length})</button>`)
        : "";

      if (pm.isPhaseDone) {
        const doneDate = pm.phaseDoneMeta && pm.phaseDoneMeta.updatedAt
          ? new Date(pm.phaseDoneMeta.updatedAt).toLocaleDateString("pt-BR")
          : "";
        stageSignoffHtml = `
          <div class="phase-signoff-bar is-done">
            <div class="signoff-info">
              <span class="signoff-check-icon">✓</span>
              <div>
                <strong>Etapa Homologada como Concluída pelo GP</strong>
                <small>Confirmada por ${escapeHtml(pm.phaseDoneMeta?.byName || "Gerente de Projetos")}${doneDate ? ` em ${doneDate}` : ""}</small>
              </div>
            </div>
            ${isGp ? `<div class="signoff-actions">${pendingPhaseVideos.length > 0 ? markAllVideosBtnHtml : ""}${remainingPhaseTasks.length > 0 ? markAllTasksBtnHtml : ""}<button type="button" id="btnReopenPhase" class="btn-reopen-phase">Reabrir Etapa</button></div>` : ""}
          </div>
        `;
      } else {
        const gpHint = blockByPrevStage
          ? `Etapa bloqueada: conclua 100% da Etapa ${prevBlocker.prevPhase.displayNumber} (${prevBlocker.prevPhase.title}) ou homologue-a como concluída.`
          : (blockGoLiveSignoff
              ? `Homologação bloqueada até o Termo de Liberação de Virada (Etapa ${visitaDisplayNum} — Visita de Inspeção) estar 100% preenchido.`
              : "Como GP do projeto, você pode marcar todas as atividades/vídeos ou homologar oficialmente a conclusão desta etapa.");
        const clientHint = blockByPrevStage
          ? `Aguardando conclusão de 100% (ou homologação do GP) da Etapa ${prevBlocker.prevPhase.displayNumber} — ${prevBlocker.prevPhase.title}.`
          : "Marque os vídeos assistidos e atividades acima. A conclusão oficial da etapa é homologada pelo GP.";
        stageSignoffHtml = `
          <div class="phase-signoff-bar">
            <div class="signoff-info">
              <span class="signoff-progress-pill">${pm.pct}% da etapa</span>
              <div>
                <strong>${pm.tasksDone}/${pm.tasksTotal} atividades marcadas${pm.videosTotal > 0 ? ` · ${pm.videosDone}/${pm.videosTotal} vídeos vistos` : ""}</strong>
                <small>${escapeHtml(isGp ? gpHint : clientHint)}</small>
              </div>
            </div>
            ${isGp
              ? `<div class="signoff-actions">${markAllVideosBtnHtml}${markAllTasksBtnHtml}<button type="button" id="btnCompletePhase" class="btn-complete-phase" ${isActionLocked ? `disabled title="${escapeHtml(lockReasonMsg)}"` : ""}>✓ Concluir Etapa (GP)</button></div>`
              : `<span class="badge-gp-only">🔒 Homologação exclusiva do GP</span>`
            }
          </div>
        `;
      }
    }

    let prevStageLockBannerHtml = "";
    const showSeparatePrevBanner = canTrack && prevBlocker && !(phase.id === "go-live" && isGoLiveBlocked());
    if (showSeparatePrevBanner) {
      const pPrev = prevBlocker.prevPhase;
      const pmPrev = prevBlocker.pm;
      prevStageLockBannerHtml = `
        <div class="stage-lock-banner">
          <div class="stage-lock-content">
            <strong class="stage-lock-title">🔒 Etapa bloqueada até a conclusão da Etapa ${pPrev.displayNumber} — ${escapeHtml(pPrev.title)}</strong>
            <p>Para marcar atividades, vídeos ou homologar esta etapa, conclua 100% da etapa anterior ou solicite que o GP a marque como concluída.</p>
            <div class="stage-lock-meta">
              <span>Status da Etapa ${pPrev.displayNumber}: <strong>${pmPrev.tasksDone}/${pmPrev.tasksTotal} atividades</strong>${pmPrev.videosTotal > 0 ? ` · <strong>${pmPrev.videosDone}/${pmPrev.videosTotal} vídeos</strong>` : ""}</span>
            </div>
          </div>
          <button type="button" id="btnGoToPrevStage" class="btn-primary-sm" data-prev-phase-id="${pPrev.id}">Ir para Etapa ${pPrev.displayNumber} — ${escapeHtml(pPrev.title)} →</button>
        </div>
      `;
    }

    let goLiveGateHtml = "";
    if (canTrack && phase.id === "go-live" && isGoLiveBlocked()) {
      const ts = getTermoStats();
      const tw = state.includeWms ? getTermoWmsStats() : null;
      const visitaDisplayNum = getStageDisplayNumber("visita-inspecao", 11);
      const visitaWmsDisplayNum = state.includeWms ? getStageDisplayNumber("visita-inspecao-wms", visitaDisplayNum + 1) : null;
      const missingContadorFields = [];
      if (!ts.contadorNomeOk) missingContadorFields.push("Nome do Contador");
      if (!ts.contadorCrcOk) missingContadorFields.push("Número CRC ou CPF");
      const contadorDetail = ts.contadorOk
        ? "Preenchido"
        : `Pendente (falta preencher: ${missingContadorFields.join(" e ")})`;
      const procMissing = Math.max(0, (ts.procTotal || 10) - (ts.procMarked || 0));
      const fiscMissing = Math.max(0, (ts.fiscTotal || 11) - (ts.fiscMarked || 0));

      let wmsPendingHtml = "";
      if (tw) {
        const missingGestor = [];
        if (!tw.gestorNomeOk) missingGestor.push("Nome do Gestor de Logística");
        if (!tw.gestorCpfOk) missingGestor.push("CPF");
        const gestorDetail = tw.gestorOk ? "Preenchido" : `Pendente (falta preencher: ${missingGestor.join(" e ")})`;
        const pMiss = Math.max(0, (tw.paramTotal || 5) - (tw.paramMarked || 0));
        const tMiss = Math.max(0, (tw.treinoTotal || 23) - (tw.treinoMarked || 0));
        wmsPendingHtml = `
              <li class="${pMiss === 0 ? "is-ok" : "is-pending"}">
                <strong>Termo WMS — Parametrização:</strong> ${tw.paramMarked || 0}/${tw.paramTotal || 5} — ${pMiss === 0 ? "OK" : `Pendente (${pMiss} ${pMiss === 1 ? "item restante" : "itens restantes"})`}
              </li>
              <li class="${tMiss === 0 ? "is-ok" : "is-pending"}">
                <strong>Termo WMS — Treinamento:</strong> ${tw.treinoMarked || 0}/${tw.treinoTotal || 23} — ${tMiss === 0 ? "OK" : `Pendente (${tMiss} ${tMiss === 1 ? "item restante" : "itens restantes"})`}
              </li>
              <li class="${tw.gestorOk ? "is-ok" : "is-pending"}">
                <strong>Gestor de Logística (WMS):</strong> ${escapeHtml(gestorDetail)}
              </li>
        `;
      }

      const targetVisitaId = !ts.isComplete ? "visita-inspecao" : "visita-inspecao-wms";
      const targetVisitaLabel = !ts.isComplete
        ? `Ir para Etapa ${visitaDisplayNum} — Visita de Inspeção →`
        : `Ir para Etapa ${visitaWmsDisplayNum} — Visita de Inspeção do WMS →`;

      goLiveGateHtml = `
        <div class="golive-lock-banner">
          <div class="golive-lock-content">
            <strong class="golive-lock-title">🔒 Etapa Go-Live bloqueada até a conclusão do(s) Termo(s) de Liberação de Virada</strong>
            <p>Nenhuma atividade desta etapa pode ser marcada enquanto o <strong>Termo de Liberação de Virada</strong>${state.includeWms ? ` e o <strong>Termo de Liberação da Virada — WMS</strong>` : ""} não estiver(em) 100% preenchido(s).</p>
            <ul class="golive-lock-pending-list">
              <li class="${procMissing === 0 ? "is-ok" : "is-pending"}">
                <strong>Validações de Processos:</strong> ${ts.procMarked || 0}/${ts.procTotal || 10} — ${procMissing === 0 ? "OK" : `Pendente (${procMissing} ${procMissing === 1 ? "item restante" : "itens restantes"})`}
              </li>
              <li class="${fiscMissing === 0 ? "is-ok" : "is-pending"}">
                <strong>Responsabilidade Fiscal/Tributária:</strong> ${ts.fiscMarked || 0}/${ts.fiscTotal || 11} — ${fiscMissing === 0 ? "OK" : `Pendente (${fiscMissing} ${fiscMissing === 1 ? "item restante" : "itens restantes"})`}
              </li>
              <li class="${ts.contadorOk ? "is-ok" : "is-pending"}">
                <strong>Dados do Contador:</strong> ${escapeHtml(contadorDetail)}
              </li>
              ${wmsPendingHtml}
            </ul>
          </div>
          <button type="button" id="btnGoToVisitaInspecao" data-target-visita="${targetVisitaId}" class="btn-primary-sm">${targetVisitaLabel}</button>
        </div>
      `;
    }

    let termoQuadrantsHtml = "";
    const isConsultant = window.JWAuth && window.JWAuth.isConsultant && window.JWAuth.isConsultant();
    if (canTrack && phase.id === "kickoff" && (isGp || isConsultant) && window.JWTermoAbertura) {
      termoQuadrantsHtml = window.JWTermoAbertura.renderQuadrantHtml({
        client: state.activeClient
      });
    } else if (canTrack && phase.id === "visita-inspecao" && window.JWTermoVirada) {
      termoQuadrantsHtml = window.JWTermoVirada.renderQuadrantsHtml({
        client: state.activeClient,
        termoMap: state.termoRespostas,
        isGp,
        visitaNumber: phase.displayNumber,
        goLiveNumber: getStageDisplayNumber("go-live", phase.displayNumber + 1)
      });
    } else if (canTrack && phase.id === "visita-inspecao-wms" && window.JWTermoViradaWms) {
      termoQuadrantsHtml = window.JWTermoViradaWms.renderQuadrantsHtml({
        client: state.activeClient,
        termoMap: state.termoRespostas,
        isGp,
        visitaWmsNumber: phase.displayNumber,
        goLiveNumber: getStageDisplayNumber("go-live", phase.displayNumber + 1)
      });
    }

    const commentsHtml = canTrack ? renderCommentsSectionHtml(phase) : "";
    const evidenciasHtml = canTrack && window.JWEvidencias ? window.JWEvidencias.renderSectionHtml(phase) : "";

    let gpNoticeHtml = "";
    if (canTrack && state.activeClient) {
      const noticeText = String(state.activeClient.gp_notice || "").trim();
      if (noticeText) {
        const dt = state.activeClient.gp_notice_updated_at
          ? new Date(state.activeClient.gp_notice_updated_at).toLocaleDateString("pt-BR")
          : "";
        gpNoticeHtml = `
          <div class="gp-notice-banner">
            <div>
              <strong>📌 Aviso do Gerente de Projetos${dt ? ` · ${dt}` : ""}</strong>
              <p>${escapeHtml(noticeText)}</p>
            </div>
            ${isGp ? `<button type="button" id="btnEditGpNotice" class="btn-secondary-light" style="flex-shrink:0;">Editar Aviso</button>` : ""}
          </div>
        `;
      } else if (isGp) {
        gpNoticeHtml = `
          <div style="display:flex;justify-content:flex-end;margin-bottom:10px;">
            <button type="button" id="btnEditGpNotice" class="btn-secondary-light" style="font-size:12px;">+ Publicar Aviso do GP</button>
          </div>
        `;
      }
    }

    elPhaseDetail.innerHTML = `
      ${gpNoticeHtml}
      <div class="detail-hero">
        <div class="detail-top-badges">
          <span class="badge-step">Etapa ${phase.displayNumber} de ${activePhases.length}</span>
          <span class="badge-duration">⏱ Tempo Médio: ${escapeHtml(phase.durationLabel)}</span>
          <span class="legend-pill pill-${rCls}">Responsável: ${escapeHtml(normalizeResp(phase.responsible))}</span>
        </div>
        <h3 class="detail-title">${escapeHtml(phase.title)}</h3>
        <p class="detail-objective">${escapeHtml(phase.objective || phase.summary)}</p>
        ${stageSignoffHtml}
      </div>
      ${prevStageLockBannerHtml}
      ${goLiveGateHtml}
      <div class="tasks-container">
        ${groups.length === 0
          ? `<div class="empty-state">Nenhuma atividade corresponde aos filtros selecionados nesta etapa.</div>`
          : groups.map((g) => `
              <div class="group-block">
                <div class="group-header">
                  <span>${escapeHtml(g.name)}</span>
                  <span class="group-count">${g.items.length} ${g.items.length === 1 ? "item" : "itens"}</span>
                </div>
                ${g.items.map((t) => renderTaskRow(t, "", isVideoEnabledForTask(phase.number, t), VIDEO_ENABLED_PHASES.has(phase.number), phase)).join("")}
              </div>
            `).join("")
        }
      </div>
      ${termoQuadrantsHtml}
      ${evidenciasHtml}
      ${commentsHtml}
    `;

    bindTaskActionButtons(phase);
    if (canTrack && window.JWEvidencias) {
      window.JWEvidencias.loadAndBind(elPhaseDetail, {
        client: state.activeClient,
        phase,
        isGp,
        onToast: showToast
      });
    }
    const btnEditNotice = document.getElementById("btnEditGpNotice");
    if (btnEditNotice && isGp && state.activeClient) {
      btnEditNotice.addEventListener("click", async () => {
        const current = String(state.activeClient.gp_notice || "");
        const next = window.prompt(
          `Digite o aviso fixo para "${state.activeClient.company_name}" (deixe em branco para remover):`,
          current
        );
        if (next === null) return;
        try {
          const res = await window.JWAuth.rpc("jw_gp_save_notice", {
            p_token: window.JWAuth.getToken(),
            p_client_id: state.activeClient.id,
            p_notice: next.trim()
          });
          state.activeClient.gp_notice = res.gp_notice || "";
          state.activeClient.gp_notice_updated_at = res.gp_notice_updated_at || null;
          renderAll();
          showToast(state.activeClient.gp_notice ? "Aviso do GP publicado!" : "Aviso do GP removido.");
        } catch (err) {
          showToast(err.message || "Erro ao salvar aviso.");
        }
      });
    }
    const btnGoPrev = document.getElementById("btnGoToPrevStage");
    if (btnGoPrev) {
      btnGoPrev.addEventListener("click", () => {
        const pid = btnGoPrev.dataset.prevPhaseId;
        if (!pid) return;
        state.activePhaseId = pid;
        renderAll();
        const fasesSec = document.getElementById("fases-projeto");
        if (fasesSec) {
          const targetTop = Math.max(0, window.scrollY + fasesSec.getBoundingClientRect().top - 84);
          window.scrollTo({ top: targetTop, behavior: "smooth" });
        }
      });
    }
    const btnGoVisita = document.getElementById("btnGoToVisitaInspecao");
    if (btnGoVisita) {
      btnGoVisita.addEventListener("click", () => {
        const targetId = btnGoVisita.dataset.targetVisita || "visita-inspecao";
        state.activePhaseId = targetId;
        renderAll();
        const termoEl = document.getElementById(targetId === "visita-inspecao-wms" ? "termoLiberacaoWmsQuadrant" : "termoLiberacaoQuadrant");
        if (termoEl) termoEl.scrollIntoView({ behavior: "smooth" });
      });
    }
    if (canTrack && phase.id === "kickoff" && (isGp || isConsultant) && window.JWTermoAbertura) {
      window.JWTermoAbertura.bindQuadrantEvents(elPhaseDetail, {
        onToast: showToast
      });
    } else if (canTrack && phase.id === "visita-inspecao" && window.JWTermoVirada) {
      window.JWTermoVirada.bindQuadrantEvents(elPhaseDetail, {
        client: state.activeClient,
        termoMap: state.termoRespostas,
        termoLogs: state.termoLogs,
        isGp,
        onReload: loadClientJourney,
        onToast: showToast,
        onDraftChange: () => {
          const prevScroll = window.scrollY;
          renderAll();
          window.scrollTo({ top: prevScroll });
        }
      });
    } else if (canTrack && phase.id === "visita-inspecao-wms" && window.JWTermoViradaWms) {
      window.JWTermoViradaWms.bindQuadrantEvents(elPhaseDetail, {
        client: state.activeClient,
        termoMap: state.termoRespostas,
        termoLogs: state.termoLogs,
        isGp,
        onReload: loadClientJourney,
        onToast: showToast,
        onDraftChange: () => {
          const prevScroll = window.scrollY;
          renderAll();
          window.scrollTo({ top: prevScroll });
        }
      });
    }
  }

  function renderCommentsSectionHtml(phase) {
    const list = state.commentsByPhase.get(phase.id) || [];
    const currentAcc = window.JWAuth ? window.JWAuth.getAccount() : null;
    const isGp = isGpUser();

    return `
      <div class="phase-comments-card" id="phaseCommentsSection">
        <div class="comments-header">
          <div>
            <h4 class="comments-title">💬 Comentários e Alinhamentos — ${escapeHtml(phase.title)}</h4>
            <p class="comments-subtitle">Registre observações, dúvidas, pendências ou validações desta etapa (${list.length} ${list.length === 1 ? "registro" : "registros"}).</p>
          </div>
        </div>

        <div class="comments-list">
          ${list.length === 0
            ? `<div class="comments-empty">Nenhum comentário registrado nesta etapa ainda. Seja o primeiro a comentar abaixo.</div>`
            : list.map((cm) => {
                const isAuthorGp = cm.author_role === "gp";
                const canDelete = isGp || (currentAcc && cm.author_id === currentAcc.id);
                const dt = cm.created_at
                  ? new Date(cm.created_at).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })
                  : "";
                return `
                  <div class="comment-item ${isAuthorGp ? "comment-gp" : "comment-client"}">
                    <div class="comment-meta">
                      <div class="comment-author-wrap">
                        <span class="comment-role-badge ${isAuthorGp ? "role-gp" : "role-client"}">${isAuthorGp ? "GP · TOTVS" : "CLIENTE"}</span>
                        <strong class="comment-author">${escapeHtml(cm.author_name)}</strong>
                        <span class="comment-date">${escapeHtml(dt)}</span>
                      </div>
                      ${canDelete ? `<button type="button" class="btn-delete-comment" data-comment-id="${cm.id}" title="Excluir comentário">Excluir</button>` : ""}
                    </div>
                    <div class="comment-body">${escapeHtml(cm.content).replace(/\n/g, "<br />")}</div>
                  </div>
                `;
              }).join("")
          }
        </div>

        <form id="phaseCommentForm" class="comment-form">
          <textarea id="phaseCommentInput" class="comment-textarea" rows="3" placeholder="Escreva um comentário, observação ou dúvida sobre a etapa ${escapeHtml(phase.title)}..." required></textarea>
          <div class="comment-form-footer">
            <span class="comment-form-hint">Visível para ${escapeHtml(state.activeClient?.company_name || "o cliente")} e para o Gerente de Projetos TOTVS.</span>
            <button type="submit" id="btnSubmitPhaseComment" class="btn-primary-sm">Publicar Comentário</button>
          </div>
        </form>
      </div>
    `;
  }

  function bindTaskActionButtons(currentPhase = null) {
    elPhaseDetail.querySelectorAll('[data-action="watch"]').forEach((btn) => {
      btn.addEventListener("click", () => openVideoModal(btn.dataset.taskId, 0));
    });
    elPhaseDetail.querySelectorAll('[data-action="edit"]').forEach((btn) => {
      btn.addEventListener("click", () => openEditModal(btn.dataset.taskId));
    });
    elPhaseDetail.querySelectorAll('[data-action="toggle-task"]').forEach((chk) => {
      chk.addEventListener("change", (e) => {
        toggleTaskCompleted(chk.dataset.taskId, e.target.checked);
      });
    });
    elPhaseDetail.querySelectorAll('[data-action="toggle-video"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const taskId = btn.dataset.taskId;
        const idx = Number(btn.dataset.videoIdx || 0);
        const found = findTaskById(taskId);
        if (!found) return;
        const videos = getTaskVideos(found.task);
        if (!videos[idx]) return;
        const key = videoKeyFor(found.task, videos[idx], idx);
        const nextVal = !state.watchedVideos.has(key);
        toggleVideoWatched(taskId, idx, nextVal);
      });
    });

    const btnCompleteAllVideos = document.getElementById("btnCompleteAllVideos");
    if (btnCompleteAllVideos && currentPhase) {
      btnCompleteAllVideos.addEventListener("click", () => completeAllPhaseVideos(currentPhase));
    }
    const btnCompleteAllTasks = document.getElementById("btnCompleteAllTasks");
    if (btnCompleteAllTasks && currentPhase) {
      btnCompleteAllTasks.addEventListener("click", () => completeAllPhaseTasks(currentPhase));
    }
    const btnCompletePhase = document.getElementById("btnCompletePhase");
    if (btnCompletePhase && currentPhase) {
      btnCompletePhase.addEventListener("click", () => openPhaseConfirmModal(currentPhase, true));
    }
    const btnReopenPhase = document.getElementById("btnReopenPhase");
    if (btnReopenPhase && currentPhase) {
      btnReopenPhase.addEventListener("click", () => openPhaseConfirmModal(currentPhase, false));
    }

    const commentForm = document.getElementById("phaseCommentForm");
    if (commentForm && currentPhase) {
      commentForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const input = document.getElementById("phaseCommentInput");
        const btn = document.getElementById("btnSubmitPhaseComment");
        const text = (input.value || "").trim();
        if (!text || !state.activeClient) return;
        btn.disabled = true;
        btn.textContent = "Enviando...";
        try {
          const saved = await window.JWAuth.rpc("jw_add_comment", {
            p_token: window.JWAuth.getToken(),
            p_client_id: state.activeClient.id,
            p_phase_id: currentPhase.id,
            p_content: text
          });
          const arr = state.commentsByPhase.get(currentPhase.id) || [];
          arr.push(saved);
          state.commentsByPhase.set(currentPhase.id, arr);
          renderAll();
          showToast("Comentário registrado na etapa!");
        } catch (err) {
          showToast(err.message || "Erro ao publicar comentário.");
          btn.disabled = false;
          btn.textContent = "Publicar Comentário";
        }
      });
    }

    elPhaseDetail.querySelectorAll(".btn-delete-comment").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!window.confirm("Deseja excluir este comentário?")) return;
        const cid = btn.dataset.commentId;
        try {
          await window.JWAuth.rpc("jw_delete_comment", {
            p_token: window.JWAuth.getToken(),
            p_comment_id: cid
          });
          for (const [pid, arr] of state.commentsByPhase.entries()) {
            state.commentsByPhase.set(pid, arr.filter((x) => x.id !== cid));
          }
          renderAll();
          showToast("Comentário excluído.");
        } catch (err) {
          showToast(err.message || "Não foi possível excluir o comentário.");
        }
      });
    });
  }

  // =========================================================
  // QUICK EDIT CLIENT MODAL (GP ONLY — ETAPAS & ATIVIDADES)
  // =========================================================
  function openQuickEditClientModal(client) {
    if (!isGpUser() || !client) return;

    let modal = document.getElementById("quickEditClientModal");
    if (modal) modal.remove();

    modal = document.createElement("div");
    modal.id = "quickEditClientModal";
    modal.className = "modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "quickEditClientTitle");
    modal.innerHTML = `
      <div class="modal-card modal-edit" style="max-width: 720px; max-height: 92vh; overflow-y: auto;">
        <div class="modal-header">
          <div>
            <span class="modal-routine-badge">Cadastro de Empresa / Projeto · GP</span>
            <h3 id="quickEditClientTitle" class="modal-title">Editar Cliente</h3>
          </div>
          <button type="button" class="modal-close" id="btnCloseQuickEditClient" aria-label="Fechar">&times;</button>
        </div>
        <form id="quickEditClientForm" class="edit-form">
          <div class="gp-form-grid">
            <div>
              <label class="form-label" for="qeCompanyName">Nome da Empresa / Cliente *</label>
              <input id="qeCompanyName" type="text" class="form-input form-input-sm" value="${escapeHtml(client.company_name || "")}" placeholder="Ex: Distribuidora Alvorada Ltda" required />
            </div>
            <div>
              <label class="form-label" for="qeEmail">E-mail Principal do Cliente</label>
              <input id="qeEmail" type="email" class="form-input form-input-sm" value="${escapeHtml(client.email || "")}" placeholder="Ex: ti@alvorada.com.br" />
            </div>
            <div>
              <label class="form-label" for="qeProjectCode">Código do Projeto</label>
              <input id="qeProjectCode" type="text" class="form-input form-input-sm" value="${escapeHtml(client.project_code || "")}" placeholder="Ex: 0000003537" />
            </div>
            <div>
              <label class="form-label" for="qeCodigoCliente">Código do Cliente</label>
              <input id="qeCodigoCliente" type="text" class="form-input form-input-sm" value="${escapeHtml(client.codigo_cliente || "")}" placeholder="Ex: 10458 ou T-CODE" />
            </div>
            <div>
              <label class="form-label" for="qeCnpj">CNPJ</label>
              <input id="qeCnpj" type="text" class="form-input form-input-sm" value="${escapeHtml(client.cnpj || "")}" placeholder="Ex: 00.000.000/0001-00" />
            </div>
            <div>
              <label class="form-label" for="qeRazaoSocial">Razão Social</label>
              <input id="qeRazaoSocial" type="text" class="form-input form-input-sm" value="${escapeHtml(client.razao_social || "")}" placeholder="Razão social completa (Termo de Virada)" />
            </div>
            <div>
              <label class="form-label" for="qeNomeFantasia">Nome Fantasia</label>
              <input id="qeNomeFantasia" type="text" class="form-input form-input-sm" value="${escapeHtml(client.nome_fantasia || "")}" placeholder="Nome fantasia da empresa" />
            </div>
            <div>
              <label class="form-label" for="qeProprietario">Proprietário(a)</label>
              <input id="qeProprietario" type="text" class="form-input form-input-sm" value="${escapeHtml(client.proprietario || "")}" placeholder="Nome do proprietário (assinatura do Termo)" />
            </div>
            <div>
              <label class="form-label" for="qeGpCliente">Gerente de Projeto do Cliente</label>
              <input id="qeGpCliente" type="text" class="form-input form-input-sm" value="${escapeHtml(client.gerente_projeto_cliente || "")}" placeholder="Se vazio, replica o nome do proprietário" />
            </div>
            <div>
              <label class="form-label" for="qeConsultor">Consultor de Implantação</label>
              <input id="qeConsultor" type="text" class="form-input form-input-sm" value="${escapeHtml(client.consultor_implantacao || "")}" placeholder="Nome do consultor (assinatura do Termo)" />
            </div>
            <div>
              <label class="form-label" for="qeContactName">Ponto Focal / Responsável</label>
              <input id="qeContactName" type="text" class="form-input form-input-sm" value="${escapeHtml(client.contact_name || "")}" placeholder="Ex: Carlos Mendes" />
            </div>
            <div>
              <label class="form-label" for="qeStartDate">Data de Início do Projeto</label>
              <input id="qeStartDate" type="date" class="form-input form-input-sm" value="${escapeHtml(client.start_date || "")}" />
            </div>
            <div style="display:flex;align-items:flex-end;padding-bottom:6px;">
              <label class="gp-check-label">
                <input id="qeActive" type="checkbox" ${client.active !== false ? "checked" : ""} />
                <span>Projeto / Cliente <strong>Ativo</strong></span>
              </label>
            </div>
          </div>

          <div class="gp-form-checks" style="margin-top:14px;display:flex;flex-direction:column;gap:8px;">
            <label class="gp-check-label">
              <input id="qeIncludeTreino2" type="checkbox" ${client.include_treino2 !== false ? "checked" : ""} />
              <span>Incluir <strong>Treinamento Essencial 2 (+ Replicação · 65 dias)</strong> no escopo deste cliente</span>
            </label>
            <label class="gp-check-label">
              <input id="qeIncludeWms" type="checkbox" ${client.include_wms === true ? "checked" : ""} />
              <span>Incluir <strong>Módulo WMS (Parametrização + Treinamento + Replicação + Inspeção · 100 dias)</strong> no escopo deste cliente</span>
            </label>
          </div>

          <p id="qeFormError" class="auth-error hidden"></p>

          <div class="edit-form-actions" style="margin-top:18px;">
            <button type="button" id="btnCancelQuickEditClient" class="btn-secondary-light">Cancelar</button>
            <button type="submit" id="btnSubmitQuickEditClient" class="btn-primary-sm">Salvar Alterações</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelector("#btnCloseQuickEditClient").addEventListener("click", close);
    modal.querySelector("#btnCancelQuickEditClient").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    const qeCnpjInput = modal.querySelector("#qeCnpj");
    if (qeCnpjInput && window.JWMasks) window.JWMasks.attachCnpjMask(qeCnpjInput);

    modal.querySelector("#quickEditClientForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = modal.querySelector("#qeFormError");
      const btn = modal.querySelector("#btnSubmitQuickEditClient");
      errEl.classList.add("hidden");
      const qeCnpjVal = qeCnpjInput ? qeCnpjInput.value.trim() : "";
      if (qeCnpjVal && window.JWMasks && !window.JWMasks.isValidCnpj(qeCnpjVal)) {
        errEl.textContent = "CNPJ inválido. Verifique os números digitados (formato XX.XXX.XXX/XXXX-XX).";
        errEl.classList.remove("hidden");
        qeCnpjInput.focus();
        return;
      }
      btn.disabled = true;
      btn.textContent = "Salvando...";

      try {
        await window.JWAuth.rpc("jw_gp_save_client", {
          p_token: window.JWAuth.getToken(),
          p_client_id: client.id,
          p_company_name: modal.querySelector("#qeCompanyName").value.trim(),
          p_email: modal.querySelector("#qeEmail").value.trim(),
          p_contact_name: modal.querySelector("#qeContactName").value.trim(),
          p_project_code: modal.querySelector("#qeProjectCode").value.trim(),
          p_include_treino2: modal.querySelector("#qeIncludeTreino2").checked,
          p_start_date: modal.querySelector("#qeStartDate").value || null,
          p_active: modal.querySelector("#qeActive").checked,
          p_init_username: "",
          p_init_password: "",
          p_cnpj: modal.querySelector("#qeCnpj").value.trim(),
          p_razao_social: modal.querySelector("#qeRazaoSocial").value.trim(),
          p_nome_fantasia: modal.querySelector("#qeNomeFantasia").value.trim(),
          p_proprietario: modal.querySelector("#qeProprietario").value.trim(),
          p_gerente_projeto_cliente: modal.querySelector("#qeGpCliente").value.trim(),
          p_consultor_implantacao: modal.querySelector("#qeConsultor").value.trim(),
          p_init_user_profile: "client",
          p_codigo_cliente: modal.querySelector("#qeCodigoCliente").value.trim(),
          p_gp_account_id: client.gp_account_id || null,
          p_consultor_account_id: client.consultor_account_id || null,
          p_include_wms: modal.querySelector("#qeIncludeWms").checked
        });
        close();
        await loadClientJourney();
        showToast("Dados do cliente atualizados!");
      } catch (err) {
        errEl.textContent = err.message || "Erro ao salvar alterações do cliente.";
        errEl.classList.remove("hidden");
        btn.disabled = false;
        btn.textContent = "Salvar Alterações";
      }
    });

    setTimeout(() => modal.querySelector("#qeCompanyName").focus(), 50);
  }

  // =========================================================
  // STAGE COMPLETION ALERT + TYPED CONFIRMATION MODAL
  // =========================================================
  function openPhaseConfirmModal(phase, targetCompleted) {
    if (!state.activeClient) return;
    if (targetCompleted) {
      const prevBlocker = getPreviousStageBlocker(phase);
      if (prevBlocker) {
        showToast(prevBlocker.message);
        return;
      }
      if (phase.id === "go-live" && isGoLiveBlocked()) {
        const vNum = getStageDisplayNumber("visita-inspecao", 11);
        showToast(`Conclua 100% do Termo de Liberação de Virada (Etapa ${vNum} — Visita de Inspeção) antes de concluir o Go-Live.`);
        return;
      }
    }
    const expectedWord = targetCompleted ? "CONFIRMAR" : "REABRIR";

    let modal = document.getElementById("phaseConfirmModal");
    if (modal) modal.remove();

    modal = document.createElement("div");
    modal.id = "phaseConfirmModal";
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="modal-card modal-edit" style="max-width: 480px;">
        <div class="modal-header">
          <div>
            <span class="modal-routine-badge">${targetCompleted ? "Alerta de Homologação · GP" : "Reabertura de Etapa · GP"}</span>
            <h3 class="modal-title">${targetCompleted ? "Confirmar Conclusão da Etapa?" : "Reabrir Etapa Concluída?"}</h3>
          </div>
          <button type="button" class="modal-close" id="btnClosePhaseConfirm">&times;</button>
        </div>
        <form id="phaseConfirmForm" class="edit-form">
          <div class="phase-confirm-alert ${targetCompleted ? "" : "is-reopen"}">
            <strong>Atenção:</strong> Deseja realmente ${targetCompleted ? "marcar como <u>CONCLUÍDA</u>" : "<u>REABRIR</u>"} a etapa
            <strong>Etapa ${phase.displayNumber} — ${escapeHtml(phase.title)}</strong> do cliente
            <strong>${escapeHtml(state.activeClient.company_name)}</strong>?
          </div>
          <label for="inputPhaseConfirmWord" class="form-label" style="margin-top:14px;">
            Para confirmar a marcação, digite <strong>${expectedWord}</strong> no campo abaixo:
          </label>
          <input id="inputPhaseConfirmWord" type="text" class="form-input" placeholder="Digite ${expectedWord} para habilitar..." autocomplete="off" required />
          <p id="phaseConfirmErr" class="auth-error hidden"></p>
          <div class="edit-form-actions" style="margin-top:18px;">
            <button type="button" id="btnCancelPhaseConfirm" class="btn-secondary-light">Cancelar</button>
            <button type="submit" id="btnSubmitPhaseConfirm" class="btn-primary-sm" disabled>
              ${targetCompleted ? "✓ Confirmar Conclusão" : "Reabrir Etapa"}
            </button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const input = modal.querySelector("#inputPhaseConfirmWord");
    const submitBtn = modal.querySelector("#btnSubmitPhaseConfirm");
    const errEl = modal.querySelector("#phaseConfirmErr");
    const close = () => modal.remove();

    modal.querySelector("#btnClosePhaseConfirm").addEventListener("click", close);
    modal.querySelector("#btnCancelPhaseConfirm").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });

    input.addEventListener("input", () => {
      submitBtn.disabled = input.value.trim().toUpperCase() !== expectedWord;
    });

    modal.querySelector("#phaseConfirmForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const typed = input.value.trim().toUpperCase();
      if (typed !== expectedWord) return;
      submitBtn.disabled = true;
      submitBtn.textContent = "Gravando...";
      errEl.classList.add("hidden");

      try {
        const res = await window.JWAuth.rpc("jw_toggle_item", {
          p_token: window.JWAuth.getToken(),
          p_client_id: state.activeClient.id,
          p_item_type: "phase",
          p_item_key: phase.id,
          p_completed: targetCompleted,
          p_confirmation_text: typed,
          p_item_label: `Etapa ${phase.displayNumber} — ${phase.title}`
        });

        if (targetCompleted) {
          state.completedPhases.set(phase.id, {
            byName: res.completed_by_name,
            byRole: res.completed_by_role,
            updatedAt: res.updated_at
          });
        } else {
          state.completedPhases.delete(phase.id);
        }
        close();
        renderAll();
        showToast(targetCompleted
          ? `Etapa "${phase.title}" homologada como CONCLUÍDA!`
          : `Etapa "${phase.title}" reaberta.`);
      } catch (err) {
        errEl.textContent = err.message || "Não foi possível salvar a alteração.";
        errEl.classList.remove("hidden");
        submitBtn.disabled = false;
        submitBtn.textContent = targetCompleted ? "✓ Confirmar Conclusão" : "Reabrir Etapa";
      }
    });

    setTimeout(() => input.focus(), 50);
  }

  function getPendingPhaseVideos(phase) {
    if (!phase || !Array.isArray(phase.tasks)) return [];
    const pending = [];
    for (const t of phase.tasks) {
      if (!isVideoEnabledForTask(phase.number, t)) continue;
      const vids = getTaskVideos(t);
      vids.forEach((v, idx) => {
        const key = videoKeyFor(t, v, idx);
        if (!state.watchedVideos.has(key)) {
          pending.push({
            key,
            label: `[Etapa ${phase.number}] ${t.routine ? `Rot. ${t.routine} — ` : ""}${v.title || t.title}`
          });
        }
      });
    }
    return pending;
  }

  async function completeAllPhaseVideos(phase) {
    if (!isLoggedIn() || !isGpUser() || !state.activeClient || !phase) return;
    if (!BULK_VIDEO_PHASES.has(phase.id)) return;
    const prevBlocker = getPreviousStageBlocker(phase);
    if (prevBlocker) {
      showToast(prevBlocker.message);
      return;
    }
    const pendingVideos = getPendingPhaseVideos(phase);
    if (pendingVideos.length === 0) {
      showToast("Todos os vídeos desta etapa já estão marcados como assistidos.");
      return;
    }
    const ok = window.confirm(
      `Marcar todos os ${pendingVideos.length} vídeos pendentes da etapa "${phase.displayNumber}. ${phase.title}" como assistidos para "${state.activeClient.company_name}"?`
    );
    if (!ok) return;

    const btn = document.getElementById("btnCompleteAllVideos");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Marcando...";
    }

    const prevSnapshot = new Set(state.watchedVideos);
    pendingVideos.forEach((v) => state.watchedVideos.add(v.key));
    renderAll();

    try {
      const res = await window.JWAuth.rpc("jw_gp_complete_phase_videos", {
        p_token: window.JWAuth.getToken(),
        p_client_id: state.activeClient.id,
        p_items: pendingVideos,
        p_phase_label: `Etapa ${phase.displayNumber} — ${phase.title}`
      });
      const count = res && typeof res.updated_count === "number" ? res.updated_count : pendingVideos.length;
      showToast(`${count} ${count === 1 ? "vídeo marcado" : "vídeos marcados"} como assistidos!`);
    } catch (err) {
      state.watchedVideos = prevSnapshot;
      renderAll();
      showToast(err.message || "Erro ao marcar todos os vídeos.");
    }
  }

  async function completeAllPhaseTasks(phase) {
    if (!isLoggedIn() || !isGpUser() || !state.activeClient || !phase) return;
    const prevBlocker = getPreviousStageBlocker(phase);
    if (prevBlocker) {
      showToast(prevBlocker.message);
      return;
    }
    if (phase.id === "go-live" && isGoLiveBlocked()) {
      const vNum = getStageDisplayNumber("visita-inspecao", 11);
      showToast(`Conclua 100% do Termo de Liberação de Virada (Etapa ${vNum} — Visita de Inspeção) antes de marcar atividades de Go-Live.`);
      return;
    }
    const pendingTasks = phase.tasks.filter((t) => !state.completedTasks.has(t.id));
    if (pendingTasks.length === 0) {
      showToast("Todas as atividades desta etapa já estão concluídas.");
      return;
    }
    const ok = window.confirm(
      `Marcar todas as ${pendingTasks.length} atividades pendentes da etapa "${phase.displayNumber}. ${phase.title}" como concluídas para "${state.activeClient.company_name}"?`
    );
    if (!ok) return;

    const btn = document.getElementById("btnCompleteAllTasks");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Marcando...";
    }

    const itemsPayload = pendingTasks.map((t) => ({
      key: t.id,
      label: `[Etapa ${phase.number}] ${t.routine ? `Rot. ${t.routine} — ` : ""}${t.title}`
    }));

    const prevSnapshot = new Set(state.completedTasks);
    pendingTasks.forEach((t) => state.completedTasks.add(t.id));
    renderAll();

    try {
      const res = await window.JWAuth.rpc("jw_gp_complete_phase_tasks", {
        p_token: window.JWAuth.getToken(),
        p_client_id: state.activeClient.id,
        p_items: itemsPayload,
        p_phase_label: `Etapa ${phase.displayNumber} — ${phase.title}`
      });
      const count = res && typeof res.updated_count === "number" ? res.updated_count : pendingTasks.length;
      showToast(`${count} ${count === 1 ? "atividade marcada" : "atividades marcadas"} como concluídas!`);
    } catch (err) {
      state.completedTasks = prevSnapshot;
      renderAll();
      showToast(err.message || "Erro ao marcar todas as atividades.");
    }
  }

  async function toggleTaskCompleted(taskId, completed) {
    if (!isLoggedIn() || !state.activeClient) return;
    const found = findTaskById(taskId);
    if (completed && found) {
      const prevBlocker = getPreviousStageBlocker(found.phase);
      if (prevBlocker) {
        showToast(prevBlocker.message);
        renderAll();
        return;
      }
    }
    if (completed && String(taskId || "").startsWith("e12-") && isGoLiveBlocked()) {
      const vNum = getStageDisplayNumber("visita-inspecao", 11);
      showToast(`Conclua 100% do Termo de Liberação de Virada (Etapa ${vNum} — Visita de Inspeção) antes de marcar atividades de Go-Live.`);
      renderAll();
      return;
    }
    if (completed) state.completedTasks.add(taskId);
    else state.completedTasks.delete(taskId);
    renderAll();

    const taskLabel = found
      ? `[Etapa ${found.phase.number}] ${found.task.routine ? `Rot. ${found.task.routine} — ` : ""}${found.task.title}`
      : taskId;

    try {
      await window.JWAuth.rpc("jw_toggle_item", {
        p_token: window.JWAuth.getToken(),
        p_client_id: state.activeClient.id,
        p_item_type: "task",
        p_item_key: taskId,
        p_completed: completed,
        p_confirmation_text: "",
        p_item_label: taskLabel
      });
    } catch (err) {
      if (completed) state.completedTasks.delete(taskId);
      else state.completedTasks.add(taskId);
      renderAll();
      showToast(err.message || "Erro ao salvar marcação da atividade.");
    }
  }

  async function toggleVideoWatched(taskId, videoIdx, watched) {
    if (!isLoggedIn() || !state.activeClient) return;
    const found = findTaskById(taskId);
    if (!found) return;
    if (watched) {
      const prevBlocker = getPreviousStageBlocker(found.phase);
      if (prevBlocker) {
        showToast(prevBlocker.message);
        renderAll();
        updateVideoModalWatchedUi();
        return;
      }
    }
    const videos = getTaskVideos(found.task);
    if (!videos[videoIdx]) return;
    const key = videoKeyFor(found.task, videos[videoIdx], videoIdx);

    if (watched) state.watchedVideos.add(key);
    else state.watchedVideos.delete(key);
    renderAll();
    updateVideoModalWatchedUi();

    const videoObj = videos[videoIdx];
    const videoLabel = `[Etapa ${found.phase.number}] ${found.task.routine ? `Rot. ${found.task.routine} — ` : ""}${videoObj.title || found.task.title}`;

    try {
      await window.JWAuth.rpc("jw_toggle_item", {
        p_token: window.JWAuth.getToken(),
        p_client_id: state.activeClient.id,
        p_item_type: "video",
        p_item_key: key,
        p_completed: watched,
        p_confirmation_text: "",
        p_item_label: videoLabel
      });
      showToast(watched ? "Vídeo marcado como assistido!" : "Marcação de vídeo removida.");
    } catch (err) {
      if (watched) state.watchedVideos.delete(key);
      else state.watchedVideos.add(key);
      renderAll();
      updateVideoModalWatchedUi();
      showToast(err.message || "Erro ao salvar status do vídeo.");
    }
  }

  async function loadClientJourney() {
    syncAuthGate();
    if (!isLoggedIn()) {
      state.activeClient = null;
      state.gpClients = [];
      state.completedPhases.clear();
      state.completedTasks.clear();
      state.watchedVideos.clear();
      state.commentsByPhase.clear();
      state.termoRespostas.clear();
      state.termoLogs = [];
      renderAll();
      return;
    }

    try {
      state.journeyLoading = true;
      if (isGpUser()) {
        state.gpClients = await window.JWAuth.listClientsForGp();
        const selId = window.JWAuth.getSelectedClientId();
        if ((!selId || !state.gpClients.some((c) => c.id === selId)) && state.gpClients.length > 0) {
          localStorage.setItem("jw_gp_selected_client_v1", state.gpClients[0].id);
        }
      } else if (window.JWAuth.isConsultant && window.JWAuth.isConsultant()) {
        try {
          const list = await window.JWAuth.rpc("jw_os_list_my_clients", {
            p_token: window.JWAuth.getToken()
          });
          state.gpClients = Array.isArray(list) ? list : [];
          const selId = window.JWAuth.getSelectedClientId();
          if ((!selId || !state.gpClients.some((c) => c.id === selId)) && state.gpClients.length > 0) {
            localStorage.setItem("jw_gp_selected_client_v1", state.gpClients[0].id);
          }
        } catch {
          state.gpClients = [];
        }
      }

      const targetClientId = window.JWAuth.getSelectedClientId();
      const data = await window.JWAuth.rpc("jw_get_client_journey", {
        p_token: window.JWAuth.getToken(),
        p_client_id: targetClientId
      });

      state.activeClient = data.client || null;
      state.completedPhases.clear();
      state.completedTasks.clear();
      state.watchedVideos.clear();
      state.commentsByPhase.clear();
      state.termoRespostas.clear();
      state.termoLogs = Array.isArray(data.termo_logs) ? data.termo_logs : [];

      if (state.activeClient) {
        state.includeTreino2 = Boolean(state.activeClient.include_treino2);
        state.includeWms = Boolean(state.activeClient.include_wms);
      }

      for (const tr of (data.termo_respostas || [])) {
        if (tr && tr.item_key) {
          state.termoRespostas.set(tr.item_key, tr);
        }
      }

      for (const item of (data.progress || [])) {
        if (!item.completed) continue;
        if (item.item_type === "phase") {
          state.completedPhases.set(item.item_key, {
            byName: item.completed_by_name,
            byRole: item.completed_by_role,
            updatedAt: item.updated_at
          });
        } else if (item.item_type === "task") {
          state.completedTasks.add(item.item_key);
        } else if (item.item_type === "video") {
          state.watchedVideos.add(item.item_key);
        }
      }

      for (const cm of (data.comments || [])) {
        const arr = state.commentsByPhase.get(cm.phase_id) || [];
        arr.push(cm);
        state.commentsByPhase.set(cm.phase_id, arr);
      }
    } catch (err) {
      console.warn("Erro ao carregar jornada do cliente:", err);
    } finally {
      state.journeyLoading = false;
      renderAll();
    }
  }

  function renderAll() {
    syncAuthGate();
    const activePhases = getActivePhases();
    if (!activePhases.some((p) => p.id === state.activePhaseId)) {
      state.activePhaseId = activePhases[0].id;
    }
    renderJourneyDashboard(activePhases);
    renderKpis(activePhases);
    renderGantt(activePhases);
    renderFilterChips();
    renderSidebar(activePhases);
    if (elPhaseDetail) renderDetail(activePhases);
  }

  // =========================================================
  // CONSULTANT MODE AUTHENTICATION (/modoconsultor)
  // =========================================================
  function isConsultantRoute() {
    const path = (window.location.pathname || "").toLowerCase().replace(/\/+$/, "");
    const hash = (window.location.hash || "").toLowerCase().replace(/\/+$/, "");
    return path.endsWith("/modoconsultor") || hash === "#/modoconsultor" || hash === "#modoconsultor";
  }

  function openAuthModal() {
    elAuthError.classList.add("hidden");
    elInputPassword.value = "";
    elAuthModal.classList.remove("hidden");
    setTimeout(() => elInputPassword.focus(), 60);
  }

  function closeAuthModal() {
    elAuthModal.classList.add("hidden");
  }

  function checkConsultantRoute() {
    if (isConsultantRoute()) {
      if (!elPhaseDetail) {
        window.location.replace("etapas.html#/modoconsultor");
        return;
      }
      if (isGpUser()) {
        state.consultantUnlocked = true;
        state.consultantMode = true;
        if (elBtnConsultant) {
          elBtnConsultant.classList.remove("hidden");
          elBtnConsultant.classList.add("active");
        }
        if (elConsultantBar) elConsultantBar.classList.remove("hidden");
        renderAll();
      } else {
        openAuthModal();
      }
    }
  }

  // =========================================================
  // MODALS: MULTI-VIDEO YOUTUBE PLAYER & CONSULTANT EDITOR
  // =========================================================
  function openVideoModal(taskId, videoIdx = 0) {
    const found = findTaskById(taskId);
    if (!found) return;
    const { phase, task } = found;
    const videos = getTaskVideos(task);
    if (videos.length === 0) return;

    state.activeVideoTaskId = taskId;
    state.activeVideoIndex = Math.min(videoIdx, videos.length - 1);
    const currentVideo = videos[state.activeVideoIndex];
    const ytId = extractYouTubeId(currentVideo.url);

    elVideoBadge.textContent = `${phase.title}${task.routine ? ` · Rotina ${task.routine}` : ""}`;
    elVideoTitle.textContent = currentVideo.title || task.title;
    elVideoDesc.textContent = task.description || phase.summary;
    elVideoExtLink.href = currentVideo.url;

    if (videos.length > 1) {
      elVideoPlaylistBar.classList.remove("hidden");
      elVideoPlaylistBar.innerHTML = videos.map((v, idx) => {
        const seen = isLoggedIn() && state.activeClient && state.watchedVideos.has(videoKeyFor(task, v, idx));
        return `
          <button class="playlist-pill ${idx === state.activeVideoIndex ? "active" : ""} ${seen ? "pill-watched" : ""}" data-vid-idx="${idx}" type="button" title="${escapeHtml(v.title || `Vídeo ${idx + 1}`)}">
            ${seen ? "✓" : "▶"} ${idx + 1}. ${escapeHtml(v.title || `Tutorial ${idx + 1}`)}
          </button>
        `;
      }).join("");

      elVideoPlaylistBar.querySelectorAll(".playlist-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          openVideoModal(taskId, Number(pill.dataset.vidIdx));
        });
      });
    } else {
      elVideoPlaylistBar.classList.add("hidden");
      elVideoPlaylistBar.innerHTML = "";
    }

    updateVideoModalWatchedUi();

    if (ytId) {
      elVideoIframe.src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`;
    } else {
      elVideoIframe.src = "";
      window.open(currentVideo.url, "_blank", "noopener,noreferrer");
      return;
    }

    elVideoModal.classList.remove("hidden");
  }

  function updateVideoModalWatchedUi() {
    if (!elBtnToggleModalVideoWatched) return;
    if (!isLoggedIn() || !state.activeClient || !state.activeVideoTaskId) {
      elBtnToggleModalVideoWatched.classList.add("hidden");
      return;
    }
    const found = findTaskById(state.activeVideoTaskId);
    if (!found) return;
    const videos = getTaskVideos(found.task);
    const idx = state.activeVideoIndex;
    if (!videos[idx]) return;
    const seen = state.watchedVideos.has(videoKeyFor(found.task, videos[idx], idx));
    const prevBlocker = getPreviousStageBlocker(found.phase);
    const locked = Boolean(prevBlocker && !seen);
    elBtnToggleModalVideoWatched.classList.remove("hidden");
    elBtnToggleModalVideoWatched.classList.toggle("is-watched", seen);
    elBtnToggleModalVideoWatched.disabled = locked;
    elBtnToggleModalVideoWatched.title = locked ? prevBlocker.message : "";
    elBtnToggleModalVideoWatched.textContent = seen
      ? "✓ Vídeo assistido (desmarcar)"
      : (locked ? `🔒 Conclua Etapa ${prevBlocker.prevPhase.displayNumber} primeiro` : "✓ Marcar este vídeo como assistido");

    // Also refresh checkmarks on playlist pills if open
    if (videos.length > 1 && elVideoPlaylistBar) {
      elVideoPlaylistBar.querySelectorAll(".playlist-pill").forEach((pill) => {
        const pIdx = Number(pill.dataset.vidIdx);
        const pSeen = state.watchedVideos.has(videoKeyFor(found.task, videos[pIdx], pIdx));
        pill.classList.toggle("pill-watched", pSeen);
        const vTitle = videos[pIdx]?.title || `Tutorial ${pIdx + 1}`;
        pill.textContent = `${pSeen ? "✓" : "▶"} ${pIdx + 1}. ${vTitle}`;
      });
    }
  }

  function closeVideoModal() {
    elVideoIframe.src = "";
    state.activeVideoTaskId = null;
    elVideoModal.classList.add("hidden");
  }

  function renderEditVideosList() {
    if (!state.editingTaskId) return;
    const found = findTaskById(state.editingTaskId);
    if (!found) return;
    const videos = getTaskVideos(found.task);
    elEditVideoCount.textContent = videos.length;

    if (videos.length === 0) {
      elEditVideosList.innerHTML = `<div class="badge-no-video">Nenhum vídeo vinculado ainda. Adicione abaixo.</div>`;
      return;
    }

    elEditVideosList.innerHTML = videos.map((v, idx) => `
      <div class="linked-video-item">
        <div class="linked-video-info">
          <div class="linked-video-title">${idx + 1}. ${escapeHtml(v.title || "Tutorial YouTube")}</div>
          <div class="linked-video-url">${escapeHtml(v.url)}</div>
        </div>
        <button class="btn-remove-item" data-remove-idx="${idx}" type="button">Remover</button>
      </div>
    `).join("");

    elEditVideosList.querySelectorAll("[data-remove-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.removeIdx);
        const updated = videos.filter((_, i) => i !== idx);
        state.videoOverrides[state.editingTaskId] = updated;
        saveOverrides();
        renderEditVideosList();
        renderAll();
        showToast("Vídeo removido da tarefa.");
      });
    });
  }

  function openEditModal(taskId) {
    const found = findTaskById(taskId);
    if (!found) return;
    const { phase, task } = found;
    state.editingTaskId = taskId;

    elEditBadge.textContent = `${phase.title}${task.routine ? ` · Rotina ${task.routine}` : ""}`;
    elEditTitle.textContent = task.title;
    elInputYtTitle.value = "";
    elInputYtUrl.value = "";
    updateEditPreview("");
    renderEditVideosList();
    elEditModal.classList.remove("hidden");
    setTimeout(() => elInputYtUrl.focus(), 50);
  }

  function closeEditModal() {
    state.editingTaskId = null;
    elEditModal.classList.add("hidden");
  }

  function updateEditPreview(url) {
    const ytId = extractYouTubeId(url);
    if (ytId) {
      elEditPreviewThumb.src = `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`;
      elEditPreview.classList.remove("hidden");
    } else {
      elEditPreview.classList.add("hidden");
    }
  }

  // =========================================================
  // EXPORT / IMPORT / DOWNLOAD UPDATED CRONOGRAMA.JS
  // =========================================================
  function buildMergedData() {
    const clone = JSON.parse(JSON.stringify(DATA));
    for (const phase of clone.phases) {
      for (const task of phase.tasks) {
        task.videos = getTaskVideos(task);
      }
    }
    return clone;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  }

  // =========================================================
  // EVENT LISTENERS
  // =========================================================
  if (elBtnNavHome) {
    elBtnNavHome.addEventListener("click", (e) => {
      e.preventDefault();
      state.activePhaseId = DATA.phases[0].id;
      state.searchQuery = "";
      state.selectedResps.clear();
      state.onlyVideo = false;
      elGlobalSearch.value = "";
      elChkOnlyVideo.checked = false;
      elBtnClearSearch.classList.add("hidden");
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "index.html");
      }
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // =========================================================
  // PRINTABLE A4 REPORT GENERATOR (SCHEDULE + ACTIVITIES)
  // =========================================================
  function generateScheduleReport() {
    const activePhases = getActivePhases();
    const totalDays = activePhases.reduce((acc, p) => acc + p.durationDays, 0);
    const approxMonths = Math.max(1, Math.round(totalDays / 30));
    const totalTasks = activePhases.reduce((acc, p) => acc + p.tasks.length, 0);

    const today = new Date();
    const todayStr = today.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });

    const scopeLabel = (state.includeTreino2
      ? "Treinamento Essencial 1 + Essencial 2"
      : "Treinamento Essencial 1 (Sem Essencial 2)")
      + (state.includeWms ? " + WMS" : "");

    const totvsLogoUrl = new URL("assets/logo-totvs-white.png", window.location.href).href;
    const winthorLogoUrl = new URL("assets/winthor-symbol.png?v=2", window.location.href).href;
    const mitDigitalUrl = new URL("assets/mit-digital-metodologia.png", window.location.href).href;

    const respBadgeHtml = (resp) => {
      const norm = normalizeResp(resp);
      const cls = respClass(norm);
      return `<span class="rpt-pill rpt-pill-${cls}">${escapeHtml(norm)}</span>`;
    };

    const summaryRowsHtml = activePhases.map((p) => `
      <tr>
        <td class="col-num">${String(p.displayNumber).padStart(2, "0")}</td>
        <td class="col-stage"><strong>${escapeHtml(p.title)}</strong></td>
        <td class="col-resp">${respBadgeHtml(p.responsible)}</td>
        <td class="col-dur">${escapeHtml(p.durationLabel || (p.durationDays + " dias"))}</td>
        <td class="col-period">Dia ${p.calcStartDay + 1} a ${p.calcEndDay}</td>
        <td class="col-sum">${escapeHtml(p.summary)}</td>
      </tr>
    `).join("");

    const phasesDetailHtml = activePhases.map((p) => {
      // Group tasks preserving order
      const groups = [];
      const groupMap = new Map();
      for (const t of p.tasks) {
        const gName = t.group || "Atividades da Etapa";
        if (!groupMap.has(gName)) {
          const arr = [];
          groupMap.set(gName, arr);
          groups.push({ name: gName, items: arr });
        }
        groupMap.get(gName).push(t);
      }

      const showGroupHeaders = groups.length > 1 || (groups.length === 1 && groups[0].name !== "Atividades da Etapa");

      const taskRowsHtml = groups.map((g) => {
        const headerRow = showGroupHeaders
          ? `<tr class="rpt-group-row"><td colspan="3">${escapeHtml(g.name)}</td></tr>`
          : "";
        const itemRows = g.items.map((t) => {
          const routineLabel = t.routine ? `Rotina ${escapeHtml(t.routine)}` : "—";
          const descHtml = t.description && t.description !== t.title
            ? `<div class="rpt-task-desc">${escapeHtml(t.description)}</div>`
            : "";
          return `
            <tr>
              <td class="tcol-rot">${routineLabel}</td>
              <td class="tcol-act">
                <div class="rpt-task-title">${escapeHtml(t.title)}</div>
                ${descHtml}
              </td>
              <td class="tcol-resp">${respBadgeHtml(t.responsible || p.responsible)}</td>
            </tr>
          `;
        }).join("");
        return headerRow + itemRows;
      }).join("");

      return `
        <div class="rpt-phase-block">
          <div class="rpt-phase-header">
            <div class="rpt-phase-left">
              <span class="rpt-phase-num">ETAPA ${String(p.displayNumber).padStart(2, "0")}</span>
              <h3>${escapeHtml(p.title)}</h3>
            </div>
            <div class="rpt-phase-meta">
              ${respBadgeHtml(p.responsible)}
              <span class="rpt-dur-badge">${escapeHtml(p.durationLabel || (p.durationDays + " dias"))} · Dia ${p.calcStartDay + 1}–${p.calcEndDay}</span>
            </div>
          </div>
          <p class="rpt-phase-summary">${escapeHtml(p.summary)}</p>
          <table class="rpt-table rpt-tasks-table">
            <thead>
              <tr>
                <th class="tcol-rot">Rotina / Ref.</th>
                <th class="tcol-act">Atividade / Descrição</th>
                <th class="tcol-resp">Responsável</th>
              </tr>
            </thead>
            <tbody>
              ${taskRowsHtml}
            </tbody>
          </table>
        </div>
      `;
    }).join("");

    const bannerHtml = `
      <header class="rpt-banner">
        <div class="rpt-brand-group">
          <img src="${totvsLogoUrl}" alt="TOTVS" class="rpt-totvs-logo" />
          <span class="rpt-divider"></span>
          <div class="rpt-winthor-badge">
            <img src="${winthorLogoUrl}" alt="WinThor" class="rpt-winthor-icon" />
            <div class="rpt-winthor-text">
              <span class="rpt-winthor-line">Linha <strong>WinThor</strong></span>
              <span class="rpt-winthor-sub">Distribuição &amp; Varejo</span>
            </div>
          </div>
        </div>
        <div class="rpt-doc-meta">
          <p class="rpt-doc-title">Relatório de Cronograma e Atividades</p>
          <p class="rpt-doc-date">Emitido em ${todayStr} · ${activePhases.length} etapas · ${totalTasks} atividades</p>
        </div>
      </header>
    `;

    const footerHtml = `
      <footer class="rpt-footer">
        <span>Jornada de Implantação WinThor - <a href="https://oeste.totvs.com/" target="_blank" rel="noopener noreferrer" style="color:#002233;text-decoration:none;"><strong>Totvs Oeste</strong></a></span>
        <span class="rpt-page-num">Página 1 de 1</span>
        <span>Site desenvolvido por: <a href="https://www.linkedin.com/in/caiohernane/" target="_blank" rel="noopener noreferrer" style="color:#002233;text-decoration:none;"><strong>Caio Hernane Costa Lima</strong></a></span>
      </footer>
    `;

    const reportHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>Relatório de Cronograma e Atividades | TOTVS Linha WinThor</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    html, body {
      margin: 0;
      padding: 0;
      font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
      color: #0F172A;
      background: #CBD5E1;
      font-size: 9pt;
      line-height: 1.4;
    }

    .print-toolbar {
      position: sticky;
      top: 0;
      z-index: 50;
      background: #001622;
      color: #FFFFFF;
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      border-bottom: 1px solid rgba(0, 219, 255, 0.25);
      box-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);
    }

    .print-toolbar-info {
      font-size: 13px;
      color: #CBD5E1;
    }

    .print-toolbar-info strong {
      color: #FFFFFF;
    }

    .print-toolbar-badge {
      display: inline-block;
      margin-left: 8px;
      padding: 2px 10px;
      border-radius: 999px;
      background: rgba(0, 219, 255, 0.16);
      color: #7DD3FC;
      font-weight: 700;
      font-size: 12px;
    }

    .print-toolbar-actions {
      display: flex;
      gap: 10px;
    }

    .btn-print-now {
      background: linear-gradient(135deg, #00DBFF 0%, #00A8E8 100%);
      color: #001622;
      border: none;
      border-radius: 999px;
      padding: 9px 20px;
      font-weight: 800;
      font-size: 13px;
      cursor: pointer;
      font-family: inherit;
    }

    .btn-print-close {
      background: rgba(255, 255, 255, 0.1);
      color: #FFFFFF;
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 999px;
      padding: 9px 18px;
      font-weight: 600;
      font-size: 13px;
      cursor: pointer;
      font-family: inherit;
    }

    #pagesContainer {
      padding: 18px 0 40px;
    }

    /* TRUE A4 SHEET */
    .a4-page {
      width: 210mm;
      height: 297mm;
      margin: 0 auto 20px;
      background: #FFFFFF;
      padding: 10mm 11mm 10mm 11mm;
      box-shadow: 0 12px 34px rgba(15, 23, 42, 0.22);
      border-radius: 4px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      position: relative;
    }

    .a4-body {
      flex: 1 1 auto;
      min-height: 0;
      overflow: hidden;
    }

    /* HEADER BANNER (REPEATED ON EVERY A4 PAGE) */
    .rpt-banner {
      flex-shrink: 0;
      background: #002233;
      color: #FFFFFF;
      border-radius: 8px;
      padding: 11px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      border-bottom: 3px solid #00DBFF;
      margin-bottom: 12px;
    }

    .rpt-brand-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .rpt-totvs-logo {
      height: 24px;
      width: auto;
      display: block;
    }

    .rpt-divider {
      width: 1px;
      height: 26px;
      background: rgba(255, 255, 255, 0.22);
    }

    .rpt-winthor-badge {
      display: flex;
      align-items: center;
      gap: 9px;
    }

    .rpt-winthor-icon {
      width: 26px;
      height: 26px;
      object-fit: contain;
      display: block;
    }

    .rpt-winthor-text {
      display: flex;
      flex-direction: column;
      line-height: 1.15;
    }

    .rpt-winthor-line {
      font-size: 12px;
      color: #FFFFFF;
    }

    .rpt-winthor-sub {
      font-size: 9.5px;
      color: #7DD3FC;
    }

    .rpt-doc-meta {
      text-align: right;
    }

    .rpt-doc-title {
      font-size: 12px;
      font-weight: 800;
      color: #FFFFFF;
      margin: 0 0 2px;
    }

    .rpt-doc-date {
      font-size: 9px;
      color: #94A3B8;
      margin: 0;
    }

    /* FOOTER (REPEATED ON EVERY A4 PAGE) */
    .rpt-footer {
      flex-shrink: 0;
      margin-top: 8px;
      padding-top: 7px;
      border-top: 1px solid #CBD5E1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 7.8pt;
      color: #64748B;
    }

    .rpt-page-num {
      font-weight: 700;
      color: #002233;
    }

    /* KPI SUMMARY GRID */
    .rpt-kpi-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }

    .rpt-kpi-card {
      background: #F8FAFC;
      border: 1px solid #CBD5E1;
      border-radius: 7px;
      padding: 8px 10px;
    }

    .rpt-kpi-card.highlight {
      background: #ECFEFF;
      border-color: #06B6D4;
    }

    .rpt-kpi-label {
      font-size: 7.4pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.35px;
      color: #475569;
      display: block;
      margin-bottom: 2px;
    }

    .rpt-kpi-val {
      font-size: 10.5pt;
      font-weight: 800;
      color: #002233;
      display: block;
    }

    .rpt-kpi-sub {
      font-size: 7.5pt;
      color: #64748B;
      display: block;
      margin-top: 2px;
    }

    /* SECTION TITLES */
    .rpt-mit-wrap {
      margin: 0 0 10px;
      border-radius: 7px;
      overflow: hidden;
      border: 1px solid #CBD5E1;
      background: #001B29;
    }

    .rpt-mit-img {
      width: 100%;
      height: auto;
      display: block;
    }

    .rpt-section-title {
      font-size: 11pt;
      font-weight: 800;
      color: #002233;
      border-left: 4px solid #00DBFF;
      padding-left: 9px;
      margin: 6px 0 8px;
    }

    /* TABLES */
    .rpt-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: 10px;
      font-size: 8.2pt;
    }

    .rpt-table th {
      background: #002233;
      color: #FFFFFF;
      font-weight: 700;
      text-align: left;
      padding: 6px 7px;
      border: 1px solid #002233;
      font-size: 7.6pt;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }

    .rpt-table td {
      padding: 5px 7px;
      border: 1px solid #CBD5E1;
      vertical-align: top;
      word-break: break-word;
      overflow-wrap: anywhere;
    }

    .rpt-table tbody tr:nth-child(even) {
      background: #F8FAFC;
    }

    .col-num { width: 6%; text-align: center; font-weight: 800; color: #002233; }
    .col-stage { width: 22%; }
    .col-resp { width: 16%; text-align: center; }
    .col-dur { width: 12%; text-align: center; }
    .col-period { width: 13%; text-align: center; }
    .col-sum { width: 31%; color: #334155; }

    .tcol-rot { width: 14%; font-weight: 700; color: #0369A1; }
    .tcol-act { width: 68%; }
    .tcol-resp { width: 18%; text-align: center; }

    .rpt-group-row td {
      background: #E0F2FE !important;
      color: #002233;
      font-weight: 800;
      font-size: 8pt;
      text-transform: uppercase;
      letter-spacing: 0.35px;
      padding: 5px 7px;
      border-color: #BAE6FD;
    }

    .rpt-task-title {
      font-weight: 700;
      color: #0F172A;
    }

    .rpt-task-desc {
      color: #475569;
      font-size: 7.8pt;
      margin-top: 2px;
    }

    /* PHASE DETAIL HEADER */
    .rpt-phase-intro {
      margin-top: 4px;
      margin-bottom: 6px;
    }

    .rpt-phase-header {
      background: #F1F5F9;
      border: 1px solid #CBD5E1;
      border-left: 4px solid #002233;
      border-radius: 6px;
      padding: 7px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 5px;
    }

    .rpt-phase-left {
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .rpt-phase-num {
      background: #002233;
      color: #00DBFF;
      font-size: 7.2pt;
      font-weight: 800;
      padding: 2px 6px;
      border-radius: 4px;
      white-space: nowrap;
    }

    .rpt-phase-header h3 {
      margin: 0;
      font-size: 10pt;
      font-weight: 800;
      color: #002233;
    }

    .rpt-phase-meta {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .rpt-dur-badge {
      background: #FFFFFF;
      border: 1px solid #CBD5E1;
      color: #334155;
      font-size: 7.5pt;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      white-space: nowrap;
    }

    .rpt-phase-summary {
      margin: 0 0 4px;
      font-size: 8.2pt;
      color: #334155;
      padding: 0 2px;
    }

    /* RESPONSIBILITY PILLS */
    .rpt-pill {
      display: inline-block;
      padding: 2px 6px;
      border-radius: 999px;
      font-size: 7pt;
      font-weight: 800;
      white-space: nowrap;
    }

    .rpt-pill-totvs {
      background: #DBEAFE;
      color: #1E40AF;
      border: 1px solid #93C5FD;
    }

    .rpt-pill-cliente {
      background: #FEF3C7;
      color: #92400E;
      border: 1px solid #FCD34D;
    }

    .rpt-pill-shared {
      background: #F3E8FF;
      color: #6B21A8;
      border: 1px solid #D8B4FE;
    }

    #reportSource {
      display: none;
    }

    @media print {
      html, body {
        background: #FFFFFF !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      .no-print {
        display: none !important;
      }
      #pagesContainer {
        padding: 0 !important;
        margin: 0 !important;
      }
      .a4-page {
        margin: 0 !important;
        box-shadow: none !important;
        border-radius: 0 !important;
        page-break-after: always;
        break-after: page;
      }
      .a4-page:last-child {
        page-break-after: auto;
        break-after: auto;
      }
    }
  </style>
</head>
<body>
  <div class="print-toolbar no-print">
    <div class="print-toolbar-info">
      <strong>Pré-visualização A4 paginada:</strong> Cada folha já inclui o cabeçalho TOTVS/WinThor e rodapé.
      <span id="toolbarPageCount" class="print-toolbar-badge">Calculando páginas...</span>
    </div>
    <div class="print-toolbar-actions">
      <button type="button" class="btn-print-now">Imprimir / Salvar em PDF</button>
      <button type="button" class="btn-print-close">Fechar</button>
    </div>
  </div>

  <div id="pagesContainer"></div>

  <!-- HIDDEN SOURCE CONTENT FOR REAL A4 PAGINATION -->
  <div id="reportSource">
    <div class="src-block" data-kind="block">
      <div class="rpt-kpi-grid">
        <div class="rpt-kpi-card">
          <span class="rpt-kpi-label">Etapas do Projeto</span>
          <span class="rpt-kpi-val">${activePhases.length} Etapas</span>
          <span class="rpt-kpi-sub">${totalTasks} atividades &amp; rotinas</span>
        </div>
        <div class="rpt-kpi-card">
          <span class="rpt-kpi-label">Tempo Médio Total</span>
          <span class="rpt-kpi-val">~${approxMonths} ${approxMonths === 1 ? "mês" : "meses"}</span>
          <span class="rpt-kpi-sub">${totalDays} dias estimados</span>
        </div>
        <div class="rpt-kpi-card">
          <span class="rpt-kpi-label">Escopo de Treinamento</span>
          <span class="rpt-kpi-val" style="font-size:9pt;">${escapeHtml(scopeLabel)}</span>
          <span class="rpt-kpi-sub">Metodologia TOTVS</span>
        </div>
      </div>
      <div class="rpt-mit-wrap">
        <img src="${mitDigitalUrl}" alt="MIT Digital — Metodologia de Projetos TOTVS" class="rpt-mit-img" />
      </div>
      <h2 class="rpt-section-title">1. Cronograma Consolidado das Etapas</h2>
    </div>

    <div class="src-block" data-kind="table">
      <table class="rpt-table">
        <thead>
          <tr>
            <th class="col-num">#</th>
            <th class="col-stage">Etapa do Projeto</th>
            <th class="col-resp">Responsável</th>
            <th class="col-dur">Tempo Médio</th>
            <th class="col-period">Período</th>
            <th class="col-sum">Objetivo / Resumo</th>
          </tr>
        </thead>
        <tbody>
          ${summaryRowsHtml}
        </tbody>
      </table>
    </div>

    <div class="src-block" data-kind="page-break"></div>

    <div class="src-block" data-kind="heading">
      <h2 class="rpt-section-title" style="margin-top:0;">2. Detalhamento Completo das Etapas e Atividades</h2>
    </div>

    ${phasesDetailHtml}
  </div>
</body>
</html>`;

    // Render inside a full-screen in-page A4 preview overlay (never blocked by pop-up blockers)
    let overlay = document.getElementById("reportPreviewOverlay");
    if (overlay) overlay.remove();

    overlay = document.createElement("div");
    overlay.id = "reportPreviewOverlay";
    overlay.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,20,31,0.92);display:flex;flex-direction:column;";

    const frame = document.createElement("iframe");
    frame.id = "reportPreviewFrame";
    frame.title = "Pré-visualização do Relatório A4";
    frame.style.cssText = "width:100%;height:100%;border:none;background:#CBD5E1;";
    overlay.appendChild(frame);
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    const closeOverlay = () => {
      overlay.remove();
      document.body.style.overflow = "";
    };

    const doc = frame.contentDocument || frame.contentWindow.document;
    doc.open();
    doc.write(reportHtml);
    doc.close();

    // Real A4 Paginator: splits content into exact 210mm x 297mm sheets with repeated header & footer
    const paginateReport = () => {
      const container = doc.getElementById("pagesContainer");
      const source = doc.getElementById("reportSource");
      if (!container || !source) return;

      container.innerHTML = "";
      const pages = [];
      let currentPage = null;
      let currentBody = null;
      let maxH = 0;

      const createPage = () => {
        const page = doc.createElement("section");
        page.className = "a4-page";
        page.innerHTML = `${bannerHtml}<div class="a4-body"></div>${footerHtml}`;
        container.appendChild(page);
        pages.push(page);
        currentPage = page;
        currentBody = page.querySelector(".a4-body");
        maxH = currentBody.clientHeight;
        return currentBody;
      };

      const overflows = () => currentBody.scrollHeight > maxH + 1;

      createPage();

      const appendTableRows = (srcTable, attachIntroNodes = []) => {
        const theadHtml = srcTable.querySelector("thead") ? srcTable.querySelector("thead").outerHTML : "";
        const tableClass = srcTable.className;
        const rows = Array.from(srcTable.querySelectorAll("tbody > tr"));

        // If we have an intro block (phase header + summary), make sure intro + thead + first row fit together
        if (attachIntroNodes.length > 0 && currentBody.children.length > 0) {
          const testNodes = attachIntroNodes.map((n) => n.cloneNode(true));
          testNodes.forEach((n) => currentBody.appendChild(n));
          const testTbl = doc.createElement("table");
          testTbl.className = tableClass;
          testTbl.innerHTML = `${theadHtml}<tbody></tbody>`;
          const testTbody = testTbl.querySelector("tbody");
          if (rows[0]) testTbody.appendChild(rows[0].cloneNode(true));
          if (rows[0] && rows[0].classList.contains("rpt-group-row") && rows[1]) {
            testTbody.appendChild(rows[1].cloneNode(true));
          }
          currentBody.appendChild(testTbl);
          const needNewPage = overflows();
          testTbl.remove();
          testNodes.forEach((n) => n.remove());
          if (needNewPage) {
            createPage();
          }
        }

        // Now append the intro nodes onto the chosen page
        attachIntroNodes.forEach((n) => currentBody.appendChild(n.cloneNode(true)));

        const startNewTable = () => {
          const tbl = doc.createElement("table");
          tbl.className = tableClass;
          tbl.innerHTML = `${theadHtml}<tbody></tbody>`;
          currentBody.appendChild(tbl);
          return { tbl, tbody: tbl.querySelector("tbody") };
        };

        let { tbl, tbody } = startNewTable();

        for (let i = 0; i < rows.length; i++) {
          const trClone = rows[i].cloneNode(true);
          tbody.appendChild(trClone);

          if (overflows()) {
            trClone.remove();

            // Avoid leaving a group header row orphaned at the bottom of the page
            let poppedGroup = null;
            if (tbody.lastElementChild && tbody.lastElementChild.classList.contains("rpt-group-row")) {
              poppedGroup = tbody.lastElementChild;
              poppedGroup.remove();
            }

            // If table has no rows on this page, remove the empty table before creating a new page
            if (tbody.children.length === 0) {
              tbl.remove();
            }

            createPage();
            ({ tbl, tbody } = startNewTable());
            if (poppedGroup) tbody.appendChild(poppedGroup);
            tbody.appendChild(trClone);
          }
        }
      };

      const children = Array.from(source.children);
      for (const child of children) {
        const kind = child.dataset.kind;

        if (kind === "page-break") {
          if (currentBody.children.length > 0) {
            createPage();
          }
          continue;
        }

        if (kind === "block" || kind === "heading") {
          const wrapper = doc.createElement("div");
          wrapper.innerHTML = child.innerHTML;
          const nodes = Array.from(wrapper.children);
          nodes.forEach((n) => currentBody.appendChild(n));
          if (overflows() && currentBody.children.length > nodes.length) {
            nodes.forEach((n) => n.remove());
            createPage();
            nodes.forEach((n) => currentBody.appendChild(n));
          }
          continue;
        }

        if (kind === "table") {
          const srcTable = child.querySelector("table");
          if (srcTable) appendTableRows(srcTable);
          continue;
        }

        if (child.classList.contains("rpt-phase-block")) {
          const headerNode = child.querySelector(".rpt-phase-header");
          const summaryNode = child.querySelector(".rpt-phase-summary");
          const srcTable = child.querySelector("table");
          const intro = [];
          if (headerNode) intro.push(headerNode);
          if (summaryNode) intro.push(summaryNode);
          if (srcTable) {
            appendTableRows(srcTable, intro);
          } else {
            intro.forEach((n) => currentBody.appendChild(n.cloneNode(true)));
          }
        }
      }

      // Update Page X de Y on every sheet footer and toolbar badge
      const totalPages = pages.length;
      pages.forEach((pg, idx) => {
        const numEl = pg.querySelector(".rpt-page-num");
        if (numEl) numEl.textContent = `Página ${idx + 1} de ${totalPages}`;
      });
      const badge = doc.getElementById("toolbarPageCount");
      if (badge) badge.textContent = `${totalPages} ${totalPages === 1 ? "página" : "páginas"} A4`;
    };

    // Run pagination immediately and re-run once webfont & images finish loading
    paginateReport();
    const waitImages = Array.from(doc.querySelectorAll("img")).map((im) =>
      im.complete
        ? Promise.resolve()
        : new Promise((res) => {
            im.addEventListener("load", res, { once: true });
            im.addEventListener("error", res, { once: true });
          })
    );
    Promise.all([
      ...waitImages,
      doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve()
    ]).then(() => paginateReport());

    // Wire the toolbar buttons inside the iframe to print the iframe or close the overlay
    const btnClose = doc.querySelector(".btn-print-close");
    if (btnClose) {
      btnClose.onclick = (ev) => {
        ev.preventDefault();
        closeOverlay();
      };
    }
    const btnPrint = doc.querySelector(".btn-print-now");
    if (btnPrint) {
      btnPrint.onclick = (ev) => {
        ev.preventDefault();
        frame.contentWindow.focus();
        frame.contentWindow.print();
      };
    }
  }

  if (elBtnGenerateReport) {
    elBtnGenerateReport.addEventListener("click", generateScheduleReport);
  }

  if (elChkTreino2) {
    elChkTreino2.addEventListener("change", async (e) => {
      state.includeTreino2 = e.target.checked;
      renderAll();
      if (isLoggedIn() && isGpUser() && state.activeClient) {
        try {
          await window.JWAuth.rpc("jw_update_scope", {
            p_token: window.JWAuth.getToken(),
            p_client_id: state.activeClient.id,
            p_include_treino2: state.includeTreino2,
            p_include_wms: state.includeWms
          });
          state.activeClient.include_treino2 = state.includeTreino2;
        } catch (err) {
          showToast(err.message || "Não foi possível salvar o escopo no servidor.");
        }
      }
      showToast(state.includeTreino2
        ? "Treinamento Essencial 2 (+ Replicação) incluído no cronograma."
        : "Treinamento Essencial 2 (+ Replicação) removido — dias recalculados.");
    });
  }

  if (elChkWms) {
    elChkWms.addEventListener("change", async (e) => {
      state.includeWms = e.target.checked;
      renderAll();
      if (isLoggedIn() && isGpUser() && state.activeClient) {
        try {
          await window.JWAuth.rpc("jw_update_scope", {
            p_token: window.JWAuth.getToken(),
            p_client_id: state.activeClient.id,
            p_include_treino2: state.includeTreino2,
            p_include_wms: state.includeWms
          });
          state.activeClient.include_wms = state.includeWms;
        } catch (err) {
          showToast(err.message || "Não foi possível salvar o escopo WMS no servidor.");
        }
      }
      showToast(state.includeWms
        ? "Módulo WMS (100 dias · 4 etapas) incluído — cronograma e numeradores recalculados!"
        : "Módulo WMS removido — cronograma e numeradores recalculados!");
    });
  }

  if (elBtnToggleModalVideoWatched) {
    elBtnToggleModalVideoWatched.addEventListener("click", () => {
      if (!state.activeVideoTaskId) return;
      const found = findTaskById(state.activeVideoTaskId);
      if (!found) return;
      const videos = getTaskVideos(found.task);
      const idx = state.activeVideoIndex;
      if (!videos[idx]) return;
      const seen = state.watchedVideos.has(videoKeyFor(found.task, videos[idx], idx));
      toggleVideoWatched(state.activeVideoTaskId, idx, !seen);
    });
  }

  if (elBtnAuthGateLogin) {
    elBtnAuthGateLogin.addEventListener("click", () => {
      if (window.JWAuth) window.JWAuth.openLoginModal();
    });
  }

  window.addEventListener("jw:auth-changed", () => loadClientJourney());
  window.addEventListener("jw:client-changed", () => loadClientJourney());
  window.addEventListener("jw:clients-updated", () => loadClientJourney());

  elAuthForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!window.JWAuth) return;
    if (isGpUser()) {
      state.consultantUnlocked = true;
      state.consultantMode = true;
      if (elBtnConsultant) {
        elBtnConsultant.classList.remove("hidden");
        elBtnConsultant.classList.add("active");
      }
      if (elConsultantBar) elConsultantBar.classList.remove("hidden");
      closeAuthModal();
      renderAll();
      showToast("Modo Consultor desbloqueado com sucesso!");
      return;
    }
    const pass = elInputPassword.value || "";
    const acc = window.JWAuth.getAccount();
    if (acc && acc.role === "gp") {
      try {
        await window.JWAuth.rpc("jw_login", { p_username: acc.username, p_password: pass });
        state.consultantUnlocked = true;
        state.consultantMode = true;
        if (elBtnConsultant) {
          elBtnConsultant.classList.remove("hidden");
          elBtnConsultant.classList.add("active");
        }
        if (elConsultantBar) elConsultantBar.classList.remove("hidden");
        closeAuthModal();
        renderAll();
        showToast("Modo Consultor desbloqueado com sucesso!");
      } catch {
        elAuthError.classList.remove("hidden");
        elInputPassword.select();
      }
      return;
    }
    closeAuthModal();
    window.JWAuth.openLoginModal(null, "Entre com sua conta de Gerente de Projetos (GP) para ativar o Modo Consultor.");
  });

  elBtnCloseAuth.addEventListener("click", closeAuthModal);
  elBtnCancelAuth.addEventListener("click", closeAuthModal);
  elAuthModal.addEventListener("click", (e) => { if (e.target === elAuthModal) closeAuthModal(); });

  window.addEventListener("hashchange", checkConsultantRoute);

  if (elGlobalSearch) {
    elGlobalSearch.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      if (elBtnClearSearch) elBtnClearSearch.classList.toggle("hidden", !state.searchQuery);
      renderAll();
    });
  }

  if (elBtnClearSearch) {
    elBtnClearSearch.addEventListener("click", () => {
      state.searchQuery = "";
      if (elGlobalSearch) elGlobalSearch.value = "";
      elBtnClearSearch.classList.add("hidden");
      renderAll();
    });
  }

  document.querySelectorAll("#respFilterGroup .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const val = chip.dataset.resp;
      if (val === "ALL") {
        state.selectedResps.clear();
      } else {
        if (state.selectedResps.has(val)) {
          state.selectedResps.delete(val);
        } else {
          state.selectedResps.add(val);
        }
        if (state.selectedResps.size === 3) {
          state.selectedResps.clear();
        }
      }
      renderFilterChips();
      if (elPhaseDetail) renderDetail(getActivePhases());
    });
  });

  if (elChkOnlyVideo) {
    elChkOnlyVideo.addEventListener("change", (e) => {
      state.onlyVideo = e.target.checked;
      if (elPhaseDetail) renderDetail(getActivePhases());
    });
  }

  elBtnConsultant.addEventListener("click", () => {
    if (!state.consultantUnlocked) {
      openAuthModal();
      return;
    }
    state.consultantMode = !state.consultantMode;
    elBtnConsultant.classList.toggle("active", state.consultantMode);
    elConsultantBar.classList.toggle("hidden", !state.consultantMode);
    renderDetail(getActivePhases());
    showToast(state.consultantMode ? "Modo Consultor ativado." : "Modo Consultor ocultado.");
  });

  elInputYtUrl.addEventListener("input", (e) => updateEditPreview(e.target.value));

  elEditForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.editingTaskId) return;
    const found = findTaskById(state.editingTaskId);
    if (!found) return;

    const url = elInputYtUrl.value.trim();
    const title = elInputYtTitle.value.trim() || found.task.title;
    if (!url || !extractYouTubeId(url)) {
      showToast("Cole um link válido do YouTube (ex: https://youtu.be/... ou youtube.com/watch?v=...).");
      return;
    }

    const current = [...getTaskVideos(found.task)];
    current.push({ title, url });
    state.videoOverrides[state.editingTaskId] = current;
    saveOverrides();

    elInputYtTitle.value = "";
    elInputYtUrl.value = "";
    updateEditPreview("");
    renderEditVideosList();
    renderAll();
    showToast("Vídeo adicionado com sucesso!");
  });

  elBtnCloseVideo.addEventListener("click", closeVideoModal);
  elVideoModal.addEventListener("click", (e) => { if (e.target === elVideoModal) closeVideoModal(); });

  elBtnCloseEdit.addEventListener("click", closeEditModal);
  elBtnCancelEdit.addEventListener("click", closeEditModal);
  elEditModal.addEventListener("click", (e) => { if (e.target === elEditModal) closeEditModal(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeVideoModal();
      closeEditModal();
      closeAuthModal();
    }
  });

  elBtnDownloadJs.addEventListener("click", () => {
    const merged = buildMergedData();
    const content = `window.WINTHOR_SCHEDULE_DATA = ${JSON.stringify(merged, null, 2)};\n`;
    downloadFile("cronograma.js", content, "application/javascript;charset=utf-8");
    showToast("Arquivo cronograma.js baixado! Substitua em data/cronograma.js para publicar.");
  });

  elBtnExportJson.addEventListener("click", () => {
    const merged = {};
    for (const p of DATA.phases) {
      for (const t of p.tasks) {
        const v = getTaskVideos(t);
        if (v.length > 0) merged[t.id] = v;
      }
    }
    const content = JSON.stringify(merged, null, 2);
    downloadFile("winthor-tutoriais-youtube.json", content, "application/json;charset=utf-8");
    showToast("Links do YouTube exportados em JSON.");
  });

  elInputImportJson.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && typeof parsed === "object") {
          for (const [k, v] of Object.entries(parsed)) {
            if (Array.isArray(v)) {
              state.videoOverrides[k] = v;
            } else if (typeof v === "string" && v) {
              state.videoOverrides[k] = [{ title: "Tutorial YouTube", url: v }];
            }
          }
          saveOverrides();
          renderAll();
          showToast("Links do YouTube importados com sucesso!");
        }
      } catch {
        showToast("Erro ao ler o arquivo JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  // Initial render, journey sync & route check
  renderAll();
  loadClientJourney();
  checkConsultantRoute();
})();
