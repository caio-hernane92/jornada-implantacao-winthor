(() => {
  const STORAGE_KEY = "winthor_youtube_links_v2";
  const CONSULTANT_PASS = "C@io260492";
  const VIDEO_ENABLED_PHASES = new Set([4, 5, 6, 8, 13]);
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
    consultantUnlocked: false,
    consultantMode: false,
    editingTaskId: null,
    activeVideoTaskId: null,
    activeVideoIndex: 0,
    videoOverrides: loadOverrides()
  };

  // DOM Elements
  const elKpiPhases = document.getElementById("kpiPhases");
  const elKpiDuration = document.getElementById("kpiDuration");
  const elKpiDurationLabel = document.getElementById("kpiDurationLabel");
  const elKpiTasks = document.getElementById("kpiTasks");
  const elKpiVideos = document.getElementById("kpiVideos");
  const elEstimatedGoLive = document.getElementById("estimatedGoLiveDate");
  const elGanttTotalPhasesText = document.getElementById("ganttTotalPhasesText");
  const elGanttTotalDurationText = document.getElementById("ganttTotalDurationText");
  const elGanttMonths = document.getElementById("ganttMonthsHeader");
  const elGanttRows = document.getElementById("ganttRows");
  const elPhaseSidebar = document.getElementById("phaseSidebar");
  const elPhaseDetail = document.getElementById("phaseDetail");
  const elGlobalSearch = document.getElementById("globalSearch");
  const elBtnClearSearch = document.getElementById("btnClearSearch");
  const elChkOnlyVideo = document.getElementById("chkOnlyVideo");
  const elChkTreino2 = document.getElementById("chkTreino2");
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
  const elBtnCloseVideo = document.getElementById("btnCloseVideoModal");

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
    if (elGanttTotalDurationText) {
      elGanttTotalDurationText.textContent = `${approxMonths} ${approxMonths === 1 ? "mês" : "meses"} (${totalDays} dias)`;
    }

    if (elEstimatedGoLive) {
      const goLivePhase = activePhases.find((p) => p.number === 12);
      const daysUntilGoLive = goLivePhase ? goLivePhase.calcEndDay : totalDays;
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + daysUntilGoLive);
      elEstimatedGoLive.textContent = targetDate.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      });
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

      return `
        <div class="gantt-row ${isActive ? "active-row" : ""}" data-phase-id="${phase.id}" title="Clique para ver detalhes da Etapa ${phase.displayNumber}: ${escapeHtml(phase.title)} (${phase.durationLabel} · ${phase.responsible})">
          <div class="gantt-row-label">
            <span class="gantt-num">${phase.displayNumber}</span>
            <span>${escapeHtml(phase.title)}</span>
          </div>
          <div class="gantt-row-duration">${escapeHtml(phase.durationLabel)}</div>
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
          window.location.href = `etapas.html?etapa=${encodeURIComponent(targetId)}`;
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
    elPhaseSidebar.innerHTML = activePhases.map((phase) => {
      const isActive = phase.id === state.activePhaseId && !state.searchQuery;
      const vidCount = countVideosInPhase(phase);
      return `
        <button class="phase-nav-btn ${isActive ? "active" : ""}" data-phase-id="${phase.id}" type="button">
          <span class="phase-nav-num">${phase.displayNumber}</span>
          <span class="phase-nav-info">
            <span class="phase-nav-title">${escapeHtml(phase.title)}</span>
            <span class="phase-nav-meta">
              <span>${escapeHtml(phase.durationLabel)} · ${phase.tasks.length} itens</span>
              ${vidCount > 0 ? `<span class="video-count-badge">▶ ${vidCount}</span>` : ""}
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

  function renderTaskRow(task, phasePrefix = "", allowVideos = true) {
    const videos = allowVideos ? getTaskVideos(task) : [];
    const count = videos.length;
    const rCls = respClass(task.responsible);
    const rLabel = normalizeResp(task.responsible);

    const watchBtn = allowVideos && count > 0
      ? `<button class="btn-watch-yt" data-action="watch" data-task-id="${task.id}" type="button">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
           ${count === 1 ? "Tutorial" : `${count} Tutoriais`}
         </button>`
      : (allowVideos && !state.consultantMode ? `<span class="badge-no-video">Tutorial em breve</span>` : "");

    const editBtn = allowVideos && state.consultantMode
      ? `<button class="btn-edit-yt" data-action="edit" data-task-id="${task.id}" type="button">
           ${count > 0 ? `Gerenciar (${count})` : "+ Vincular YT"}
         </button>`
      : "";

    return `
      <div class="task-row ${allowVideos ? "" : "no-video-col"}">
        <div class="task-routine ${task.routine ? "" : "empty"}" title="${task.routine ? "Rotina WinThor " + escapeHtml(task.routine) : "Atividade"}">
          ${task.routine ? `Rot. ${escapeHtml(task.routine)}` : "Atividade"}
        </div>
        <div class="task-main">
          <div class="task-main-title">${phasePrefix ? `<span style="color:#009EC2;margin-right:6px;">[${escapeHtml(phasePrefix)}]</span>` : ""}${escapeHtml(task.title)}</div>
          ${task.description ? `<div class="task-main-desc">${escapeHtml(task.description)}</div>` : ""}
        </div>
        <div>
          <span class="task-resp-badge resp-${rCls}">${escapeHtml(rLabel)}</span>
        </div>
        ${allowVideos ? `<div class="task-actions">${watchBtn}${editBtn}</div>` : ""}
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
                 ${matches.map(({ phase, task }) => renderTaskRow(task, `Etapa ${phase.displayNumber}`, isVideoEnabledForTask(phase.number, task))).join("")}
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

    elPhaseDetail.innerHTML = `
      <div class="detail-hero">
        <div class="detail-top-badges">
          <span class="badge-step">Etapa ${phase.displayNumber} de ${activePhases.length}</span>
          <span class="badge-duration">⏱ Tempo Médio: ${escapeHtml(phase.durationLabel)}</span>
          <span class="legend-pill pill-${rCls}">Responsável: ${escapeHtml(normalizeResp(phase.responsible))}</span>
        </div>
        <h3 class="detail-title">${escapeHtml(phase.title)}</h3>
        <p class="detail-objective">${escapeHtml(phase.objective || phase.summary)}</p>
      </div>
      <div class="tasks-container">
        ${groups.length === 0
          ? `<div class="empty-state">Nenhuma atividade corresponde aos filtros selecionados nesta etapa.</div>`
          : groups.map((g) => `
              <div class="group-block">
                <div class="group-header">
                  <span>${escapeHtml(g.name)}</span>
                  <span class="group-count">${g.items.length} ${g.items.length === 1 ? "item" : "itens"}</span>
                </div>
                ${g.items.map((t) => renderTaskRow(t, "", isVideoEnabledForTask(phase.number, t))).join("")}
              </div>
            `).join("")
        }
      </div>
    `;

    bindTaskActionButtons();
  }

  function bindTaskActionButtons() {
    elPhaseDetail.querySelectorAll('[data-action="watch"]').forEach((btn) => {
      btn.addEventListener("click", () => openVideoModal(btn.dataset.taskId, 0));
    });
    elPhaseDetail.querySelectorAll('[data-action="edit"]').forEach((btn) => {
      btn.addEventListener("click", () => openEditModal(btn.dataset.taskId));
    });
  }

  function renderAll() {
    const activePhases = getActivePhases();
    if (!activePhases.some((p) => p.id === state.activePhaseId)) {
      state.activePhaseId = activePhases[0].id;
    }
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
      if (!state.consultantUnlocked) {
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
      elVideoPlaylistBar.innerHTML = videos.map((v, idx) => `
        <button class="playlist-pill ${idx === state.activeVideoIndex ? "active" : ""}" data-vid-idx="${idx}" type="button" title="${escapeHtml(v.title || `Vídeo ${idx + 1}`)}">
          ▶ ${idx + 1}. ${escapeHtml(v.title || `Tutorial ${idx + 1}`)}
        </button>
      `).join("");

      elVideoPlaylistBar.querySelectorAll(".playlist-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          openVideoModal(taskId, Number(pill.dataset.vidIdx));
        });
      });
    } else {
      elVideoPlaylistBar.classList.add("hidden");
      elVideoPlaylistBar.innerHTML = "";
    }

    if (ytId) {
      elVideoIframe.src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`;
    } else {
      elVideoIframe.src = "";
      window.open(currentVideo.url, "_blank", "noopener,noreferrer");
      return;
    }

    elVideoModal.classList.remove("hidden");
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

    const goLivePhase = activePhases.find((p) => p.number === 12);
    const daysUntilGoLive = goLivePhase ? goLivePhase.calcEndDay : totalDays;
    const goLiveDate = new Date(today);
    goLiveDate.setDate(goLiveDate.getDate() + daysUntilGoLive);
    const goLiveStr = goLiveDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });

    const scopeLabel = state.includeTreino2
      ? "Treinamento Essencial 1 + Essencial 2"
      : "Treinamento Essencial 1 (Sem Essencial 2)";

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
      grid-template-columns: repeat(4, 1fr);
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
        <div class="rpt-kpi-card highlight">
          <span class="rpt-kpi-label">Go-Live Estimado</span>
          <span class="rpt-kpi-val">${goLiveStr}</span>
          <span class="rpt-kpi-sub">Iniciando em ${todayStr}</span>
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
    elChkTreino2.addEventListener("change", (e) => {
      state.includeTreino2 = e.target.checked;
      renderAll();
      showToast(state.includeTreino2
        ? "Treinamento Essencial 2 (+ Replicação) incluído no cronograma."
        : "Treinamento Essencial 2 (+ Replicação) removido — dias recalculados.");
    });
  }

  elAuthForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (elInputPassword.value === CONSULTANT_PASS) {
      state.consultantUnlocked = true;
      state.consultantMode = true;
      elBtnConsultant.classList.remove("hidden");
      elBtnConsultant.classList.add("active");
      elConsultantBar.classList.remove("hidden");
      closeAuthModal();
      renderAll();
      showToast("Modo Consultor desbloqueado com sucesso!");
    } else {
      elAuthError.classList.remove("hidden");
      elInputPassword.select();
    }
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

  // Initial render & route check
  renderAll();
  checkConsultantRoute();
})();
