(() => {
  const WMS_PARAM_ITEMS = [
    {
      key: "termo_wms_p_1",
      number: 1,
      code: "1",
      section: "wms_param",
      isProcessHeader: false,
      text: "Configurações e Parâmetros"
    },
    {
      key: "termo_wms_p_2",
      number: 2,
      code: "2",
      section: "wms_param",
      isProcessHeader: false,
      text: "Foi realizado configuração para operação (1751/1756)? (Quebra de O.S, Ordenação e Layout Etiqueta e O.S.)"
    },
    {
      key: "termo_wms_p_3",
      number: 3,
      code: "3",
      section: "wms_param",
      isProcessHeader: false,
      text: "Foi realizado revisão a parametrização da Rotina 1795? (Abas Amarzenagem e Expedição)"
    },
    {
      key: "termo_wms_p_4",
      number: 4,
      code: "4",
      section: "wms_param",
      isProcessHeader: false,
      text: "Usuários"
    },
    {
      key: "termo_wms_p_5",
      number: 5,
      code: "5",
      section: "wms_param",
      isProcessHeader: false,
      text: "Logística"
    }
  ];

  const WMS_TREINO_ITEMS = [
    { key: "termo_wms_t_1", number: 1, code: "1", section: "wms_treino", isProcessHeader: true, text: "Processo: Comprar Mercadoria" },
    { key: "termo_wms_t_2", number: 2, code: "1.1", section: "wms_treino", isProcessHeader: false, text: "Emitir pedido de compra" },
    { key: "termo_wms_t_3", number: 3, code: "1.2", section: "wms_treino", isProcessHeader: false, text: "Receber mercadoria" },
    { key: "termo_wms_t_4", number: 4, code: "1.3", section: "wms_treino", isProcessHeader: false, text: "Conferir entrada de mercadoria" },
    { key: "termo_wms_t_5", number: 5, code: "1.4", section: "wms_treino", isProcessHeader: false, text: "Endereçar mercadoria" },
    { key: "termo_wms_t_6", number: 6, code: "1.5", section: "wms_treino", isProcessHeader: false, text: "Devolver a fornecedor" },
    { key: "termo_wms_t_7", number: 7, code: "2", section: "wms_treino", isProcessHeader: true, text: "Processo: Expedição" },
    { key: "termo_wms_t_8", number: 8, code: "2.1", section: "wms_treino", isProcessHeader: false, text: "Separar por carregamento" },
    { key: "termo_wms_t_9", number: 9, code: "2.2", section: "wms_treino", isProcessHeader: false, text: "Separar por pedido" },
    { key: "termo_wms_t_10", number: 10, code: "3", section: "wms_treino", isProcessHeader: true, text: "Processo: Devolução de Mercadoria" },
    { key: "termo_wms_t_11", number: 11, code: "3.1", section: "wms_treino", isProcessHeader: false, text: "Registrar devolução de cliente" },
    { key: "termo_wms_t_12", number: 12, code: "4", section: "wms_treino", isProcessHeader: true, text: "Processo: Movimentação Interna" },
    { key: "termo_wms_t_13", number: 13, code: "4.1", section: "wms_treino", isProcessHeader: false, text: "Abastecimento corretivo" },
    { key: "termo_wms_t_14", number: 14, code: "4.2", section: "wms_treino", isProcessHeader: false, text: "Abastecimento preventivo" },
    { key: "termo_wms_t_15", number: 15, code: "4.3", section: "wms_treino", isProcessHeader: false, text: "Transferência de endereço" },
    { key: "termo_wms_t_16", number: 16, code: "5", section: "wms_treino", isProcessHeader: true, text: "Processo: Inventário" },
    { key: "termo_wms_t_17", number: 17, code: "5.1", section: "wms_treino", isProcessHeader: false, text: "Parametrização" },
    { key: "termo_wms_t_18", number: 18, code: "5.2", section: "wms_treino", isProcessHeader: false, text: "Inventário rotativo" },
    { key: "termo_wms_t_19", number: 19, code: "5.3", section: "wms_treino", isProcessHeader: false, text: "Inventário geral" },
    { key: "termo_wms_t_20", number: 20, code: "6", section: "wms_treino", isProcessHeader: true, text: "Processo: Relatório" },
    { key: "termo_wms_t_21", number: 21, code: "6.1", section: "wms_treino", isProcessHeader: false, text: "Relatório Auxiliares" },
    { key: "termo_wms_t_22", number: 22, code: "7", section: "wms_treino", isProcessHeader: true, text: "Processo: Atualização" },
    { key: "termo_wms_t_23", number: 23, code: "7.1", section: "wms_treino", isProcessHeader: false, text: "Qual a versão no momento da virada" }
  ];

  const ALL_WMS_ITEMS = [...WMS_PARAM_ITEMS, ...WMS_TREINO_ITEMS];

  const STATUS_LABELS = {
    SIM: "Sim",
    NAO_APLICAVEL: "Não Aplicável",
    NAO_EXECUTADO: "Não Executado"
  };

  const draftByClient = new Map();

  function getClientDraft(clientId) {
    if (!clientId) return new Map();
    if (!draftByClient.has(clientId)) draftByClient.set(clientId, new Map());
    return draftByClient.get(clientId);
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDateTimeBr(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  function getProgressStats(client, termoMap) {
    const totalItems = ALL_WMS_ITEMS.length; // 28
    let markedItems = 0;
    let paramTotal = 0;
    let paramMarked = 0;
    let treinoTotal = 0;
    let treinoMarked = 0;
    for (const item of ALL_WMS_ITEMS) {
      const hasMark = Boolean(termoMap && termoMap.has(item.key));
      if (hasMark) markedItems++;
      if (item.section === "wms_treino") {
        treinoTotal++;
        if (hasMark) treinoMarked++;
      } else {
        paramTotal++;
        if (hasMark) paramMarked++;
      }
    }
    const gestorNomeOk = Boolean(client && String(client.gestor_logistica_nome || "").trim());
    const gestorCpfOk = Boolean(client && String(client.gestor_logistica_cpf || "").trim());
    const gestorOk = gestorNomeOk && gestorCpfOk;
    const totalUnits = totalItems + 1; // 28 items + mandatory Gestor de Logística block
    const doneUnits = markedItems + (gestorOk ? 1 : 0);
    const isComplete = markedItems === totalItems && gestorOk;
    return {
      totalItems,
      markedItems,
      pendingItemsCount: totalItems - markedItems,
      paramTotal,
      paramMarked,
      treinoTotal,
      treinoMarked,
      gestorNomeOk,
      gestorCpfOk,
      gestorOk,
      totalUnits,
      doneUnits,
      isComplete
    };
  }

  function renderQuadrantsHtml({ client, termoMap, isGp, visitaWmsNumber = 15, goLiveNumber = 16 }) {
    if (!client) return "";
    const stats = getProgressStats(client, termoMap);
    const draft = getClientDraft(client.id);
    const unidTipo = String(client.wms_unidade_tipo || "MATRIZ").toUpperCase() === "FILIAL" ? "FILIAL" : "MATRIZ";
    const filialNr = String(client.wms_filial_nr || "");

    const renderGroupRows = (items) =>
      items.map((item) => {
        const resp = termoMap.get(item.key);
        const draftVal = draft.get(item.key);
        const lockedForUser = Boolean(resp && !isGp);
        const effectiveStatus = draftVal || (resp ? resp.status : "");
        const hasPendingDraft = Boolean(draftVal && (!resp || resp.status !== draftVal));

        let metaLine = `<div class="termo-item-meta is-pending">Aguardando marcação</div>`;
        if (hasPendingDraft) {
          metaLine = `<div class="termo-item-meta">
               <span class="termo-draft-tag">● Pendente de salvar: ${esc(STATUS_LABELS[draftVal] || draftVal)}</span>
               <span>Clique em <strong>Salvar Marcações</strong> abaixo para confirmar.</span>
             </div>`;
        } else if (resp) {
          metaLine = `<div class="termo-item-meta">
               <span class="termo-marked-tag st-${resp.status.toLowerCase()}">✓ ${esc(STATUS_LABELS[resp.status] || resp.status)}</span>
               <span>Marcado por <strong>${esc(resp.marked_by_name || resp.marked_by_username)}</strong> em ${esc(formatDateTimeBr(resp.marked_at))}</span>
               ${lockedForUser ? `<span class="termo-lock-pill">🔒 Somente o GP pode desmarcar</span>` : ""}
             </div>`;
        }

        const textStyle = item.isProcessHeader ? `style="color:#B91C1C;font-style:italic;font-weight:700;"` : "";

        return `
          <div class="termo-item-row ${resp ? "is-answered" : ""} ${hasPendingDraft ? "is-draft" : ""}" data-termo-wms-key="${item.key}">
            <div class="termo-item-num" ${item.isProcessHeader ? `style="color:#B91C1C;font-style:italic;"` : ""}>${esc(item.code)}</div>
            <div class="termo-item-body">
              <div class="termo-item-text" ${textStyle}>${esc(item.text)}</div>
              ${metaLine}
            </div>
            <div class="termo-item-controls">
              <div class="termo-choice-group" role="group" aria-label="Item ${esc(item.code)}">
                <button type="button" class="termo-opt-btn opt-sim ${effectiveStatus === "SIM" ? "is-selected" : ""}"
                  data-termo-wms-choose="${item.key}" data-termo-section="${item.section}" data-termo-num="${item.number}" data-termo-status="SIM"
                  ${lockedForUser ? "disabled" : ""}>Sim</button>
                <button type="button" class="termo-opt-btn opt-na ${effectiveStatus === "NAO_APLICAVEL" ? "is-selected" : ""}"
                  data-termo-wms-choose="${item.key}" data-termo-section="${item.section}" data-termo-num="${item.number}" data-termo-status="NAO_APLICAVEL"
                  ${lockedForUser ? "disabled" : ""}>Não Aplicável</button>
                <button type="button" class="termo-opt-btn opt-ne ${effectiveStatus === "NAO_EXECUTADO" ? "is-selected" : ""}"
                  data-termo-wms-choose="${item.key}" data-termo-section="${item.section}" data-termo-num="${item.number}" data-termo-status="NAO_EXECUTADO"
                  ${lockedForUser ? "disabled" : ""}>Não Executado</button>
              </div>
              ${resp && isGp
                ? `<button type="button" class="btn-termo-clear" data-termo-wms-clear="${item.key}" data-termo-section="${item.section}" data-termo-num="${item.number}" title="Desmarcar item (exclusivo GP)">Desmarcar (GP)</button>`
                : ""}
            </div>
          </div>
        `;
      }).join("");

    const renderSubgroupFooter = (section, items) => {
      const pendingCount = items.filter((i) => draft.has(i.key)).length;
      const savedCount = items.filter((i) => termoMap.has(i.key)).length;
      const canClear = pendingCount > 0 || (isGp && savedCount > 0);
      return `
        <div class="termo-subgroup-footer">
          <div class="termo-subgroup-footer-info">
            ${pendingCount > 0
              ? `<strong>${pendingCount} marcação(ões) pendente(s)</strong> — clique em <strong>Salvar Marcações</strong> para confirmar com a palavra <strong>CONTINUAR</strong>.`
              : `<span>${savedCount}/${items.length} item(ns) salvo(s) neste quadrante. Selecione as opções acima e clique em <strong>Salvar Marcações</strong>.</span>`}
          </div>
          <div class="termo-subgroup-footer-actions">
            <button type="button" class="btn-secondary-light btn-clear-section" data-wms-clear-section="${section}" ${canClear ? "" : "disabled"}>
              Limpar Marcações
            </button>
            <button type="button" class="btn-primary-sm btn-save-section" data-wms-save-section="${section}">
              ${pendingCount > 0 ? `Salvar Marcações (${pendingCount})` : "Salvar Marcações"}
            </button>
          </div>
        </div>
      `;
    };

    const projectInfoFields = [
      { label: "Código", val: client.project_code || "—" },
      { label: "CNPJ", val: client.cnpj || "—" },
      { label: "Razão Social", val: client.razao_social || client.company_name || "—" },
      { label: "Nome Fantasia", val: client.nome_fantasia || client.company_name || "—" },
      { label: "Proprietário", val: client.proprietario || "—" },
      { label: "Gerente Projeto Cliente", val: client.gerente_projeto_cliente || client.proprietario || client.contact_name || "—" },
      { label: "Consultor de Implantação", val: client.consultor_implantacao || "—" }
    ];

    return `
      <!-- QUADRANTE: TERMO DE LIBERAÇÃO DE VIRADA — WMS -->
      <section class="termo-quadrant-card" id="termoLiberacaoWmsQuadrant">
        <div class="termo-quadrant-header">
          <div>
            <span class="termo-eyebrow">DOCUMENTO OFICIAL DE CERTIFICAÇÃO · ETAPA ${visitaWmsNumber} — VISITA DE INSPEÇÃO DO WMS</span>
            <h4 class="termo-title">Termo de Liberação da Virada — WMS</h4>
            <p class="termo-subtitle">
              Preencha os dados obrigatórios do <strong>Gestor de Logística</strong> e valide todos os 28 itens de aderência do WMS abaixo. O preenchimento completo é obrigatório para liberar a etapa <strong>${goLiveNumber}. Go-Live</strong> quando o módulo WMS está ativo no projeto.
            </p>
          </div>
          <div class="termo-header-right">
            <div class="termo-progress-badge ${stats.isComplete ? "is-complete" : ""}">
              <strong>${stats.markedItems}/${stats.totalItems}</strong> itens · Gestor Logística: <strong>${stats.gestorOk ? "OK" : "Pendente"}</strong>
            </div>
            ${isGp
              ? `<button type="button" id="btnEmitTermoWmsPdf" class="btn-emit-termo-pdf">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                   <span>Emitir Termo WMS em PDF (GP)</span>
                 </button>`
              : `<span class="termo-gp-emit-note">🔒 Emissão do PDF exclusiva do Gerente de Projetos (GP)</span>`
            }
          </div>
        </div>

        <!-- CABEÇALHO DO PROJETO -->
        <div class="termo-project-summary">
          <div class="termo-project-summary-head">
            <strong>Dados Cadastrais do Projeto (Cabeçalho do Termo WMS)</strong>
            ${isGp ? `<a href="clientes.html" class="termo-edit-link">Editar dados cadastrais em Gestão de Acessos →</a>` : ""}
          </div>
          <div class="termo-project-grid">
            ${projectInfoFields.map((f) => `
              <div class="termo-project-field">
                <span class="tpf-label">${esc(f.label)}</span>
                <span class="tpf-val">${esc(f.val)}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- DADOS OBRIGATÓRIOS DO GESTOR DE LOGÍSTICA -->
        <form id="termoGestorLogisticaForm" class="termo-contador-box">
          <div class="termo-contador-head">
            <div>
              <strong>Dados do Gestor de Logística &amp; Unidade <span class="termo-req-tag">Obrigatório</span></strong>
              <small>Preencha o nome e o CPF do Gestor de Logística responsável pela operação WMS para compor o cabeçalho do Termo de Liberação da Virada — WMS.</small>
            </div>
            <span class="termo-contador-status ${stats.gestorOk ? "is-ok" : "is-pending"}">
              ${stats.gestorOk ? "✓ Preenchido" : "Pendente"}
            </span>
          </div>
          <div class="termo-contador-grid">
            <div>
              <label class="form-label" for="inputTermoGestorNome">Nome do Gestor de Logística *</label>
              <input id="inputTermoGestorNome" type="text" class="form-input form-input-sm" value="${esc(client.gestor_logistica_nome || "")}" placeholder="Ex: Ricardo Almeida" required />
              <small class="termo-help-text">Responsável pela operação logística e validação dos processos do WMS.</small>
            </div>
            <div>
              <label class="form-label" for="inputTermoGestorCpf">CPF do Gestor de Logística *</label>
              <input id="inputTermoGestorCpf" type="text" class="form-input form-input-sm" value="${esc(client.gestor_logistica_cpf || "")}" placeholder="Ex: 000.000.000-00" required />
              <small class="termo-help-text">Informe o CPF do Gestor de Logística para identificação no documento oficial.</small>
            </div>
            <div style="display:flex;gap:8px;align-items:flex-start;">
              <div style="flex:1;">
                <label class="form-label" for="selectWmsUnidadeTipo">Unidade</label>
                <select id="selectWmsUnidadeTipo" class="form-input form-input-sm">
                  <option value="MATRIZ" ${unidTipo === "MATRIZ" ? "selected" : ""}>Matriz</option>
                  <option value="FILIAL" ${unidTipo === "FILIAL" ? "selected" : ""}>Filial</option>
                </select>
              </div>
              <div style="width:90px;" id="wrapWmsFilialNr" class="${unidTipo === "FILIAL" ? "" : "hidden"}">
                <label class="form-label" for="inputWmsFilialNr">Nº Filial</label>
                <input id="inputWmsFilialNr" type="text" class="form-input form-input-sm" value="${esc(filialNr)}" placeholder="Ex: 02" />
              </div>
            </div>
            <div class="termo-contador-btn-wrap">
              <button type="submit" id="btnSaveTermoGestor" class="btn-primary-sm">Salvar Gestor</button>
            </div>
          </div>
        </form>

        <!-- SUBGRUPO 1: PARAMETRIZAÇÃO WINTHOR WMS -->
        <div class="termo-subgroup" data-termo-subgroup="wms_param">
          <div class="termo-subgroup-header">
            <div>
              <h5>1. Parametrização WinThor WMS</h5>
              <small>Aprovação da aderência do sistema aos processos de negócio — Parametrização. Clique em <strong>Salvar Marcações</strong> ao final.</small>
            </div>
            <span class="termo-sub-count">${WMS_PARAM_ITEMS.filter((i) => termoMap.has(i.key)).length}/${WMS_PARAM_ITEMS.length}</span>
          </div>
          <div class="termo-items-list">
            ${renderGroupRows(WMS_PARAM_ITEMS)}
          </div>
          ${renderSubgroupFooter("wms_param", WMS_PARAM_ITEMS)}
        </div>

        <!-- SUBGRUPO 2: TREINAMENTO WMS -->
        <div class="termo-subgroup" data-termo-subgroup="wms_treino">
          <div class="termo-subgroup-header">
            <div>
              <h5>2. Treinamento WMS — Processos e Subprocessos</h5>
              <small>Validação de cada processo e subprocesso operacional do WMS (itens em vermelho destacam o processo principal). Clique em <strong>Salvar Marcações</strong> ao final.</small>
            </div>
            <span class="termo-sub-count">${WMS_TREINO_ITEMS.filter((i) => termoMap.has(i.key)).length}/${WMS_TREINO_ITEMS.length}</span>
          </div>
          <div class="termo-items-list">
            ${renderGroupRows(WMS_TREINO_ITEMS)}
          </div>
          ${renderSubgroupFooter("wms_treino", WMS_TREINO_ITEMS)}
        </div>
      </section>
    `;
  }

  function openTermoWmsSaveModal({ section, pendingItems, onConfirm }) {
    const existing = document.getElementById("termoConfirmModal");
    if (existing) existing.remove();

    const sectionLabel = section === "wms_param"
      ? "1. Parametrização WinThor WMS"
      : "2. Treinamento WMS — Processos e Subprocessos";

    const modal = document.createElement("div");
    modal.id = "termoConfirmModal";
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="modal-card modal-edit" style="max-width: 520px;">
        <div class="modal-header">
          <div>
            <span class="modal-routine-badge">${esc(sectionLabel)}</span>
            <h3 class="modal-title">Confirmar e Salvar Marcações (WMS)?</h3>
          </div>
          <button type="button" class="modal-close" id="btnCloseTermoConfirm">&times;</button>
        </div>
        <form id="termoConfirmForm" class="edit-form" novalidate>
          <div class="phase-confirm-alert">
            <strong>Você está salvando ${pendingItems.length} marcação(ões) no quadrante <u>${esc(sectionLabel)}</u>:</strong>
            <ul style="margin:8px 0 0;padding-left:18px;font-size:12px;color:#334155;max-height:140px;overflow-y:auto;">
              ${pendingItems.map((it) => `<li><strong>Item ${esc(it.code)}:</strong> ${esc(STATUS_LABELS[it.status] || it.status)}</li>`).join("")}
            </ul>
            <div style="margin-top:8px;font-size:12px;color:#991B1B;font-weight:700;">
              Atenção: após salvar, todas as marcações ficarão registradas em log com seu nome e horário e somente o Gerente de Projetos (GP) poderá desmarcá-las.
            </div>
          </div>

          <label for="inputTermoContinuar" class="form-label" style="margin-top:14px;">
            Digite a palavra <strong>CONTINUAR</strong> abaixo para confirmar o salvamento:
          </label>
          <input id="inputTermoContinuar" type="text" class="form-input" placeholder="Digite CONTINUAR para confirmar..." autocomplete="off" />
          <p id="termoConfirmErr" class="auth-error hidden"></p>

          <div class="edit-form-actions" style="margin-top:18px;">
            <button type="button" id="btnCancelTermoConfirm" class="btn-secondary-light">Cancelar</button>
            <button type="submit" id="btnSubmitTermoConfirm" class="btn-primary-sm">
              Confirmar e Salvar
            </button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const input = modal.querySelector("#inputTermoContinuar");
    const submitBtn = modal.querySelector("#btnSubmitTermoConfirm");
    const errEl = modal.querySelector("#termoConfirmErr");
    const close = () => modal.remove();

    modal.querySelector("#btnCloseTermoConfirm").addEventListener("click", close);
    modal.querySelector("#btnCancelTermoConfirm").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });

    input.addEventListener("input", () => {
      if (!errEl.classList.contains("hidden")) errEl.classList.add("hidden");
    });

    modal.querySelector("#termoConfirmForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const typed = input.value.trim().toUpperCase();
      if (typed !== "CONTINUAR") {
        errEl.textContent = typed === ""
          ? "Por favor, digite a palavra CONTINUAR no campo acima antes de confirmar."
          : "Palavra incorreta. Digite exatamente CONTINUAR para confirmar o salvamento.";
        errEl.classList.remove("hidden");
        input.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Salvando...";
      errEl.classList.add("hidden");

      try {
        await onConfirm(typed);
        close();
      } catch (err) {
        errEl.textContent = (err && err.message) || "Erro ao registrar marcações.";
        errEl.classList.remove("hidden");
        submitBtn.disabled = false;
        submitBtn.textContent = "Confirmar e Salvar";
      }
    });

    setTimeout(() => input.focus(), 50);
  }

  function bindQuadrantEvents(rootEl, { client, termoMap, termoLogs, isGp, onReload, onToast, onDraftChange }) {
    if (!rootEl || !client) return;
    const draft = getClientDraft(client.id);

    const rerenderSelf = () => {
      if (typeof onDraftChange === "function") onDraftChange();
    };

    const selUnid = rootEl.querySelector("#selectWmsUnidadeTipo");
    const wrapFilial = rootEl.querySelector("#wrapWmsFilialNr");
    if (selUnid && wrapFilial) {
      selUnid.addEventListener("change", () => {
        wrapFilial.classList.toggle("hidden", selUnid.value !== "FILIAL");
      });
    }

    rootEl.querySelectorAll("[data-termo-wms-choose]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.termoWmsChoose;
        const status = btn.dataset.termoStatus;
        const resp = termoMap.get(key);
        if (resp && !isGp) return;

        if (draft.get(key) === status) {
          draft.delete(key);
        } else if (resp && resp.status === status) {
          draft.delete(key);
        } else {
          draft.set(key, status);
        }
        rerenderSelf();
      });
    });

    rootEl.querySelectorAll("[data-wms-save-section]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const section = btn.dataset.wmsSaveSection;
        const items = section === "wms_param" ? WMS_PARAM_ITEMS : WMS_TREINO_ITEMS;
        const groupShort = section === "wms_param" ? "WMS Parametrização" : "WMS Treinamento";

        const pendingItems = items
          .filter((it) => draft.has(it.key))
          .map((it) => ({
            item_key: it.key,
            item_number: it.number,
            code: it.code,
            item_label: `[${groupShort}] Item ${it.code}: ${it.text.slice(0, 90)}`,
            status: draft.get(it.key)
          }));

        if (pendingItems.length === 0) {
          onToast("Nenhuma marcação nova ou alterada neste quadrante para salvar.");
          return;
        }

        openTermoWmsSaveModal({
          section,
          pendingItems,
          onConfirm: async (typedWord) => {
            await window.JWAuth.rpc("jw_save_termo_batch", {
              p_token: window.JWAuth.getToken(),
              p_client_id: client.id,
              p_section: section,
              p_items: pendingItems,
              p_confirmation_text: typedWord
            });
            pendingItems.forEach((it) => draft.delete(it.item_key));
            onToast(`${pendingItems.length} marcação(ões) do Termo WMS salva(s) com sucesso!`);
            await onReload();
          }
        });
      });
    });

    rootEl.querySelectorAll("[data-wms-clear-section]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const section = btn.dataset.wmsClearSection;
        const items = section === "wms_param" ? WMS_PARAM_ITEMS : WMS_TREINO_ITEMS;
        const pendingCount = items.filter((it) => draft.has(it.key)).length;
        const savedCount = items.filter((it) => termoMap.has(it.key)).length;

        if (!isGp) {
          if (pendingCount === 0) {
            onToast("Somente o Gerente de Projetos (GP) pode limpar marcações já salvas.");
            return;
          }
          items.forEach((it) => draft.delete(it.key));
          onToast("Rascunhos pendentes deste quadrante foram limpos.");
          rerenderSelf();
          return;
        }

        const label = section === "wms_param"
          ? "1. Parametrização WinThor WMS"
          : "2. Treinamento WMS";

        if (savedCount === 0 && pendingCount > 0) {
          items.forEach((it) => draft.delete(it.key));
          onToast("Rascunhos pendentes deste quadrante foram limpos.");
          rerenderSelf();
          return;
        }

        if (!window.confirm(`Deseja realmente LIMPAR TODAS as marcações do quadrante "${label}"?`)) return;

        items.forEach((it) => draft.delete(it.key));
        try {
          if (savedCount > 0) {
            await window.JWAuth.rpc("jw_clear_termo_section", {
              p_token: window.JWAuth.getToken(),
              p_client_id: client.id,
              p_section: section
            });
          }
          onToast("Todas as marcações do quadrante foram limpas.");
          await onReload();
        } catch (err) {
          onToast(err.message || "Erro ao limpar marcações do quadrante.");
        }
      });
    });

    rootEl.querySelectorAll("[data-termo-wms-clear]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!isGp) return;
        const key = btn.dataset.termoWmsClear;
        const item = ALL_WMS_ITEMS.find((x) => x.key === key);
        if (!item) return;
        if (!window.confirm(`Deseja realmente DESMARCAR o Item ${item.code} do Termo de Liberação da Virada — WMS?`)) return;

        draft.delete(key);
        try {
          const groupShort = item.section === "wms_param" ? "WMS Parametrização" : "WMS Treinamento";
          await window.JWAuth.rpc("jw_save_termo_item", {
            p_token: window.JWAuth.getToken(),
            p_client_id: client.id,
            p_section: item.section,
            p_item_key: item.key,
            p_item_number: item.number,
            p_item_label: `[${groupShort}] Item ${item.code}`,
            p_status: "CLEAR",
            p_confirmation_text: ""
          });
          onToast(`Item ${item.code} desmarcado pelo GP.`);
          await onReload();
        } catch (err) {
          onToast(err.message || "Erro ao desmarcar item.");
        }
      });
    });

    const gestorForm = rootEl.querySelector("#termoGestorLogisticaForm");
    if (gestorForm) {
      const cpfInput = rootEl.querySelector("#inputTermoGestorCpf");
      if (cpfInput && window.JWMasks) window.JWMasks.attachCpfMask(cpfInput);
      gestorForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const nome = (rootEl.querySelector("#inputTermoGestorNome").value || "").trim();
        const cpf = (cpfInput.value || "").trim();
        const unid = rootEl.querySelector("#selectWmsUnidadeTipo") ? rootEl.querySelector("#selectWmsUnidadeTipo").value : "MATRIZ";
        const filNr = rootEl.querySelector("#inputWmsFilialNr") ? (rootEl.querySelector("#inputWmsFilialNr").value || "").trim() : "";
        const btn = rootEl.querySelector("#btnSaveTermoGestor");
        if (!nome || !cpf) {
          onToast("Preencha o nome e o CPF do Gestor de Logística.");
          return;
        }
        if (window.JWMasks && !window.JWMasks.isValidCpf(cpf)) {
          onToast("CPF do Gestor de Logística inválido. Verifique os números digitados.");
          cpfInput.focus();
          return;
        }
        btn.disabled = true;
        btn.textContent = "Salvando...";
        try {
          await window.JWAuth.rpc("jw_save_termo_gestor_logistica", {
            p_token: window.JWAuth.getToken(),
            p_client_id: client.id,
            p_gestor_nome: nome,
            p_gestor_cpf: cpf,
            p_unidade_tipo: unid,
            p_filial_nr: filNr
          });
          onToast("Dados do Gestor de Logística salvos!");
          await onReload();
        } catch (err) {
          onToast(err.message || "Erro ao salvar dados do Gestor de Logística.");
          btn.disabled = false;
          btn.textContent = "Salvar Gestor";
        }
      });
    }

    const btnEmitPdf = rootEl.querySelector("#btnEmitTermoWmsPdf");
    if (btnEmitPdf && isGp) {
      btnEmitPdf.addEventListener("click", () => {
        openTermoViradaWmsPdf({ client, termoMap, termoLogs });
      });
    }
  }

  // =========================================================
  // EXACT WMS PDF GENERATOR (GP ONLY)
  // Page 1 + Page 2 match official Termo de Liberacao Da Virada - WMS
  // Page 3 = Electronic Signature & Audit Log from public.jw_logs
  // =========================================================
  function openTermoViradaWmsPdf({ client, termoMap, termoLogs }) {
    if (!window.JWAuth || !window.JWAuth.isGp()) return;

    const baseHref = new URL(".", window.location.href).href;
    const todayStr = new Date().toLocaleDateString("pt-BR");
    const emittedAtStr = new Date().toLocaleString("pt-BR", {
      day: "2-digit", month: "2-digit", year: "numeric",
      hour: "2-digit", minute: "2-digit", second: "2-digit"
    });

    const codigo = client.project_code || "";
    const cnpj = client.cnpj || "";
    const razaoSocial = client.razao_social || client.company_name || "";
    const nomeFantasia = client.nome_fantasia || client.company_name || "";
    const proprietario = client.proprietario || "";
    const gpCliente = client.gerente_projeto_cliente || client.proprietario || client.contact_name || "";
    const gestorNome = client.gestor_logistica_nome || "";
    const gestorCpf = client.gestor_logistica_cpf || "";
    const consultor = client.consultor_implantacao || "";
    const isFilial = String(client.wms_unidade_tipo || "MATRIZ").toUpperCase() === "FILIAL";
    const filialNr = String(client.wms_filial_nr || "").trim();

    const checkBox = (selected, target) => (selected === target ? "( X )" : "( &nbsp; )");

    const buildRowsHtml = (items) =>
      items.map((item) => {
        const resp = termoMap.get(item.key);
        const st = resp ? resp.status : "";
        const procCls = item.isProcessHeader ? " is-proc-red" : "";
        return `
          <tr>
            <td class="col-item${procCls}">${esc(item.code)}</td>
            <td class="col-desc${procCls}">${esc(item.text)}</td>
            <td class="col-deacordo">
              <div>${checkBox(st, "SIM")} SIM</div>
              <div>${checkBox(st, "NAO_APLICAVEL")} NÃO APLICÁVEL</div>
              <div>${checkBox(st, "NAO_EXECUTADO")} NÃO EXECUTADO</div>
            </td>
          </tr>
        `;
      }).join("");

    // Exact page split from official PDF:
    // Page 1 has 5 WMS_PARAM_ITEMS + first 13 WMS_TREINO_ITEMS (1 through 4.1)
    // Page 2 has remaining 10 WMS_TREINO_ITEMS (4.2 through 7.1) + 4. Observações + Stamp + Signatures
    const treinoPage1 = WMS_TREINO_ITEMS.slice(0, 13);
    const treinoPage2 = WMS_TREINO_ITEMS.slice(13);

    const latestLogByItem = new Map();
    if (Array.isArray(termoLogs)) {
      for (const l of termoLogs) {
        if (l.event_type === "termo_item_marked" && l.item_key) {
          latestLogByItem.set(l.item_key, l);
        }
      }
    }

    const auditSignatureRows = ALL_WMS_ITEMS.map((item) => {
      const resp = termoMap.get(item.key);
      const logEntry = latestLogByItem.get(item.key);
      const st = resp ? (STATUS_LABELS[resp.status] || resp.status) : "Não preenchido";
      const actorName = (logEntry && logEntry.actor_name) || (resp && resp.marked_by_name) || "—";
      const actorLogin = (logEntry && logEntry.actor_username) || (resp && resp.marked_by_username) || "—";
      const actorEmail = (logEntry && logEntry.details && logEntry.details.actor_email) || (resp && resp.marked_by_email) || "";
      const ts = (logEntry && logEntry.created_at) || (resp && resp.marked_at) || "";
      const groupName = item.section === "wms_param" ? "Parametrização WMS" : "Treinamento WMS";
      return `
        <tr>
          <td style="text-align:center;font-weight:700;">${esc(groupName)}</td>
          <td style="text-align:center;font-weight:700;">${esc(item.code)}</td>
          <td>${esc(item.text.slice(0, 88))}${item.text.length > 88 ? "..." : ""}</td>
          <td style="text-align:center;font-weight:700;">${esc(st)}</td>
          <td>
            <strong>${esc(actorName)}</strong>
            ${actorLogin !== "—" ? `<div style="font-size:7.5px;color:#444;">${esc(actorLogin)}${actorEmail ? ` · ${esc(actorEmail)}` : ""}</div>` : ""}
          </td>
          <td style="text-align:center;white-space:nowrap;">${ts ? esc(formatDateTimeBr(ts)) : "—"}</td>
        </tr>
      `;
    }).join("");

    const gpIssuer = window.JWAuth.getAccount();
    const gpIssuerName = gpIssuer ? (gpIssuer.contact_name || gpIssuer.username) : "GP TOTVS";

    const pdfClientName = String(razaoSocial || nomeFantasia || "CLIENTE").trim().toUpperCase();
    const pdfFileTitle = `TERMO DE LIBERAÇÃO DE VIRADA WMS - ${pdfClientName}`;

    const docHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>${esc(pdfFileTitle)}</title>
  <base href="${esc(baseHref)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&display=swap" rel="stylesheet" />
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

    body {
      margin: 0;
      padding: 0;
      background: #E5E7EB;
      font-family: Arial, Calibri, "Liberation Sans", sans-serif;
      color: #000000;
      font-size: 9pt;
    }

    .xl-sheet {
      width: 210mm;
      height: 296mm;
      margin: 18px auto;
      padding: 8mm 8mm 8mm 12mm;
      background: #FFFFFF;
      box-shadow: 0 6px 26px rgba(0, 0, 0, 0.16);
      position: relative;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      page-break-after: always;
      break-after: page;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .xl-sheet:last-of-type {
      page-break-after: auto;
      break-after: auto;
    }

    @media print {
      html, body {
        width: 210mm;
        margin: 0;
        padding: 0;
        background: #FFFFFF;
      }
      .xl-sheet {
        width: 210mm;
        height: 296mm;
        margin: 0;
        padding: 8mm 8mm 8mm 12mm;
        box-shadow: none;
        overflow: hidden;
        page-break-after: always;
        break-after: page;
        page-break-inside: avoid;
        break-inside: avoid;
      }
      .xl-sheet:last-of-type {
        page-break-after: auto;
        break-after: auto;
      }
    }

    .xl-top-banner {
      background: #434343;
      border: 1px solid #000000;
      padding: 9px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }
    .xl-top-banner-title {
      font-size: 16.5pt;
      font-weight: 700;
      color: #FFFFFF;
      letter-spacing: 0.01em;
    }
    .xl-top-banner-title .accent-blue {
      color: #00A2E8;
    }
    .xl-top-banner img {
      height: 32px;
      width: auto;
      display: block;
    }

    .xl-header-tbl {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 8px;
      font-size: 8.3pt;
    }
    .xl-header-tbl td {
      border: 1px solid #000000;
      padding: 2px 6px;
      height: 16.5px;
      vertical-align: middle;
    }
    .xl-header-tbl td.lbl {
      background: #E5E5E5;
      text-align: right;
      font-weight: 400;
    }
    .xl-header-tbl td.lbl-mid {
      background: #F2F2F2;
      text-align: right;
      font-weight: 400;
    }
    .xl-header-tbl td.val {
      background: #FFFFFF;
      font-weight: 700;
      color: #111111;
    }

    .xl-sec2-bar {
      background: #D8D8D8;
      border: 1px solid #000000;
      font-weight: 700;
      font-size: 8.8pt;
      padding: 3px 6px;
    }
    .xl-sec2-note {
      font-size: 8.2pt;
      font-style: italic;
      font-weight: 700;
      text-align: center;
      margin: 4px 0 6px;
    }

    .xl-wms-tbl {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.4pt;
      line-height: 1.16;
    }
    .xl-wms-tbl th {
      background: #D8D8D8;
      border: 1px solid #000000;
      padding: 4px 6px;
      font-size: 8pt;
      font-weight: 700;
      text-align: center;
    }
    .xl-wms-tbl td {
      border: 1px solid #000000;
      padding: 1.8px 6px;
      vertical-align: middle;
    }
    .xl-wms-tbl tr.subbar-row td {
      background: #D8D8D8;
      font-weight: 700;
      font-style: italic;
      text-align: center;
      font-size: 8.2pt;
      padding: 3px 6px;
    }
    .xl-wms-tbl td.col-item {
      width: 58px;
      text-align: center;
      font-style: italic;
      font-size: 7.8pt;
    }
    .xl-wms-tbl td.col-desc {
      width: 44%;
      text-align: left;
    }
    .xl-wms-tbl td.is-proc-red {
      color: #DC2626;
      font-style: italic;
    }
    .xl-wms-tbl td.col-deacordo {
      width: 46%;
      font-size: 6.9pt;
      line-height: 1.18;
      font-weight: 500;
    }

    /* PAGE 2 OBSERVATIONS + SIGNATURES */
    .xl-sec4-bar {
      background: #D8D8D8;
      border: 1px solid #000000;
      font-weight: 700;
      font-size: 10.5pt;
      padding: 3px 6px;
      margin-top: 10px;
    }
    .xl-obs4-outer {
      border: 1px solid #000000;
      border-top: none;
      padding: 6px 14px 8px 6px;
    }
    .xl-obs4-inner {
      border: 1px solid #000000;
      padding: 5px 8px 7px;
      font-size: 7.3pt;
      font-weight: 700;
      line-height: 1.3;
    }
    .xl-obs4-inner .att-head {
      text-align: center;
      text-decoration: underline;
      margin-bottom: 5px;
      font-size: 7.6pt;
    }
    .xl-obs4-inner p {
      margin: 0 0 6px;
    }
    .xl-obs4-inner p:last-child {
      margin-bottom: 0;
    }

    .xl-stamp-area {
      border-left: 1px solid #000000;
      border-right: 1px solid #000000;
      border-bottom: 1px solid #000000;
      flex: 1 1 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 8px 0;
    }
    .xl-stamp-area img {
      height: 82px;
      width: auto;
      display: block;
    }

    .xl-sig-box {
      border: 1px solid #000000;
      border-top: none;
      padding: 8px 18px 8px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .xl-sig-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      column-gap: 32px;
      row-gap: 12px;
    }
    .xl-sig-cell {
      text-align: center;
    }
    .xl-sig-cursive {
      font-family: "Dancing Script", "Brush Script MT", "Segoe Script", cursive;
      font-size: 16pt;
      font-weight: 700;
      color: #0F172A;
      min-height: 23px;
      line-height: 1.08;
      padding-bottom: 2px;
    }
    .xl-sig-date-val {
      font-size: 10pt;
      font-weight: 700;
      color: #000000;
      min-height: 23px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 2px;
    }
    .xl-sig-line {
      border-top: 1px solid #000000;
      padding-top: 2px;
      font-size: 7.2pt;
      color: #000000;
    }

    .xl-rq-footer {
      display: flex;
      justify-content: space-between;
      font-size: 7.5pt;
      padding-top: 4px;
      margin-top: auto;
      border-top: 1px solid #000000;
      color: #000000;
      flex-shrink: 0;
    }

    /* PAGE 3: AUDIT LOGS */
    .xl-audit-intro {
      font-size: 7.8pt;
      line-height: 1.35;
      margin: 4px 0 6px;
      padding: 6px 9px;
      border: 1px solid #000000;
      background: #F8FAFC;
    }
    .xl-audit-tbl {
      width: 100%;
      border-collapse: collapse;
      font-size: 6.5pt;
      line-height: 1.15;
    }
    .xl-audit-tbl th {
      background: #D8D8D8;
      border: 1px solid #000000;
      padding: 3px 4px;
      text-align: center;
      font-weight: 700;
    }
    .xl-audit-tbl td {
      border: 1px solid #000000;
      padding: 1.8px 4px;
      vertical-align: middle;
    }
  </style>
</head>
<body>
  <!-- ================= PÁGINA 1: TERMO WMS (PARTE 1) ================= -->
  <section class="xl-sheet">
    <div class="xl-top-banner">
      <div class="xl-top-banner-title">
        Termo de Liberacao Da Virada <span class="accent-blue">- WMS</span>
      </div>
      <img src="assets/termo/logo-totvs-termo.png" alt="TOTVS" />
    </div>

    <table class="xl-header-tbl">
      <colgroup>
        <col style="width:22%" />
        <col style="width:13%" />
        <col style="width:8%" />
        <col style="width:24%" />
        <col style="width:8%" />
        <col style="width:25%" />
      </colgroup>
      <tr>
        <td class="lbl">Código:</td>
        <td class="val">${esc(codigo)}</td>
        <td class="lbl-mid">CNPJ:</td>
        <td class="val">${esc(cnpj)}</td>
        <td colspan="2" style="font-size:8pt;text-align:center;">
          (${isFilial ? "&nbsp;&nbsp;" : "X"}) Matriz &nbsp;&nbsp;&nbsp; (${isFilial ? "X" : "&nbsp;&nbsp;"}) Filial - Nr: <strong>${esc(isFilial ? filialNr : "")}</strong>
        </td>
      </tr>
      <tr>
        <td class="lbl">Razão Social:</td>
        <td class="val" colspan="5">${esc(razaoSocial)}</td>
      </tr>
      <tr>
        <td class="lbl">Nome Fantasia:</td>
        <td class="val" colspan="5">${esc(nomeFantasia)}</td>
      </tr>
      <tr>
        <td class="lbl">Proprietário:</td>
        <td class="val" colspan="5">${esc(proprietario)}</td>
      </tr>
      <tr>
        <td class="lbl">Gerente Projeto Cliente:</td>
        <td class="val" colspan="5">${esc(gpCliente)}</td>
      </tr>
      <tr>
        <td class="lbl">Gestor de Logistica</td>
        <td class="val" colspan="3">${esc(gestorNome)}</td>
        <td class="lbl-mid">CPF:</td>
        <td class="val">${esc(gestorCpf)}</td>
      </tr>
      <tr>
        <td class="lbl">Consultor de Implantação:</td>
        <td class="val" colspan="5">${esc(consultor)}</td>
      </tr>
    </table>

    <div class="xl-sec2-bar">2. Aprovação da Aderência do Sistema aos Processos de Negócios</div>
    <div class="xl-sec2-note">(Realizar avaliação com os responsáveis conforme Matriz de Responsabilidade)</div>

    <table class="xl-wms-tbl">
      <thead>
        <tr>
          <th colspan="2" style="font-style:italic;">O sistema atende a necessidade do seu<br />processo de negócio?</th>
          <th>Marque com "X"<br />uma das colunas</th>
        </tr>
      </thead>
      <tbody>
        <tr class="subbar-row">
          <td colspan="2">PARAMETRIZAÇÃO WINTHOR WMS</td>
          <td></td>
        </tr>
        ${buildRowsHtml(WMS_PARAM_ITEMS)}
        <tr class="subbar-row">
          <td colspan="2">TREINAMENTO WMS</td>
          <td></td>
        </tr>
        ${buildRowsHtml(treinoPage1)}
      </tbody>
    </table>

    <div class="xl-rq-footer">
      <span>Registro da Qualidade - RQ</span>
      <span>Página 1 de 3 · V 1.1</span>
    </div>
  </section>

  <!-- ================= PÁGINA 2: TERMO WMS (PARTE 2 + OBSERVAÇÕES + ASSINATURAS) ================= -->
  <section class="xl-sheet">
    <table class="xl-wms-tbl">
      <tbody>
        ${buildRowsHtml(treinoPage2)}
      </tbody>
    </table>

    <div class="xl-sec4-bar">4. Observações</div>
    <div class="xl-obs4-outer">
      <div class="xl-obs4-inner">
        <div class="att-head">ATENÇÃO</div>
        <p>1) Declaro estar ciente que a TOTVS não se responsabiliza por problemas judiciais e tributários provenientes da migração de estoque. Estou ciente da minha responsabilidade em fornecer os dados para a migração.</p>
        <p>2) Declaro estar ciente que o servidor de produção, após a virada, não pode ser utilizado para a replicação de trinamento de conteúdo para as filiais da empresa.É necessário possuir um servidor de treinamento ou teste para tal finalidade, pois, as informações inseridas no servidor de produção não podem ser removidas após a virada da primeira unidade da empresa.</p>
        <p>3) Declaro que recebi os serviços de Back Office de implantação (Quality Assurance) conforme proposta comercial.</p>
      </div>
    </div>

    <div class="xl-stamp-area">
      <img src="assets/termo/stamp-metodo-qa.png" alt="MÉTODO QA" />
    </div>

    <div class="xl-sig-box">
      <div class="xl-sig-grid">
        <div class="xl-sig-cell">
          <div class="xl-sig-cursive">${esc(proprietario)}</div>
          <div class="xl-sig-line">assinatura do(a) proprietário(a) ou pessoa autorizada</div>
        </div>
        <div class="xl-sig-cell">
          <div class="xl-sig-cursive">${esc(gpCliente)}</div>
          <div class="xl-sig-line">assinatura do(a) gerente de projeto do cliente</div>
        </div>
        <div class="xl-sig-cell">
          <div class="xl-sig-cursive">${esc(consultor)}</div>
          <div class="xl-sig-line">assinatura do(a) consultor(a)</div>
        </div>
        <div class="xl-sig-cell">
          <div class="xl-sig-date-val">${esc(todayStr)}</div>
          <div class="xl-sig-line">data</div>
        </div>
      </div>
    </div>

    <div class="xl-rq-footer" style="border-top:none;margin-top:4px;">
      <span>Registro de Qualidade - RQ</span>
      <span>Página 2 de 3 · V 1.1</span>
    </div>
  </section>

  <!-- ================= PÁGINA 3: REGISTRO ELETRÔNICO DE AUDITORIA (LOGS) ================= -->
  <section class="xl-sheet">
    <div class="xl-top-banner" style="margin-bottom:6px;padding:7px 14px;">
      <div class="xl-top-banner-title" style="font-size:13.5pt;">
        Registro Eletrônico de Aceite e Auditoria — <span class="accent-blue">Termo WMS</span>
      </div>
      <img src="assets/termo/logo-totvs-termo.png" alt="TOTVS" style="height:26px;" />
    </div>

    <div class="xl-audit-intro">
      <strong>Comprovante Eletrônico de Validação do Termo de Liberação da Virada — WMS</strong><br />
      Empresa: <strong>${esc(razaoSocial)}</strong> · CNPJ: <strong>${esc(cnpj || "—")}</strong> · Código: <strong>${esc(codigo || "—")}</strong><br />
      Gestor de Logística: <strong>${esc(gestorNome || "—")}</strong> (CPF: ${esc(gestorCpf || "—")}) · Consultor: <strong>${esc(consultor || "—")}</strong><br />
      Documento emitido eletronicamente pelo GP <strong>${esc(gpIssuerName)}</strong> em <strong>${esc(emittedAtStr)}</strong> com base nos registros imutáveis da tabela de logs (<code>public.jw_logs</code>).
    </div>

    <table class="xl-audit-tbl">
      <thead>
        <tr>
          <th style="width:15%;">Grupo</th>
          <th style="width:6%;">Item</th>
          <th style="width:36%;">Processo / Atividade Validada</th>
          <th style="width:12%;">Marcação</th>
          <th style="width:18%;">Marcado / Assinado Por</th>
          <th style="width:13%;">Data e Horário</th>
        </tr>
      </thead>
      <tbody>
        ${auditSignatureRows}
      </tbody>
    </table>

    <div class="xl-rq-footer" style="margin-top:auto;">
      <span>Registro Eletrônico de Auditoria · Jornada de Implantação WinThor — TOTVS Oeste</span>
      <span>Página 3 de 3 · Emitido em ${esc(emittedAtStr)}</span>
    </div>
  </section>
</body>
</html>`;

    let overlay = document.getElementById("termoPdfPreviewOverlay");
    if (overlay) overlay.remove();

    overlay = document.createElement("div");
    overlay.id = "termoPdfPreviewOverlay";
    overlay.className = "termo-pdf-overlay";
    overlay.innerHTML = `
      <div class="termo-pdf-topbar">
        <div class="termo-pdf-topbar-title">
          <strong>Termo de Liberação da Virada WMS — ${esc(razaoSocial)}</strong>
          <small>Layout fiel ao modelo oficial WMS (2 páginas + Página 3 de Assinatura Eletrônica via Logs). Clique em "Imprimir / Salvar PDF".</small>
        </div>
        <div class="termo-pdf-topbar-actions">
          <button type="button" id="btnPrintTermoWmsIframe" class="termo-pdf-btn-print">Imprimir / Salvar PDF</button>
          <button type="button" id="btnCloseTermoWmsOverlay" class="termo-pdf-btn-close">Fechar</button>
        </div>
      </div>
      <iframe id="termoWmsPdfPreviewFrame" class="termo-pdf-iframe" title="Pré-visualização do Termo de Liberação da Virada - WMS"></iframe>
    `;
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    const iframe = overlay.querySelector("#termoWmsPdfPreviewFrame");
    iframe.srcdoc = docHtml;

    const closeOverlay = () => {
      overlay.remove();
      document.body.style.overflow = "";
    };

    overlay.querySelector("#btnCloseTermoWmsOverlay").addEventListener("click", closeOverlay);
    overlay.querySelector("#btnPrintTermoWmsIframe").addEventListener("click", () => {
      const prevTitle = document.title;
      document.title = pdfFileTitle;
      const restoreTitle = () => {
        document.title = prevTitle;
        window.removeEventListener("afterprint", restoreTitle);
      };
      window.addEventListener("afterprint", restoreTitle);
      try {
        iframe.contentWindow.addEventListener("afterprint", restoreTitle, { once: true });
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } catch {
        window.print();
      }
      setTimeout(restoreTitle, 3000);
    });
  }

  window.JWTermoViradaWms = {
    WMS_PARAM_ITEMS,
    WMS_TREINO_ITEMS,
    ALL_WMS_ITEMS,
    getProgressStats,
    renderQuadrantsHtml,
    bindQuadrantEvents,
    openTermoViradaWmsPdf
  };
})();
