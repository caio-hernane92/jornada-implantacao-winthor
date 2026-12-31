(() => {
  const MONTHS_PT = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];
  const WEEKDAYS_SHORT = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

  const now = new Date();
  const state = {
    year: now.getFullYear(),
    month: now.getMonth(),
    selectedDate: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    clientId: null,
    clientData: null, // { client, segmento, unidade, proposta, coord_totvs, coord_cliente }
    gpClients: [],
    entriesByDate: new Map(),
    docs: [],
    periodTipo: "mensal",
    dbMissing: false
  };

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function esc(v) {
    return String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseMin(hhmm) {
    if (!hhmm || !String(hhmm).includes(":")) return 0;
    const [h, m] = String(hhmm).split(":").map(Number);
    return (h || 0) * 60 + (m || 0);
  }

  function fmtMin(mins) {
    const safe = Math.max(0, Math.round(mins || 0));
    return `${pad(Math.floor(safe / 60))}:${pad(safe % 60)}h`;
  }

  function calcNetMinutes(entrada, almoco, saida) {
    return parseMin(saida) - parseMin(entrada) - parseMin(almoco);
  }

  function fmtDateBR(iso) {
    if (!iso) return "";
    const parts = String(iso).slice(0, 10).split("-");
    if (parts.length !== 3) return String(iso);
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function todayBR() {
    const d = new Date();
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  }

  function toIso(d) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function getMondayOfWeek(iso) {
    const d = new Date(`${iso}T12:00:00`);
    const day = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - day);
    return d;
  }

  function getWeekRange(iso) {
    const mon = getMondayOfWeek(iso);
    const sun = new Date(mon);
    sun.setDate(mon.getDate() + 6);
    return { start: toIso(mon), end: toIso(sun) };
  }

  function getMonthRange(year, month) {
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    return { start: toIso(first), end: toIso(last) };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 3400);
  }

  function isAuthorized() {
    if (!window.JWAuth || !window.JWAuth.isLoggedIn()) return false;
    return window.JWAuth.isGp() || window.JWAuth.isConsultant();
  }

  function showDbNotice(msg) {
    const el = document.getElementById("osDbNotice");
    if (!el) return;
    if (!msg) {
      el.classList.add("hidden");
      el.innerHTML = "";
      return;
    }
    el.classList.remove("hidden");
    el.innerHTML = msg;
  }

  function getPeriodEntries(tipo) {
    let start = state.selectedDate;
    let end = state.selectedDate;
    let label = `Dia ${fmtDateBR(state.selectedDate)}`;

    if (tipo === "semanal") {
      const wk = getWeekRange(state.selectedDate);
      start = wk.start;
      end = wk.end;
      label = `Semana ${fmtDateBR(start)} a ${fmtDateBR(end)}`;
    } else if (tipo === "mensal") {
      const mo = getMonthRange(state.year, state.month);
      start = mo.start;
      end = mo.end;
      label = `${MONTHS_PT[state.month]} / ${state.year}`;
    }

    const items = [];
    for (const [dt, entry] of state.entriesByDate.entries()) {
      if (dt >= start && dt <= end) items.push(entry);
    }
    items.sort((a, b) => a.entry_date.localeCompare(b.entry_date));
    const totalMinutes = items.reduce((acc, r) => acc + Math.max(0, Number(r.minutos_trabalhados || 0)), 0);
    return { tipo, start, end, label, items, totalMinutes };
  }

  function getMonthEntries() {
    return getPeriodEntries("mensal").items;
  }

  function updateCalcBadge() {
    const ent = document.getElementById("osInpEntrada").value;
    const alm = document.getElementById("osInpAlmoco").value || "01:00";
    const sai = document.getElementById("osInpSaida").value;
    const net = calcNetMinutes(ent, alm, sai);
    const badge = document.getElementById("osCalcBadge");
    const warn = document.getElementById("osTimeWarn");

    if (net <= 0) {
      badge.textContent = "00:00h";
      badge.classList.add("is-invalid");
      warn.classList.remove("hidden");
    } else {
      badge.textContent = fmtMin(net);
      badge.classList.remove("is-invalid");
      warn.classList.add("hidden");
    }
    return net;
  }

  function renderClientHeader() {
    const isGp = window.JWAuth.isGp();
    document.getElementById("osRoleEyebrow").textContent = isGp
      ? "VISÃO DO GERENTE DE PROJETOS (GP)"
      : "VISÃO DO CONSULTOR DO PROJETO";

    const sel = document.getElementById("osClientSelect");
    const titleEl = document.getElementById("osClientTitle");
    const codePill = document.getElementById("osClientCodePill");
    const metaEl = document.getElementById("osClientMeta");

    const cl = state.clientData ? state.clientData.client : null;
    const rejectedDocs = (state.docs || []).filter((d) => d.status === "recusada");
    let rejBanner = document.getElementById("osRejectedBanner");
    if (rejectedDocs.length > 0) {
      if (!rejBanner) {
        rejBanner = document.createElement("div");
        rejBanner.id = "osRejectedBanner";
        rejBanner.style.cssText = "margin:12px 0 0;padding:12px 14px;border-radius:10px;border:1px solid #FCA5A5;background:#FEF2F2;color:#991B1B;font-size:13px;line-height:1.45;";
        if (metaEl && metaEl.parentElement) metaEl.parentElement.appendChild(rejBanner);
      }
      rejBanner.innerHTML = `
        <strong>⚠ Atenção: ${rejectedDocs.length} O.S. recusada(s) pelo GP aguardando ajuste</strong>
        <ul style="margin:6px 0 0;padding-left:18px;">
          ${rejectedDocs.map((d) => `
            <li>
              <strong>${esc(d.os_number || "O.S.")}</strong> (${esc(d.periodo_label || "")}) —
              <em>${esc(d.recusa_motivo || "Sem motivo informado")}</em>
              ${d.recusada_por_name ? ` <span style="font-size:12px;color:#7F1D1D;">· por ${esc(d.recusada_por_name)}</span>` : ""}
            </li>
          `).join("")}
        </ul>
        <small style="display:block;margin-top:6px;color:#7F1D1D;">Edite os apontamentos do período no calendário abaixo e clique em <strong>Gerar O.S.</strong> para reemitir.</small>
      `;
    } else if (rejBanner) {
      rejBanner.remove();
    }
    if ((isGp && state.gpClients.length > 0) || state.gpClients.length > 1) {
      sel.classList.remove("hidden");
      titleEl.classList.add("hidden");
      sel.innerHTML = state.gpClients.map((c) => `
        <option value="${c.id}" ${c.id === state.clientId ? "selected" : ""}>
          ${esc(c.company_name)}${c.project_code ? ` (${esc(c.project_code)})` : ""}
        </option>
      `).join("");
    } else {
      sel.classList.add("hidden");
      titleEl.classList.remove("hidden");
      titleEl.textContent = cl ? cl.company_name : "Nenhum cliente vinculado";
    }

    if (cl && cl.project_code && !isGp && state.gpClients.length <= 1) {
      codePill.textContent = cl.project_code;
      codePill.classList.remove("hidden");
    } else {
      codePill.classList.add("hidden");
    }

    if (cl) {
      const codCli = state.clientData.codigo_cliente || cl.codigo_cliente || "—";
      const codProj = state.clientData.codigo_projeto || cl.project_code || "—";
      const prop = state.clientData.proposta || "—";
      const cons = cl.consultor_implantacao || "—";
      const coordCli = state.clientData.coord_cliente || "—";
      metaEl.innerHTML = `
        <span>Segmento: <strong>${esc(state.clientData.segmento)}</strong></span>
        <span>·</span>
        <span>Unidade: <strong>${esc(state.clientData.unidade)}</strong></span>
        <span>·</span>
        <span>Cód. Cliente: <strong>${esc(codCli)}</strong></span>
        <span>·</span>
        <span>Cód. Projeto: <strong>${esc(codProj)}</strong></span>
        <span>·</span>
        <span>Proposta: <strong>${esc(prop)}</strong></span>
        <span>·</span>
        <span>Consultor: <strong>${esc(cons)}</strong></span>
        <span>·</span>
        <span>GP Cliente: <strong>${esc(coordCli)}</strong></span>
      `;
    } else {
      metaEl.innerHTML = "";
    }
  }

  function renderKpis() {
    const list = getMonthEntries();
    const totalMins = list.reduce((acc, r) => acc + Math.max(0, Number(r.minutos_trabalhados || 0)), 0);
    document.getElementById("osKpiDays").textContent = list.length;
    document.getElementById("osKpiHours").textContent = fmtMin(totalMins);
    document.getElementById("osKpiDocs").textContent = state.docs.length;
  }

  function renderCalendar() {
    document.getElementById("osMonthTitle").textContent = `${MONTHS_PT[state.month]} ${state.year}`;
    const grid = document.getElementById("osCalendarGrid");
    const first = new Date(state.year, state.month, 1);
    const startOffset = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(state.year, state.month + 1, 0).getDate();

    let html = "";
    for (let i = 0; i < startOffset; i++) {
      html += `<div class="os-cal-empty"></div>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${state.year}-${pad(state.month + 1)}-${pad(d)}`;
      const entry = state.entriesByDate.get(iso);
      const isSel = iso === state.selectedDate;
      const hrs = entry ? fmtMin(entry.minutos_trabalhados) : "";
      html += `
        <button type="button" class="os-cal-day ${isSel ? "is-selected" : ""} ${entry ? "has-entry" : ""}" data-cal-date="${iso}">
          <div class="os-cal-day-top">
            <span class="os-cal-day-num">${d}</span>
            ${entry ? `<span class="os-cal-hrs">${hrs}</span>` : ""}
          </div>
          <span class="os-cal-day-desc">${entry ? esc(entry.descricao) : ""}</span>
        </button>
      `;
    }
    grid.innerHTML = html;
    grid.querySelectorAll("[data-cal-date]").forEach((btn) => {
      btn.addEventListener("click", () => loadDayIntoForm(btn.dataset.calDate));
    });
  }

  function renderReplicateDays() {
    const container = document.getElementById("osReplicateDays");
    const mon = getMondayOfWeek(state.selectedDate);
    container.innerHTML = WEEKDAYS_SHORT.map((lbl, idx) => {
      const d = new Date(mon);
      d.setDate(mon.getDate() + idx);
      const iso = toIso(d);
      const isCurrent = iso === state.selectedDate;
      const checked = !isCurrent && idx < 5;
      return `
        <label class="os-rep-chip ${isCurrent ? "is-current" : ""}">
          <input type="checkbox" data-rep-date="${iso}" ${isCurrent ? "disabled" : (checked ? "checked" : "")} />
          <span>${lbl} ${pad(d.getDate())}</span>
        </label>
      `;
    }).join("");
  }

  function loadDayIntoForm(iso) {
    state.selectedDate = iso;
    document.getElementById("osSelectedDateLabel").textContent = fmtDateBR(iso);
    const existing = state.entriesByDate.get(iso);
    if (existing) {
      document.getElementById("osInpEntrada").value = existing.hora_entrada || "08:00";
      document.getElementById("osInpAlmoco").value = existing.hora_almoco || "01:00";
      document.getElementById("osInpSaida").value = existing.hora_saida || "17:00";
      document.getElementById("osInpDesc").value = existing.descricao || "";
    } else {
      document.getElementById("osInpEntrada").value = "08:00";
      document.getElementById("osInpAlmoco").value = "01:00";
      document.getElementById("osInpSaida").value = "17:00";
      document.getElementById("osInpDesc").value = "";
    }
    updateCalcBadge();
    renderReplicateDays();
    renderCalendar();
  }

  function renderSummary() {
    const list = getMonthEntries();
    document.getElementById("osSummaryCount").textContent = `${list.length} ${list.length === 1 ? "registro" : "registros"}`;
    const tbody = document.getElementById("osSummaryTbody");
    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="os-empty-cell">Nenhum apontamento lançado neste mês. Clique em um dia no calendário para começar.</td></tr>`;
      return;
    }
    const isGp = window.JWAuth.isGp();
    tbody.innerHTML = list.map((r) => `
      <tr>
        <td class="os-td-nowrap"><strong>${fmtDateBR(r.entry_date)}</strong></td>
        <td class="os-td-nowrap">${esc(r.hora_entrada)}</td>
        <td class="os-td-nowrap">${esc(r.hora_almoco)}</td>
        <td class="os-td-nowrap">${esc(r.hora_saida)}</td>
        <td class="os-td-nowrap os-td-hours">${fmtMin(r.minutos_trabalhados)}</td>
        <td>${esc(r.descricao)}</td>
        <td class="os-td-nowrap">
          <button type="button" class="os-link-btn" data-edit-day="${r.entry_date}">Editar</button>
          ${isGp ? `<button type="button" class="os-link-btn is-danger" data-del-day="${r.entry_date}">Excluir</button>` : ""}
        </td>
      </tr>
    `).join("");

    tbody.querySelectorAll("[data-edit-day]").forEach((b) => {
      b.addEventListener("click", () => {
        loadDayIntoForm(b.dataset.editDay);
        document.getElementById("osInpDesc").focus();
      });
    });
    tbody.querySelectorAll("[data-del-day]").forEach((b) => {
      b.addEventListener("click", () => deleteEntry(b.dataset.delDay));
    });
  }

  function renderHistory() {
    const container = document.getElementById("osHistoryList");
    if (state.docs.length === 0) {
      container.innerHTML = `<div class="empty-state">Nenhuma Ordem de Serviço gerada ainda para este cliente.</div>`;
      return;
    }
    container.innerHTML = state.docs.map((doc) => {
      const tipoLabel = doc.periodo_tipo === "diario"
        ? "Diário"
        : (doc.periodo_tipo === "semanal"
            ? "Semanal"
            : (doc.periodo_tipo === "intervalo" ? "Intervalo" : "Mensal"));
      return `
        <div class="os-history-item">
          <div class="os-history-info">
            <div class="os-history-title-row">
              <strong>${esc(doc.os_number || "O.S.")}</strong>
              <span class="gp-scope-pill">${tipoLabel}</span>
              <span class="gp-code-pill">${esc(doc.periodo_label)}</span>
            </div>
            <div class="os-history-meta">
              <span><strong>${doc.total_dias}</strong> ${doc.total_dias === 1 ? "dia" : "dias"} · <strong>${fmtMin(doc.total_minutos)}</strong></span>
              <span>·</span>
              <span>Aprovador: <strong>${esc(doc.aprovador_nome)}${doc.aprovador_funcao ? ` — ${esc(doc.aprovador_funcao)}` : ""}</strong></span>
              <span>·</span>
              <span>Emitida em ${fmtDateBR(doc.data_geracao)} por ${esc(doc.generated_by_name || "Consultor")}</span>
            </div>
          </div>
          <div class="os-history-actions">
            <button type="button" class="btn-primary-sm" data-view-doc="${doc.id}">Visualizar / PDF</button>
            <button type="button" class="btn-remove-item" data-del-doc="${doc.id}">Excluir</button>
          </div>
        </div>
      `;
    }).join("");

    container.querySelectorAll("[data-view-doc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const doc = state.docs.find((d) => d.id === btn.dataset.viewDoc);
        if (doc) openOsPreviewOverlay(doc);
      });
    });
    container.querySelectorAll("[data-del-doc]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!window.confirm("Deseja remover esta Ordem de Serviço do histórico?")) return;
        try {
          await window.JWAuth.rpc("jw_os_delete_doc", {
            p_token: window.JWAuth.getToken(),
            p_doc_id: btn.dataset.delDoc
          });
          showToast("O.S. removida do histórico.");
          await loadDocs();
        } catch (err) {
          showToast(err.message || "Erro ao excluir O.S.");
        }
      });
    });
  }

  function renderAll() {
    renderClientHeader();
    renderKpis();
    renderCalendar();
    renderReplicateDays();
    renderSummary();
    renderHistory();
  }

  // =========================================================
  // CARREGAMENTO DE DADOS (SUPABASE)
  // =========================================================
  async function loadClientData() {
    if (!state.clientId) return;
    try {
      const res = await window.JWAuth.rpc("jw_os_get_client_data", {
        p_token: window.JWAuth.getToken(),
        p_client_id: state.clientId
      });
      state.clientData = res;
      state.dbMissing = false;
      showDbNotice("");
    } catch (err) {
      const msg = String(err.message || "");
      if (msg.toLowerCase().includes("could not find the function") || msg.toLowerCase().includes("does not exist")) {
        state.dbMissing = true;
        showDbNotice(
          `<strong>Atenção:</strong> As tabelas/RPCs de Ordem de Serviço ainda não foram criadas no Supabase. Execute o arquivo <code>supabase/migrations/20261228_os_apontamentos.sql</code> no SQL Editor do Supabase e recarregue esta página.`
        );
      } else {
        showToast(msg);
      }
      // Fallback visual usando dados de jornada se existir
      try {
        const j = await window.JWAuth.rpc("jw_get_client_journey", {
          p_token: window.JWAuth.getToken(),
          p_client_id: state.clientId
        });
        if (j && j.client) {
          state.clientData = {
            client: j.client,
            segmento: "Distribuição e Varejo",
            unidade: "TOTVS Oeste",
            proposta: "",
            coord_totvs: "TOTVS Oeste",
            coord_cliente: j.client.gerente_projeto_cliente || j.client.proprietario || j.client.contact_name || ""
          };
        }
      } catch {
        // ignore
      }
    }
  }

  async function loadEntries() {
    state.entriesByDate.clear();
    if (!state.clientId || state.dbMissing) return;
    // Busca mês anterior + atual + próximo para replicação semanal entre viradas de mês
    const start = new Date(state.year, state.month - 1, 20);
    const end = new Date(state.year, state.month + 1, 10);
    try {
      const res = await window.JWAuth.rpc("jw_os_list_entries", {
        p_token: window.JWAuth.getToken(),
        p_client_id: state.clientId,
        p_start_date: toIso(start),
        p_end_date: toIso(end)
      });
      if (Array.isArray(res)) {
        res.forEach((r) => state.entriesByDate.set(String(r.entry_date).slice(0, 10), r));
      }
    } catch {
      // ignore if migration pending
    }
  }

  async function loadDocs() {
    state.docs = [];
    if (!state.clientId || state.dbMissing) return;
    try {
      const res = await window.JWAuth.rpc("jw_os_list_docs", {
        p_token: window.JWAuth.getToken(),
        p_client_id: state.clientId
      });
      state.docs = Array.isArray(res) ? res : [];
    } catch {
      state.docs = [];
    }
  }

  async function bootAuthorized() {
    const isGp = window.JWAuth.isGp();
    try {
      const list = await window.JWAuth.rpc("jw_os_list_my_clients", {
        p_token: window.JWAuth.getToken()
      });
      state.gpClients = Array.isArray(list) ? list : [];
    } catch {
      state.gpClients = isGp ? await window.JWAuth.listClientsForGp() : [];
    }

    const savedId = window.JWAuth.getSelectedClientId();
    if (savedId && state.gpClients.some((c) => c.id === savedId)) {
      state.clientId = savedId;
    } else if (state.gpClients.length > 0) {
      state.clientId = state.gpClients[0].id;
      if (isGp) window.JWAuth.setSelectedClientId(state.clientId);
    } else if (!isGp) {
      const acc = window.JWAuth.getAccount();
      state.clientId = acc ? acc.client_id : null;
    }

    await loadClientData();
    await Promise.all([loadEntries(), loadDocs()]);
    loadDayIntoForm(state.selectedDate);
    renderAll();
  }

  function syncAccessGate() {
    const allowed = isAuthorized();
    document.getElementById("osAccessGate").classList.toggle("hidden", allowed);
    document.getElementById("osMainSection").classList.toggle("hidden", !allowed);
    document.getElementById("osHeroActions").classList.toggle("hidden", !allowed);
    if (allowed) bootAuthorized();
  }

  // =========================================================
  // SALVAR / REPLICAR / EXCLUIR APONTAMENTOS
  // =========================================================
  async function saveEntriesBatch(entries, okMsg) {
    if (state.dbMissing) {
      showToast("Execute a migration SQL de O.S. no Supabase primeiro.");
      return false;
    }
    try {
      await window.JWAuth.rpc("jw_os_save_entries", {
        p_token: window.JWAuth.getToken(),
        p_client_id: state.clientId,
        p_entries: entries
      });
      await loadEntries();
      renderAll();
      showToast(okMsg);
      return true;
    } catch (err) {
      showToast(err.message || "Erro ao salvar apontamento.");
      return false;
    }
  }

  async function deleteEntry(dateIso) {
    if (state.dbMissing) return;
    if (!state.entriesByDate.has(dateIso)) {
      loadDayIntoForm(dateIso);
      return;
    }
    try {
      await window.JWAuth.rpc("jw_os_delete_entry", {
        p_token: window.JWAuth.getToken(),
        p_client_id: state.clientId,
        p_entry_date: dateIso
      });
      state.entriesByDate.delete(dateIso);
      loadDayIntoForm(state.selectedDate);
      renderAll();
      showToast("Apontamento removido.");
    } catch (err) {
      showToast(err.message || "Erro ao excluir apontamento.");
    }
  }

  // =========================================================
  // MODAL DE GERAÇÃO + DOCUMENTO A4 (MODELO TOTVS MIT)
  // =========================================================
  function getModalPeriodRange() {
    const tipo = state.periodTipo;
    if (tipo === "mensal") {
      const val = (document.getElementById("osPeriodMonth").value || "").trim();
      const [yStr, mStr] = val.split("-");
      const y = Number(yStr) || state.year;
      const m = Number(mStr) ? Number(mStr) - 1 : state.month;
      const mo = getMonthRange(y, m);
      return { tipo, start: mo.start, end: mo.end, label: `${MONTHS_PT[m]} / ${y}` };
    }
    if (tipo === "semanal") {
      const dayVal = document.getElementById("osPeriodWeekDate").value || state.selectedDate;
      const wk = getWeekRange(dayVal);
      return { tipo, start: wk.start, end: wk.end, label: `Semana ${fmtDateBR(wk.start)} a ${fmtDateBR(wk.end)}` };
    }
    if (tipo === "intervalo") {
      const start = document.getElementById("osPeriodStart").value || state.selectedDate;
      const end = document.getElementById("osPeriodEnd").value || start;
      return {
        tipo,
        start,
        end,
        label: `Período ${fmtDateBR(start)} a ${fmtDateBR(end)}`,
        invalid: start > end
      };
    }
    const dayVal = document.getElementById("osPeriodDay").value || state.selectedDate;
    return { tipo: "diario", start: dayVal, end: dayVal, label: `Dia ${fmtDateBR(dayVal)}` };
  }

  function syncPeriodPickersVisibility() {
    document.getElementById("osPeriodPickerMensal").classList.toggle("hidden", state.periodTipo !== "mensal");
    document.getElementById("osPeriodPickerSemanal").classList.toggle("hidden", state.periodTipo !== "semanal");
    document.getElementById("osPeriodPickerDiario").classList.toggle("hidden", state.periodTipo !== "diario");
    document.getElementById("osPeriodPickerIntervalo").classList.toggle("hidden", state.periodTipo !== "intervalo");
  }

  async function fetchEntriesForRange(start, end) {
    if (!state.clientId || state.dbMissing) {
      const items = [];
      for (const [dt, entry] of state.entriesByDate.entries()) {
        if (dt >= start && dt <= end) items.push(entry);
      }
      items.sort((a, b) => a.entry_date.localeCompare(b.entry_date));
      return items;
    }
    const res = await window.JWAuth.rpc("jw_os_list_entries", {
      p_token: window.JWAuth.getToken(),
      p_client_id: state.clientId,
      p_start_date: start,
      p_end_date: end
    });
    return Array.isArray(res) ? res : [];
  }

  async function updatePeriodSummary() {
    const range = getModalPeriodRange();
    const box = document.getElementById("osPeriodSummaryBox");
    if (range.invalid) {
      box.innerHTML = `<strong style="color:#DC2626;">Intervalo inválido</strong><br/><span>A data inicial deve ser menor ou igual à data final.</span>`;
      return;
    }
    box.innerHTML = `<strong>${esc(range.label)}</strong><br/><span>Consultando apontamentos...</span>`;
    try {
      const items = await fetchEntriesForRange(range.start, range.end);
      const totalMinutes = items.reduce((acc, r) => acc + Math.max(0, Number(r.minutos_trabalhados || 0)), 0);
      box.innerHTML = `
        <strong>${esc(range.label)}</strong><br/>
        <span>${items.length} ${items.length === 1 ? "dia apontado" : "dias apontados"} · Total: <strong>${fmtMin(totalMinutes)}</strong></span>
      `;
    } catch {
      box.innerHTML = `<strong>${esc(range.label)}</strong><br/><span>Não foi possível consultar os apontamentos deste período.</span>`;
    }
  }

  function openGenerateModal() {
    if (!state.clientData || !state.clientData.client) {
      showToast("Selecione um cliente primeiro.");
      return;
    }
    document.getElementById("osModalToday").textContent = todayBR();
    document.getElementById("osGenError").classList.add("hidden");
    const mo = getMonthRange(state.year, state.month);
    document.getElementById("osPeriodMonth").value = `${state.year}-${pad(state.month + 1)}`;
    document.getElementById("osPeriodWeekDate").value = state.selectedDate;
    document.getElementById("osPeriodDay").value = state.selectedDate;
    document.getElementById("osPeriodStart").value = mo.start;
    document.getElementById("osPeriodEnd").value = state.selectedDate;
    syncPeriodPickersVisibility();

    const defaultApprover = state.clientData.coord_cliente || "";
    const inpName = document.getElementById("osInpApproverName");
    const inpRole = document.getElementById("osInpApproverRole");
    inpName.value = defaultApprover;
    inpRole.value = "Gerente de Projetos";

    document.getElementById("osGenerateModal").classList.remove("hidden");
    updatePeriodSummary();
    setTimeout(() => inpName.focus(), 40);
  }

  function buildOsPdfHtml(doc) {
    const h = doc.header_snapshot || {};
    const rows = Array.isArray(doc.entries_snapshot) ? doc.entries_snapshot : [];
    const totalMins = Number(doc.total_minutos || 0);
    const aprovador = `${doc.aprovador_nome || ""}${doc.aprovador_funcao ? " — " + doc.aprovador_funcao : ""}`;
    const dataGen = fmtDateBR(doc.data_geracao || toIso(new Date()));
    const logoUrl = new URL("assets/logo-totvs-oeste-dark.png?v=1", window.location.href).href;

    const gridRows = rows.length === 0
      ? `<tr><td colspan="6" style="text-align:center;color:#6B7280;padding:16px;">Nenhum apontamento neste período.</td></tr>`
      : rows.map((r) => `
          <tr>
            <td style="text-align:center;white-space:nowrap;">${fmtDateBR(r.entry_date)}</td>
            <td style="text-align:center;white-space:nowrap;">${esc(r.hora_entrada)}</td>
            <td style="text-align:center;white-space:nowrap;">${esc(r.hora_almoco)}</td>
            <td style="text-align:center;white-space:nowrap;">${esc(r.hora_saida)}</td>
            <td style="text-align:center;font-weight:700;white-space:nowrap;">${fmtMin(r.minutos_trabalhados)}</td>
            <td>${esc(r.descricao)}</td>
          </tr>
        `).join("");

    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<title>${esc(doc.os_number || "Ordem de Serviço")} — ${esc(h.nome_cliente || "")}</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 20px; background: #1E293B; font-family: Arial, Helvetica, sans-serif; color: #1F2937; }
  .sheet {
    width: 100%;
    max-width: 210mm;
    min-height: 297mm;
    margin: 0 auto;
    padding: 15mm 14mm 13mm;
    background: #FFFFFF;
    box-shadow: 0 10px 32px rgba(0, 0, 0, 0.35);
    display: flex;
    flex-direction: column;
  }
  .top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
  .title { font-size: 24pt; font-weight: 800; color: #374151; letter-spacing: 0.02em; }
  .title span { color: #00B5D8; }
  .intro { margin: 0 0 14px; font-size: 9.5pt; line-height: 1.5; color: #1F2937; }
  .heading { color: #00B5D8; font-size: 13pt; font-weight: 700; margin: 14px 0 6px; }
  table { width: 100%; border-collapse: collapse; border: 1.5px solid #9333EA; font-size: 9pt; }
  th, td { border: 1px solid #9333EA; padding: 5px 7px; vertical-align: middle; }
  .band { background: #F3E8FF; height: 14px; }
  thead th { background: #F3E8FF; color: #374151; font-weight: 700; text-align: center; }
  .grid td { vertical-align: top; font-size: 8.6pt; line-height: 1.38; }
  tfoot td { background: #FAF5FF; font-weight: 700; }
  .legal { margin: 14px 0 20px; font-size: 8.4pt; font-style: italic; line-height: 1.48; color: #1F2937; }
  .spacer { flex: 1; }
  .footer { display: flex; align-items: center; justify-content: space-between; padding-top: 8px; }
  .footer-copy { font-size: 7.5pt; color: #6B7280; }
  .pub-badge { padding: 3px 14px; border: 1.5px solid #67E8F9; border-radius: 999px; color: #0891B2; font-weight: 700; font-size: 8pt; letter-spacing: 0.05em; }
  @media print {
    body { padding: 0; background: #FFFFFF; }
    .sheet { box-shadow: none; width: auto; min-height: 297mm; padding: 14mm 14mm 12mm; }
    @page { size: A4 portrait; margin: 0; }
  }
</style>
</head>
<body>
  <div class="sheet">
    <div class="top">
      <div class="title">ORDEM DE <span>SERVIÇO</span></div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span style="font-size:9.5pt;font-weight:700;color:#111827;white-space:nowrap;">${esc(doc.os_number ? doc.os_number + " · 1" : "1")}</span>
        <img src="${esc(logoUrl)}" alt="TOTVS Oeste" style="height:28px;width:auto;display:block;" />
      </div>
    </div>

    <p class="intro">
      Este documento é parte integrante da Metodologia de Projetos TOTVS (MIT), cuja abordagem é estruturada para guiar a implementação do software, garantindo qualidade, padronização e redução de riscos.
    </p>

    <div class="heading">Ambientação</div>
    <table>
      <tr><td colspan="2" class="band"></td></tr>
      <tr>
        <td style="width:62%;"><strong>Nome do cliente:</strong> ${esc(h.nome_cliente || "")}</td>
        <td style="width:38%;"><strong>Código de cliente:</strong> ${esc(h.cod_cliente || "")}</td>
      </tr>
      <tr>
        <td><strong>Nome do projeto:</strong> ${esc(h.nome_projeto || "")}</td>
        <td><strong>Código do projeto:</strong> ${esc(h.cod_projeto || "")}</td>
      </tr>
      <tr>
        <td><strong>Segmento cliente:</strong> ${esc(h.segmento || "Distribuição e Varejo")}</td>
        <td><strong>Unidade TOTVS:</strong> ${esc(h.unidade || "TOTVS Oeste")}</td>
      </tr>
      <tr>
        <td><strong>Data:</strong> ${esc(h.data || dataGen)}</td>
        <td><strong>Proposta comercial:</strong> ${esc(h.proposta || "")}</td>
      </tr>
      <tr>
        <td colspan="2"><strong>Gerente/Coordenador TOTVS:</strong> ${esc(h.coord_totvs || "")}</td>
      </tr>
      <tr>
        <td colspan="2"><strong>Gerente/Coordenador cliente:</strong> ${esc(h.coord_cliente || "")}</td>
      </tr>
    </table>

    <div class="heading">Atividades Realizadas — ${esc(doc.periodo_label || "")}</div>
    <table class="grid">
      <thead>
        <tr>
          <th style="width:12%;">Data</th>
          <th style="width:9%;">Entrada</th>
          <th style="width:9%;">Almoço</th>
          <th style="width:9%;">Saída</th>
          <th style="width:11%;">Horas Trab.</th>
          <th style="width:50%;text-align:left;">Descrição da Atividade</th>
        </tr>
      </thead>
      <tbody>${gridRows}</tbody>
      <tfoot>
        <tr>
          <td colspan="4" style="text-align:right;">TOTAL DE HORAS TRABALHADAS (${rows.length} ${rows.length === 1 ? "dia" : "dias"}):</td>
          <td style="text-align:center;color:#0891B2;">${fmtMin(totalMins)}</td>
          <td></td>
        </tr>
      </tfoot>
    </table>

    <div class="spacer"></div>

    <div class="heading">Aceite</div>
    <table>
      <thead>
        <tr>
          <th style="width:52%;">Aprovado por</th>
          <th style="width:30%;">Assinatura</th>
          <th style="width:18%;">Data</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="height:32px;font-weight:700;">${esc(aprovador)}</td>
          <td style="text-align:center;font-weight:700;color:#0891B2;">Eletronica</td>
          <td style="text-align:center;font-weight:700;">${dataGen}</td>
        </tr>
      </tbody>
    </table>

    <p class="legal">
      Aviso Legal: Este documento compõe a Metodologia de Projetos TOTVS e deverá ser assinado pelo cliente durante a evolução do projeto. Até a formalização da assinatura ou configuração do aceite tácito, eventual ausência de manifestação poderá impactar o cronograma e as próximas etapas da implantação. A ausência de manifestação em até 20 (vinte) dias corridos contados do envio deste documento será considerada aceite tácito.
    </p>

    <div class="footer">
      <span class="footer-copy">Este documento é propriedade da TOTVS. Todos os direitos reservados. ©</span>
      <span class="pub-badge">USO PÚBLICO</span>
    </div>
  </div>
</body>
</html>`;
  }

  function openOsPreviewOverlay(doc) {
    const overlay = document.getElementById("osPdfPreviewOverlay");
    const frame = document.getElementById("osPdfPreviewFrame");
    const sub = document.getElementById("osPdfSubtitle");
    sub.textContent = `${doc.os_number || "Prévia"} · ${doc.periodo_label || ""} · ${fmtMin(doc.total_minutos || 0)}`;
    frame.srcdoc = buildOsPdfHtml(doc);
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeOsPreviewOverlay() {
    document.getElementById("osPdfPreviewOverlay").classList.add("hidden");
    document.getElementById("osPdfPreviewFrame").srcdoc = "";
    document.body.style.overflow = "";
  }

  // =========================================================
  // EVENT BINDINGS
  // =========================================================
  function bindEvents() {
    document.getElementById("btnOsLogin").addEventListener("click", () => {
      window.JWAuth.openLoginModal(null, "Entre com sua conta de Consultor do Projeto ou GP para acessar a Ordem de Serviço.");
    });

    document.getElementById("osClientSelect").addEventListener("change", async (e) => {
      state.clientId = e.target.value;
      window.JWAuth.setSelectedClientId(state.clientId);
      await loadClientData();
      await Promise.all([loadEntries(), loadDocs()]);
      loadDayIntoForm(state.selectedDate);
      renderAll();
    });

    ["osInpEntrada", "osInpAlmoco", "osInpSaida"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updateCalcBadge);
    });

    document.getElementById("btnOsPrevMonth").addEventListener("click", async () => {
      if (state.month === 0) { state.month = 11; state.year--; } else state.month--;
      await loadEntries();
      loadDayIntoForm(`${state.year}-${pad(state.month + 1)}-01`);
      renderAll();
    });

    document.getElementById("btnOsNextMonth").addEventListener("click", async () => {
      if (state.month === 11) { state.month = 0; state.year++; } else state.month++;
      await loadEntries();
      loadDayIntoForm(`${state.year}-${pad(state.month + 1)}-01`);
      renderAll();
    });

    document.getElementById("btnOsSaveDay").addEventListener("click", async () => {
      const net = updateCalcBadge();
      if (net <= 0) { showToast("Verifique os horários informados."); return; }
      const desc = document.getElementById("osInpDesc").value.trim();
      if (!desc) { showToast("Informe a descrição da atividade."); return; }
      await saveEntriesBatch([{
        entry_date: state.selectedDate,
        hora_entrada: document.getElementById("osInpEntrada").value,
        hora_almoco: document.getElementById("osInpAlmoco").value || "01:00",
        hora_saida: document.getElementById("osInpSaida").value,
        descricao: desc
      }], `Apontamento de ${fmtDateBR(state.selectedDate)} salvo (${fmtMin(net)})!`);
    });

    document.getElementById("btnOsClearDay").addEventListener("click", () => deleteEntry(state.selectedDate));

    document.getElementById("btnOsSelectWeekdays").addEventListener("click", () => {
      document.querySelectorAll("#osReplicateDays [data-rep-date]:not(:disabled)").forEach((chk) => {
        const dow = new Date(`${chk.dataset.repDate}T12:00:00`).getDay();
        chk.checked = dow >= 1 && dow <= 5;
      });
    });

    document.getElementById("btnOsReplicate").addEventListener("click", async () => {
      const net = updateCalcBadge();
      if (net <= 0) { showToast("Verifique os horários antes de replicar."); return; }
      const desc = document.getElementById("osInpDesc").value.trim();
      if (!desc) { showToast("Informe a descrição da atividade antes de replicar."); return; }
      const checked = Array.from(document.querySelectorAll("#osReplicateDays [data-rep-date]:checked")).map((c) => c.dataset.repDate);
      if (checked.length === 0) { showToast("Selecione ao menos um dia da semana."); return; }

      const base = {
        hora_entrada: document.getElementById("osInpEntrada").value,
        hora_almoco: document.getElementById("osInpAlmoco").value || "01:00",
        hora_saida: document.getElementById("osInpSaida").value,
        descricao: desc
      };
      const dates = [state.selectedDate, ...checked];
      const batch = dates.map((dt) => ({ entry_date: dt, ...base }));
      await saveEntriesBatch(batch, `Horários e descrição replicados para ${checked.length} dia(s) da semana!`);
    });

    document.getElementById("btnOsOpenGenerate").addEventListener("click", openGenerateModal);
    document.getElementById("btnOsOpenGenerateTop").addEventListener("click", openGenerateModal);
    document.getElementById("btnOsOpenGenerate2").addEventListener("click", openGenerateModal);
    document.getElementById("btnOsScrollHistory").addEventListener("click", () => {
      document.getElementById("osHistorySection").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("btnOsCloseGenModal").addEventListener("click", () => document.getElementById("osGenerateModal").classList.add("hidden"));
    document.getElementById("btnOsCancelGen").addEventListener("click", () => document.getElementById("osGenerateModal").classList.add("hidden"));
    document.getElementById("osGenerateModal").addEventListener("click", (e) => {
      if (e.target.id === "osGenerateModal") e.target.classList.add("hidden");
    });

    document.querySelectorAll(".os-period-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.periodTipo = btn.dataset.period;
        document.querySelectorAll(".os-period-btn").forEach((b) => b.classList.toggle("active", b === btn));
        syncPeriodPickersVisibility();
        updatePeriodSummary();
      });
    });

    ["osPeriodMonth", "osPeriodWeekDate", "osPeriodDay", "osPeriodStart", "osPeriodEnd"].forEach((id) => {
      document.getElementById(id).addEventListener("change", updatePeriodSummary);
    });

    document.getElementById("osGenerateForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("osGenError");
      const btn = document.getElementById("btnOsConfirmGen");
      errEl.classList.add("hidden");

      const aprovNome = document.getElementById("osInpApproverName").value.trim();
      const aprovFunc = document.getElementById("osInpApproverRole").value.trim();
      if (!aprovNome) {
        errEl.textContent = "Informe o nome da pessoa que vai aprovar a O.S.";
        errEl.classList.remove("hidden");
        return;
      }

      const range = getModalPeriodRange();
      if (range.invalid) {
        errEl.textContent = "A data inicial deve ser menor ou igual à data final.";
        errEl.classList.remove("hidden");
        return;
      }
      btn.disabled = true;
      btn.textContent = "Gerando...";

      let items = [];
      try {
        items = await fetchEntriesForRange(range.start, range.end);
      } catch (err) {
        errEl.textContent = err.message || "Erro ao consultar apontamentos do período.";
        errEl.classList.remove("hidden");
        btn.disabled = false;
        btn.textContent = "Gerar O.S. e Visualizar →";
        return;
      }

      if (items.length === 0) {
        errEl.textContent = `Não há apontamentos no período selecionado (${range.label}).`;
        errEl.classList.remove("hidden");
        btn.disabled = false;
        btn.textContent = "Gerar O.S. e Visualizar →";
        return;
      }

      const totalMinutes = items.reduce((acc, r) => acc + Math.max(0, Number(r.minutos_trabalhados || 0)), 0);
      const period = {
        tipo: range.tipo,
        start: range.start,
        end: range.end,
        label: range.label,
        items,
        totalMinutes
      };

      const cl = state.clientData.client;
      const codProjetoReal = state.clientData.codigo_projeto || cl.project_code || "";
      const codClienteReal = state.clientData.codigo_cliente || cl.codigo_cliente || "";
      const headerSnapshot = {
        nome_cliente: cl.razao_social || cl.company_name || "",
        cod_cliente: codClienteReal,
        nome_projeto: `Implantação ERP WinThor${cl.nome_fantasia ? ` — ${cl.nome_fantasia}` : ""}`,
        cod_projeto: codProjetoReal,
        segmento: state.clientData.segmento || "Distribuição e Varejo",
        unidade: state.clientData.unidade || "TOTVS Oeste",
        data: todayBR(),
        proposta: state.clientData.proposta || "",
        coord_totvs: state.clientData.coord_totvs || "TOTVS Oeste",
        coord_cliente: state.clientData.coord_cliente || ""
      };

      const draftDoc = {
        os_number: "PRÉVIA",
        periodo_tipo: period.tipo,
        periodo_inicio: period.start,
        periodo_fim: period.end,
        periodo_label: period.label,
        total_dias: period.items.length,
        total_minutos: period.totalMinutes,
        aprovador_nome: aprovNome,
        aprovador_funcao: aprovFunc,
        assinatura_tipo: "Eletronica",
        data_geracao: toIso(new Date()),
        header_snapshot: headerSnapshot,
        entries_snapshot: period.items
      };

      if (state.dbMissing) {
        document.getElementById("osGenerateModal").classList.add("hidden");
        openOsPreviewOverlay(draftDoc);
        return;
      }

      btn.disabled = true;
      btn.textContent = "Gerando...";
      try {
        const savedDoc = await window.JWAuth.rpc("jw_os_save_doc", {
          p_token: window.JWAuth.getToken(),
          p_client_id: state.clientId,
          p_periodo_tipo: period.tipo,
          p_periodo_inicio: period.start,
          p_periodo_fim: period.end,
          p_periodo_label: period.label,
          p_aprovador_nome: aprovNome,
          p_aprovador_funcao: aprovFunc,
          p_header_snapshot: headerSnapshot,
          p_entries_snapshot: period.items
        });
        document.getElementById("osGenerateModal").classList.add("hidden");
        await loadDocs();
        renderKpis();
        renderHistory();
        openOsPreviewOverlay(savedDoc || draftDoc);

        let notifyMsg = "";
        if (savedDoc && savedDoc.id && window.JWAuth && typeof window.JWAuth.sendOsNotification === "function") {
          const notifRes = await window.JWAuth.sendOsNotification({ docId: savedDoc.id });
          if (notifRes && notifRes.ok) {
            const count = Array.isArray(notifRes.recipients) ? notifRes.recipients.length : 0;
            notifyMsg = count > 0
              ? ` Aviso enviado por e-mail (${count} destinatário${count === 1 ? "" : "s"}).`
              : " Aviso enviado por e-mail.";
          } else if (notifRes && notifRes.error) {
            notifyMsg = ` (Aviso não enviado: ${notifRes.error})`;
          }
        }
        showToast(`O.S. ${(savedDoc && savedDoc.os_number) || ""} gerada e salva no histórico!${notifyMsg}`);
      } catch (err) {
        errEl.textContent = err.message || "Erro ao gerar Ordem de Serviço.";
        errEl.classList.remove("hidden");
      } finally {
        btn.disabled = false;
        btn.textContent = "Gerar O.S. e Visualizar →";
      }
    });

    document.getElementById("btnOsClosePdf").addEventListener("click", closeOsPreviewOverlay);
    document.getElementById("btnOsPrintPdf").addEventListener("click", () => {
      const frame = document.getElementById("osPdfPreviewFrame");
      if (frame && frame.contentWindow) frame.contentWindow.print();
    });
  }

  window.addEventListener("jw:auth-changed", syncAccessGate);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      bindEvents();
      syncAccessGate();
    });
  } else {
    bindEvents();
    syncAccessGate();
  }
})();
