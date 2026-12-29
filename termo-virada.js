(() => {
  const PROCESSOS_ITEMS = [
    {
      key: "termo_proc_1",
      number: 1,
      section: "processos",
      text: "Capacitou toda a sua equipe de colaboradores envolvidos direta ou indiretamente na operação do sistema Winthor e atividades subsequentes geradas a partir deste, estando todos aptos a realizar as operações necessárias ao pleno funcionamento da empresa utilizando os recursos oriundos do sistema em questão;"
    },
    {
      key: "termo_proc_2",
      number: 2,
      section: "processos",
      text: "Testou e aprovou a realização de todos os processos operacionais de sua empresa utilizando os recursos disponíveis no sistema Winthor, estando de pleno acordo com o funcionamento dos mesmos, e ainda ciente das capacidades e limitações desses mesmos recursos, bem como, dos prazos praticados pela Totvs para adaptações dos mesmos se e quando necessário;"
    },
    {
      key: "termo_proc_3",
      number: 3,
      section: "processos",
      text: "Realizou o processo de homologação de cobrança magnética junto às instituições financeiras de sua preferência e de acordo com as normas determinadas por estas, aprovando o funcionamento do sistema Winthor no que tange a emissão de boletos, geração do arquivo de remessa de cobrança e de baixa automática de títulos pagos;"
    },
    {
      key: "termo_proc_4",
      number: 4,
      section: "processos",
      text: "Realizou testes de pagamento dos boletos gerados pelo sistema Winthor, tendo o crédito financeiro referente aos mesmos sido efetuado de forma correta em sua(s) respectiva(s) conta(s) bancária(s);"
    },
    {
      key: "termo_proc_5",
      number: 5,
      section: "processos",
      text: "Realizou testes de funcionamento de todos os dispositivos periféricos que trabalharão de forma integrada ao sistema Winthor tais como impressoras, leitores óticos, balanças, equipamentos para emissão de cupom fiscal, cartões de débito/crédito, equipamentos de rádio frequência, coletores de dados e etc., estando todos em perfeito funcionamento e em consonância com as necessidades de sua organização, aprovando o funcionamento do sistema Winthor no que tange a integração com tais dispositivos;"
    },
    {
      key: "termo_proc_6",
      number: 6,
      section: "processos",
      text: "Realizou testes de funcionamento do programa de força de vendas, inclusive emitindo notas fiscais a partir do sistema Winthor utilizando os pedidos de venda gerados por programa de força de vendas de sua preferência, aprovando o funcionamento do sistema Winthor no que tange a integração com tal programa, bem como, o funcionamento do próprio programa de força de vendas;"
    },
    {
      key: "termo_proc_7",
      number: 7,
      section: "processos",
      text: "Validou o layout de todos os impressos utilizados por sua organização e gerados pelo sistema Winthor tais como DANFE, pedido de compra, pedido de venda, orçamento, mapa de separação de mercadorias, romaneio de entrega, boleto bancário e etc., estando integralmente de acordo com os mesmos;"
    },
    {
      key: "termo_proc_8",
      number: 8,
      section: "processos",
      text: "Conferiu os cálculos realizados pelo sistema nas diversas operações comerciais de seu interesse, tais como preço de custo, margem de lucro, sugestão de preço de venda, quantidade sugerida para compra de mercadoria, comissões de vendedores, e etc.;"
    },
    {
      key: "termo_proc_9",
      number: 9,
      section: "processos",
      text: "Não existem neste momento pendências de quaisquer naturezas que possam impedir ou postergar o início da utilização do sistema Winthor em sua empresa, e que o início dessa utilização dar-se há por livre e espontânea vontade do contratante;"
    },
    {
      key: "termo_proc_10",
      number: 10,
      section: "processos",
      text: "Recebeu os serviços de Back Office de implantação (Quality Assurance) conforme proposta comercial."
    }
  ];

  const FISCAL_ITEMS = [
    {
      key: "termo_fisc_1",
      number: 1,
      section: "fiscal",
      text: "Conferiu os cadastros no sistema Winthor de todos os parâmetros tributários aplicáveis à realidade da empresa tais como ICMS, IPI, PIS, COFINS, SUBSTITUIÇÃO TRIBUTÁRIA, ISS, etc., seja para compra, venda, transferência, simples remessa ou devolução de mercadorias, estando os mesmos adequados às legislações FEDERAL e ESTADUAL;"
    },
    {
      key: "termo_fisc_2",
      number: 2,
      section: "fiscal",
      text: "Conferiu todas as informações de caráter fiscal/tributário geradas pelo sistema Winthor, inclusive cálculos e arquivos obrigatórios tais como SPED, SINTEGRA e etc., aprovando o funcionamento do sistema Winthor no que tange a área fiscal/tributária;"
    },
    {
      key: "termo_fisc_3",
      number: 3,
      section: "fiscal",
      text: "Validou o layout bem como as informações de todos os impressos utilizados pela organização e gerados pelo sistema Winthor tais como DANFE, livro de registro de entradas, livro de registro de saídas, livro de registro de apuração do ICMS/ST, livro de registro do inventário, guias de recolhimento de impostos e etc., e que imprimiu e armazenou os mesmos como comprovação da execução de tal atividade, estando integralmente de acordo não só com a disposição das informações, mas também com o conteúdo das mesmas;"
    },
    {
      key: "termo_fisc_4",
      number: 4,
      section: "fiscal",
      text: "Realizou a emissão de notas fiscais eletrônicas nos diversos cenários possíveis tais como venda, transferência, simples remessa, devolução (seja de cliente ou a fornecedor), sendo pelo menos uma nota fiscal para cada cadastro existente nas rotinas \"514 - Cadastrar Tipo de Tributação\" e \"4001 - Cadastrar Tributação de PIS/COFINS\", contemplando o universo de pessoas físicas e jurídicas, bem como todas as unidade federadas com as quais a empresa mantem operações comerciais;"
    },
    {
      key: "termo_fisc_5",
      number: 5,
      section: "fiscal",
      text: "Realizou a emissão de notas fiscais eletrônicas com a impressão dos respectivos DANFE's e conferiu as informações geradas como dados do emitente, dados do destinatário, valores dos impostos, taxas, valores das mercadorias, alíquotas, CFOP's, CST's e etc., estando integralmente de acordo com as informações apresentadas;"
    },
    {
      key: "termo_fisc_6",
      number: 6,
      section: "fiscal",
      text: "Submeteu todas as notas emitidas a aprovação do agente fazendário estadual (SEFAZ) utilizando os recursos eletrônicos do sistema Winthor disponíveis para tal finalidade, sendo todas as notas devidamente aprovadas e aceitas pelo agente em questão sem nenhuma restrição e/ou ressalva, e que imprimiu e armazenou as mesmas como comprovação da execução de tal atividade;"
    },
    {
      key: "termo_fisc_7",
      number: 7,
      section: "fiscal",
      text: "Registrou todos os produtos comercializáveis em dispositivo emissor de cupom fiscal, conferindo as tributações praticadas pelo ECF para tais produtos e ainda os relatórios fornecidos pelo próprio ECF como leitura X e redução Z, estando de acordo não só com as informações apresentadas, bem como com a disposição das mesmas, tendo guardada a fita detalhe de tal operação como comprovação de realização da mesma;"
    },
    {
      key: "termo_fisc_8",
      number: 8,
      section: "fiscal",
      text: "Não existem neste momento pendências de quaisquer naturezas sejam elas fiscais e tributárias que possam impedir ou postergar o início da utilização do sistema Winthor em sua empresa, e que o início dessa utilização dar-se há por livre e espontânea vontade do contratante;"
    },
    {
      key: "termo_fisc_9",
      number: 9,
      section: "fiscal",
      text: "Existem certificados instalados na 535 com o ID CSC Token liberado para ambiente em produção, caso cliente emita NFCe nas filiais varejo? (Se o é cliente SAT, MF-e não necessita do certificado e sim cadastro do equipamento junto a Sefaz, verificar o cadastro do emissor na Sefaz RS/PR)"
    },
    {
      key: "termo_fisc_10",
      number: 10,
      section: "fiscal",
      text: "Existe comunicação entre o equipamento SAT/MFe e a sefaz? (para clientes de SP ou CE)"
    },
    {
      key: "termo_fisc_11",
      number: 11,
      section: "fiscal",
      text: "O certificado digital está atualizado e corretamente cadastrado na rotina 535 com os respectivos dados do credenciamento para emissão de nfce?"
    }
  ];

  const ALL_ITEMS = [...PROCESSOS_ITEMS, ...FISCAL_ITEMS];

  const STATUS_LABELS = {
    SIM: "Sim",
    NAO_APLICAVEL: "Não Aplicável",
    NAO_EXECUTADO: "Não Executado"
  };

  // Unsaved draft selections keyed by `${clientId}` -> Map<itemKey, status>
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

  function hasContadorFilled(client) {
    if (!client) return false;
    return Boolean(String(client.contador_nome || "").trim() && String(client.contador_crc_cpf || "").trim());
  }

  function getProgressStats(client, termoMap) {
    const totalItems = ALL_ITEMS.length; // 21
    let markedItems = 0;
    let procTotal = 0;
    let procMarked = 0;
    let fiscTotal = 0;
    let fiscMarked = 0;
    for (const item of ALL_ITEMS) {
      const hasMark = Boolean(termoMap && termoMap.has(item.key));
      if (hasMark) markedItems++;
      if (item.section === "fiscal") {
        fiscTotal++;
        if (hasMark) fiscMarked++;
      } else {
        procTotal++;
        if (hasMark) procMarked++;
      }
    }
    const contadorNomeOk = Boolean(client && String(client.contador_nome || "").trim());
    const contadorCrcOk = Boolean(client && String(client.contador_crc_cpf || "").trim());
    const contadorOk = contadorNomeOk && contadorCrcOk;
    const totalUnits = totalItems + 1; // 21 items + mandatory accountant block
    const doneUnits = markedItems + (contadorOk ? 1 : 0);
    const isComplete = markedItems === totalItems && contadorOk;
    return {
      totalItems,
      markedItems,
      pendingItemsCount: totalItems - markedItems,
      procTotal,
      procMarked,
      fiscTotal,
      fiscMarked,
      contadorNomeOk,
      contadorCrcOk,
      contadorOk,
      totalUnits,
      doneUnits,
      isComplete
    };
  }

  // =========================================================
  // RENDER INTERACTIVE QUADRANTS INSIDE ETAPA 11 (VISITA DE INSPEÇÃO)
  // =========================================================
  function renderQuadrantsHtml({ client, termoMap, isGp, visitaNumber = 11, goLiveNumber = 12 }) {
    if (!client) return "";
    const stats = getProgressStats(client, termoMap);
    const bancos = Array.isArray(client.termo_bancos) ? client.termo_bancos : [];
    const safeBancos = bancos.length > 0
      ? bancos
      : [{ codigo: "", nome_banco: "", boleto: "NÃO", tipo: "REGISTRADA", custodia: "NÃO" }];

    const draft = getClientDraft(client.id);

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

        return `
          <div class="termo-item-row ${resp ? "is-answered" : ""} ${hasPendingDraft ? "is-draft" : ""}" data-termo-key="${item.key}">
            <div class="termo-item-num">${item.number}</div>
            <div class="termo-item-body">
              <div class="termo-item-text">${esc(item.text)}</div>
              ${metaLine}
            </div>
            <div class="termo-item-controls">
              <div class="termo-choice-group" role="group" aria-label="Item ${item.number}">
                <button type="button" class="termo-opt-btn opt-sim ${effectiveStatus === "SIM" ? "is-selected" : ""}"
                  data-termo-choose="${item.key}" data-termo-section="${item.section}" data-termo-num="${item.number}" data-termo-status="SIM"
                  ${lockedForUser ? "disabled" : ""}>Sim</button>
                <button type="button" class="termo-opt-btn opt-na ${effectiveStatus === "NAO_APLICAVEL" ? "is-selected" : ""}"
                  data-termo-choose="${item.key}" data-termo-section="${item.section}" data-termo-num="${item.number}" data-termo-status="NAO_APLICAVEL"
                  ${lockedForUser ? "disabled" : ""}>Não Aplicável</button>
                <button type="button" class="termo-opt-btn opt-ne ${effectiveStatus === "NAO_EXECUTADO" ? "is-selected" : ""}"
                  data-termo-choose="${item.key}" data-termo-section="${item.section}" data-termo-num="${item.number}" data-termo-status="NAO_EXECUTADO"
                  ${lockedForUser ? "disabled" : ""}>Não Executado</button>
              </div>
              ${resp && isGp
                ? `<button type="button" class="btn-termo-clear" data-termo-clear="${item.key}" data-termo-section="${item.section}" data-termo-num="${item.number}" title="Desmarcar item (exclusivo GP)">Desmarcar (GP)</button>`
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
            <button type="button" class="btn-secondary-light btn-clear-section" data-clear-section="${section}" ${canClear ? "" : "disabled"}>
              Limpar Marcações
            </button>
            <button type="button" class="btn-primary-sm btn-save-section" data-save-section="${section}">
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
      <!-- QUADRANTE 1: TERMO DE LIBERAÇÃO DE VIRADA -->
      <section class="termo-quadrant-card" id="termoLiberacaoQuadrant">
        <div class="termo-quadrant-header">
          <div>
            <span class="termo-eyebrow">DOCUMENTO OFICIAL DE CERTIFICAÇÃO · ETAPA ${visitaNumber} — VISITA DE INSPEÇÃO</span>
            <h4 class="termo-title">Termo de Liberação de Virada</h4>
            <p class="termo-subtitle">
              Preencha os dados obrigatórios do contador e valide todos os 21 itens abaixo. O preenchimento completo é obrigatório para liberar a etapa <strong>${goLiveNumber}. Go-Live</strong> e compõe a evolução geral do projeto.
            </p>
          </div>
          <div class="termo-header-right">
            <div class="termo-progress-badge ${stats.isComplete ? "is-complete" : ""}">
              <strong>${stats.markedItems}/${stats.totalItems}</strong> itens · Contador: <strong>${stats.contadorOk ? "OK" : "Pendente"}</strong>
            </div>
            ${isGp
              ? `<button type="button" id="btnEmitTermoPdf" class="btn-emit-termo-pdf">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                   <span>Emitir Termo em PDF (GP)</span>
                 </button>`
              : `<span class="termo-gp-emit-note">🔒 Emissão do PDF exclusiva do Gerente de Projetos (GP)</span>`
            }
          </div>
        </div>

        <!-- CABEÇALHO DO PROJETO (SOMENTE LEITURA DO CADASTRO) -->
        <div class="termo-project-summary">
          <div class="termo-project-summary-head">
            <strong>Dados Cadastrais do Projeto (Cabeçalho do Termo)</strong>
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

        <!-- DADOS OBRIGATÓRIOS DO CONTADOR -->
        <form id="termoContadorForm" class="termo-contador-box">
          <div class="termo-contador-head">
            <div>
              <strong>Dados do Contador / Responsável Fiscal <span class="termo-req-tag">Obrigatório</span></strong>
              <small>Preencha estas informações para compor o cabeçalho e a assinatura do Termo de Responsabilidade Fiscal/Tributária.</small>
            </div>
            <span class="termo-contador-status ${stats.contadorOk ? "is-ok" : "is-pending"}">
              ${stats.contadorOk ? "✓ Preenchido" : "Pendente"}
            </span>
          </div>
          <div class="termo-contador-grid">
            <div>
              <label class="form-label" for="inputTermoContadorNome">Nome do Contador *</label>
              <input id="inputTermoContadorNome" type="text" class="form-input form-input-sm" value="${esc(client.contador_nome || "")}" placeholder="Ex: João Carlos de Souza" required />
              <small class="termo-help-text">Caso não tenha contador, você poderá informar o responsável fiscal pela empresa.</small>
            </div>
            <div>
              <label class="form-label" for="inputTermoContadorCrc">Número CRC ou CPF *</label>
              <input id="inputTermoContadorCrc" type="text" class="form-input form-input-sm" value="${esc(client.contador_crc_cpf || "")}" placeholder="Ex: CRC-GO 012345/O-0 ou 000.000.000-00" required />
              <small class="termo-help-text"><strong>CRC</strong> significa <strong>Conselho Regional de Contabilidade</strong>. Informe o número do CRC do contador ou o CPF do responsável fiscal.</small>
            </div>
            <div class="termo-contador-btn-wrap">
              <button type="submit" id="btnSaveTermoContador" class="btn-primary-sm">Salvar Contador</button>
            </div>
          </div>
        </form>

        <!-- SUBGRUPO 1: VALIDAÇÕES DE PROCESSOS (TERMO DE ACEITE DA IMPLANTAÇÃO) -->
        <div class="termo-subgroup" data-termo-subgroup="processos">
          <div class="termo-subgroup-header">
            <div>
              <h5>1. Validações de Processos — Termo de Aceite da Implantação</h5>
              <small>Selecione Sim, Não Aplicável ou Não Executado nos itens e depois clique em <strong>Salvar Marcações</strong> para confirmar tudo de uma vez.</small>
            </div>
            <span class="termo-sub-count">${PROCESSOS_ITEMS.filter((i) => termoMap.has(i.key)).length}/${PROCESSOS_ITEMS.length}</span>
          </div>
          <div class="termo-items-list">
            ${renderGroupRows(PROCESSOS_ITEMS)}
          </div>
          ${renderSubgroupFooter("processos", PROCESSOS_ITEMS)}
        </div>

        <!-- SUBGRUPO 2: TERMO DE RESPONSABILIDADE FISCAL E TRIBUTÁRIA -->
        <div class="termo-subgroup" data-termo-subgroup="fiscal">
          <div class="termo-subgroup-header">
            <div>
              <h5>2. Termo de Responsabilidade Fiscal e Tributária</h5>
              <small>Validações fiscais e tributárias acompanhadas pelo contador ou responsável fiscal da empresa. Clique em <strong>Salvar Marcações</strong> ao final.</small>
            </div>
            <span class="termo-sub-count">${FISCAL_ITEMS.filter((i) => termoMap.has(i.key)).length}/${FISCAL_ITEMS.length}</span>
          </div>
          <div class="termo-items-list">
            ${renderGroupRows(FISCAL_ITEMS)}
          </div>
          ${renderSubgroupFooter("fiscal", FISCAL_ITEMS)}
        </div>
      </section>

      <!-- QUADRANTE 2: BANCOS HOMOLOGADOS -->
      <section class="termo-quadrant-card" id="bancosHomologadosQuadrant">
        <div class="termo-quadrant-header">
          <div>
            <span class="termo-eyebrow">INTEGRAÇÕES BANCÁRIAS · TERMO DE LIBERAÇÃO DE VIRADA</span>
            <h4 class="termo-title">Bancos Homologados</h4>
            <p class="termo-subtitle">
              Relação de instituições financeiras homologadas para emissão de boleto e/ou custódia de cheques. As linhas preenchidas aqui serão incluídas automaticamente no PDF oficial do Termo.
            </p>
          </div>
          <div class="termo-header-right">
            <button type="button" id="btnAddBancoRow" class="btn-secondary-light">+ Adicionar Banco</button>
            <button type="button" id="btnSaveBancos" class="btn-primary-sm">Salvar Bancos Homologados</button>
          </div>
        </div>

        <div class="termo-bancos-warning">
          <img src="assets/termo/atencao.jpg" alt="Atenção" class="termo-warn-img" />
          <div>
            <strong>ATENÇÃO!</strong> Caso seja necessário homologar novos bancos ou novas modalidades de integração (boleto e/ou custódia) além dos aqui relacionados, o serviço será prestado (COBRADO) a título de consultoria.
          </div>
        </div>

        <div class="termo-bancos-table-wrap">
          <table class="termo-bancos-table" id="termoBancosTable">
            <thead>
              <tr>
                <th style="width:110px;">Código</th>
                <th>Nome Banco</th>
                <th style="width:140px;">Boleto Bancário</th>
                <th style="width:170px;">Tipo</th>
                <th style="width:130px;">Custódia</th>
                <th style="width:70px;text-align:center;">Ação</th>
              </tr>
            </thead>
            <tbody id="termoBancosTbody">
              ${safeBancos.map((b, idx) => renderBancoRowHtml(b, idx)).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderBancoRowHtml(b = {}, idx = 0) {
    const boletoVal = String(b.boleto || "NÃO").toUpperCase();
    const tipoVal = String(b.tipo || "REGISTRADA").toUpperCase();
    const custodiaVal = String(b.custodia || "NÃO").toUpperCase();
    return `
      <tr data-banco-row="${idx}">
        <td><input type="text" class="form-input form-input-sm banco-inp-codigo" value="${esc(b.codigo || "")}" placeholder="Ex: 001" maxlength="10" /></td>
        <td><input type="text" class="form-input form-input-sm banco-inp-nome" value="${esc(b.nome_banco || "")}" placeholder="Ex: Banco do Brasil" /></td>
        <td>
          <select class="form-input form-input-sm banco-inp-boleto">
            <option value="SIM" ${boletoVal === "SIM" ? "selected" : ""}>SIM</option>
            <option value="NÃO" ${boletoVal !== "SIM" ? "selected" : ""}>NÃO</option>
          </select>
        </td>
        <td>
          <select class="form-input form-input-sm banco-inp-tipo">
            <option value="REGISTRADA" ${tipoVal === "REGISTRADA" ? "selected" : ""}>REGISTRADA</option>
            <option value="S/REGISTRO" ${tipoVal === "S/REGISTRO" ? "selected" : ""}>S/REGISTRO</option>
            <option value="" ${tipoVal === "" ? "selected" : ""}>—</option>
          </select>
        </td>
        <td>
          <select class="form-input form-input-sm banco-inp-custodia">
            <option value="SIM" ${custodiaVal === "SIM" ? "selected" : ""}>SIM</option>
            <option value="NÃO" ${custodiaVal !== "SIM" ? "selected" : ""}>NÃO</option>
          </select>
        </td>
        <td style="text-align:center;">
          <button type="button" class="btn-remove-banco" title="Remover linha">&times;</button>
        </td>
      </tr>
    `;
  }

  // =========================================================
  // CONFIRMATION MODAL (TYPE "CONTINUAR" TO SAVE SUBGROUP)
  // =========================================================
  function openTermoSaveModal({ section, pendingItems, client, onConfirm }) {
    const existing = document.getElementById("termoConfirmModal");
    if (existing) existing.remove();

    const sectionLabel = section === "processos"
      ? "1. Validações de Processos (Termo de Aceite)"
      : "2. Termo de Responsabilidade Fiscal/Tributária";

    const modal = document.createElement("div");
    modal.id = "termoConfirmModal";
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="modal-card modal-edit" style="max-width: 520px;">
        <div class="modal-header">
          <div>
            <span class="modal-routine-badge">${esc(sectionLabel)}</span>
            <h3 class="modal-title">Confirmar e Salvar Marcações?</h3>
          </div>
          <button type="button" class="modal-close" id="btnCloseTermoConfirm">&times;</button>
        </div>
        <form id="termoConfirmForm" class="edit-form" novalidate>
          <div class="phase-confirm-alert">
            <strong>Você está salvando ${pendingItems.length} marcação(ões) no quadrante <u>${esc(sectionLabel)}</u>:</strong>
            <ul style="margin:8px 0 0;padding-left:18px;font-size:12px;color:#334155;max-height:140px;overflow-y:auto;">
              ${pendingItems.map((it) => `<li><strong>Item ${it.item_number}:</strong> ${esc(STATUS_LABELS[it.status] || it.status)}</li>`).join("")}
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

  // =========================================================
  // BIND INTERACTIVE EVENTS ON VISITA DE INSPEÇÃO
  // =========================================================
  function bindQuadrantEvents(rootEl, { client, termoMap, termoLogs, isGp, onReload, onToast, onDraftChange }) {
    if (!rootEl || !client) return;
    const draft = getClientDraft(client.id);

    const rerenderSelf = () => {
      if (typeof onDraftChange === "function") onDraftChange();
    };

    // 1. Stage item choice locally (NO confirmation modal per item)
    rootEl.querySelectorAll("[data-termo-choose]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.termoChoose;
        const status = btn.dataset.termoStatus;
        const resp = termoMap.get(key);
        if (resp && !isGp) return;

        // Toggle draft: clicking the already-staged draft removes it; clicking a value stages it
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

    // 2. Save subgroup button -> opens CONTINUAR modal with validation
    rootEl.querySelectorAll("[data-save-section]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const section = btn.dataset.saveSection;
        const items = section === "processos" ? PROCESSOS_ITEMS : FISCAL_ITEMS;
        const groupShort = section === "processos" ? "Termo Aceite" : "Termo Fiscal";

        const pendingItems = items
          .filter((it) => draft.has(it.key))
          .map((it) => ({
            item_key: it.key,
            item_number: it.number,
            item_label: `[${groupShort}] Item ${it.number}: ${it.text.slice(0, 90)}`,
            status: draft.get(it.key)
          }));

        if (pendingItems.length === 0) {
          onToast("Nenhuma marcação nova ou alterada neste quadrante para salvar.");
          return;
        }

        openTermoSaveModal({
          section,
          pendingItems,
          client,
          onConfirm: async (typedWord) => {
            await window.JWAuth.rpc("jw_save_termo_batch", {
              p_token: window.JWAuth.getToken(),
              p_client_id: client.id,
              p_section: section,
              p_items: pendingItems,
              p_confirmation_text: typedWord
            });
            pendingItems.forEach((it) => draft.delete(it.item_key));
            onToast(`${pendingItems.length} marcação(ões) salva(s) com sucesso!`);
            await onReload();
          }
        });
      });
    });

    // 3. Clear subgroup button (clears drafts for Client; clears drafts + saved DB rows for GP)
    rootEl.querySelectorAll("[data-clear-section]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const section = btn.dataset.clearSection;
        const items = section === "processos" ? PROCESSOS_ITEMS : FISCAL_ITEMS;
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

        const label = section === "processos"
          ? "1. Validações de Processos (Termo de Aceite)"
          : "2. Termo de Responsabilidade Fiscal e Tributária";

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
          onToast(`Todas as marcações do quadrante foram limpas.`);
          await onReload();
        } catch (err) {
          onToast(err.message || "Erro ao limpar marcações do quadrante.");
        }
      });
    });

    // 4. Unmark individual item (GP ONLY)
    rootEl.querySelectorAll("[data-termo-clear]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!isGp) return;
        const key = btn.dataset.termoClear;
        const item = ALL_ITEMS.find((x) => x.key === key);
        if (!item) return;
        if (!window.confirm(`Deseja realmente DESMARCAR o Item ${item.number} do Termo de Liberação de Virada?`)) return;

        draft.delete(key);
        try {
          const groupShort = item.section === "processos" ? "Termo Aceite" : "Termo Fiscal";
          await window.JWAuth.rpc("jw_save_termo_item", {
            p_token: window.JWAuth.getToken(),
            p_client_id: client.id,
            p_section: item.section,
            p_item_key: item.key,
            p_item_number: item.number,
            p_item_label: `[${groupShort}] Item ${item.number}`,
            p_status: "CLEAR",
            p_confirmation_text: ""
          });
          onToast(`Item ${item.number} desmarcado pelo GP.`);
          await onReload();
        } catch (err) {
          onToast(err.message || "Erro ao desmarcar item.");
        }
      });
    });

    // 3. Save mandatory Accountant fields
    const contadorForm = rootEl.querySelector("#termoContadorForm");
    if (contadorForm) {
      const crcInput = rootEl.querySelector("#inputTermoContadorCrc");
      if (crcInput && window.JWMasks) window.JWMasks.attachCpfOrCrcMask(crcInput);
      contadorForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const nome = (rootEl.querySelector("#inputTermoContadorNome").value || "").trim();
        const crc = (crcInput.value || "").trim();
        const btn = rootEl.querySelector("#btnSaveTermoContador");
        if (!nome || !crc) {
          onToast("Preencha o nome do contador e o número CRC ou CPF.");
          return;
        }
        // Validate CPF mathematically when input is purely numeric
        if (!/[a-zA-Z]/.test(crc) && window.JWMasks) {
          const digits = window.JWMasks.onlyDigits(crc);
          if (digits.length === 11 && !window.JWMasks.isValidCpf(crc)) {
            onToast("CPF inválido. Verifique os números digitados.");
            crcInput.focus();
            return;
          }
          if (digits.length === 14 && !window.JWMasks.isValidCnpj(crc)) {
            onToast("CNPJ inválido. Verifique os números digitados.");
            crcInput.focus();
            return;
          }
        }
        btn.disabled = true;
        btn.textContent = "Salvando...";
        try {
          await window.JWAuth.rpc("jw_save_termo_contador", {
            p_token: window.JWAuth.getToken(),
            p_client_id: client.id,
            p_contador_nome: nome,
            p_contador_crc_cpf: crc
          });
          onToast("Dados do Contador / Responsável Fiscal salvos!");
          await onReload();
        } catch (err) {
          onToast(err.message || "Erro ao salvar dados do contador.");
          btn.disabled = false;
          btn.textContent = "Salvar Contador";
        }
      });
    }

    // 4. Bancos Homologados: add row, remove row, save
    const tbody = rootEl.querySelector("#termoBancosTbody");
    const bindRemoveRowBtns = () => {
      if (!tbody) return;
      tbody.querySelectorAll(".btn-remove-banco").forEach((b) => {
        b.onclick = () => {
          const rows = tbody.querySelectorAll("tr");
          if (rows.length <= 1) {
            rows[0].querySelector(".banco-inp-codigo").value = "";
            rows[0].querySelector(".banco-inp-nome").value = "";
            rows[0].querySelector(".banco-inp-boleto").value = "NÃO";
            rows[0].querySelector(".banco-inp-tipo").value = "REGISTRADA";
            rows[0].querySelector(".banco-inp-custodia").value = "NÃO";
          } else {
            b.closest("tr").remove();
          }
        };
      });
    };
    bindRemoveRowBtns();

    const btnAddBanco = rootEl.querySelector("#btnAddBancoRow");
    if (btnAddBanco && tbody) {
      btnAddBanco.addEventListener("click", () => {
        const count = tbody.querySelectorAll("tr").length;
        if (count >= 10) {
          onToast("O documento oficial comporta até 10 instituições financeiras.");
          return;
        }
        tbody.insertAdjacentHTML("beforeend", renderBancoRowHtml({}, count));
        bindRemoveRowBtns();
      });
    }

    const btnSaveBancos = rootEl.querySelector("#btnSaveBancos");
    if (btnSaveBancos && tbody) {
      btnSaveBancos.addEventListener("click", async () => {
        const rows = Array.from(tbody.querySelectorAll("tr")).map((tr) => ({
          codigo: (tr.querySelector(".banco-inp-codigo").value || "").trim(),
          nome_banco: (tr.querySelector(".banco-inp-nome").value || "").trim(),
          boleto: tr.querySelector(".banco-inp-boleto").value || "NÃO",
          tipo: tr.querySelector(".banco-inp-tipo").value || "",
          custodia: tr.querySelector(".banco-inp-custodia").value || "NÃO"
        })).filter((r) => r.codigo || r.nome_banco);

        btnSaveBancos.disabled = true;
        btnSaveBancos.textContent = "Salvando...";
        try {
          await window.JWAuth.rpc("jw_save_termo_bancos", {
            p_token: window.JWAuth.getToken(),
            p_client_id: client.id,
            p_bancos: rows.slice(0, 10)
          });
          onToast(`Bancos Homologados salvos (${rows.length} registro(s))!`);
          await onReload();
        } catch (err) {
          onToast(err.message || "Erro ao salvar Bancos Homologados.");
          btnSaveBancos.disabled = false;
          btnSaveBancos.textContent = "Salvar Bancos Homologados";
        }
      });
    }

    // 5. Emit PDF (GP ONLY)
    const btnEmitPdf = rootEl.querySelector("#btnEmitTermoPdf");
    if (btnEmitPdf && isGp) {
      btnEmitPdf.addEventListener("click", () => {
        openTermoViradaPdf({ client, termoMap, termoLogs });
      });
    }
  }

  // =========================================================
  // EXACT EXCEL-TO-PDF GENERATOR (GP ONLY)
  // Exact pages (1-4 match Excel sheet breaks 28, 66, 110 + Page 5 Audit Log Signature)
  // =========================================================
  function openTermoViradaPdf({ client, termoMap, termoLogs }) {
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
    const contador = client.contador_nome || "";
    const contadorCrc = client.contador_crc_cpf || "";
    const consultor = client.consultor_implantacao || "";

    const rawBancos = Array.isArray(client.termo_bancos) ? client.termo_bancos : [];
    const bancos10 = Array.from({ length: 10 }, (_, idx) => rawBancos[idx] || {
      codigo: "", nome_banco: "", boleto: "", tipo: "", custodia: ""
    });

    const headerRowsHtml = (includeProduto = false) => `
      <table class="xl-header-tbl">
        <colgroup>
          <col style="width:24%" />
          <col style="width:17%" />
          <col style="width:12%" />
          <col style="width:14%" />
          <col style="width:17%" />
          <col style="width:16%" />
        </colgroup>
        <tr>
          <td class="lbl">Código:</td>
          <td class="val">${esc(codigo)}</td>
          <td class="lbl-mid">CNPJ:</td>
          <td class="val" colspan="3">${esc(cnpj)}</td>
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
          <td class="lbl">Contador:</td>
          <td class="val" colspan="3">${esc(contador)}</td>
          <td class="lbl-mid">Número CRC ou CPF:</td>
          <td class="val">${esc(contadorCrc)}</td>
        </tr>
        <tr>
          <td class="lbl">Consultor de Implantação:</td>
          <td class="val" colspan="5">${esc(consultor)}</td>
        </tr>
        ${includeProduto ? `
        <tr>
          <td class="lbl">Produto:</td>
          <td class="val" colspan="5">TOTVS WinThor</td>
        </tr>` : ""}
      </table>
    `;

    const checkBox = (selected, target) => (selected === target ? "( X )" : "( &nbsp; )");

    const buildChecklistRows = (items, isProcessos) =>
      items.map((item) => {
        const resp = termoMap.get(item.key);
        const st = resp ? resp.status : "";
        const showThird = !(isProcessos && item.number === 10 && st !== "NAO_EXECUTADO");
        return `
          <tr>
            <td class="col-item">${item.number}</td>
            <td class="col-desc">${esc(item.text)}</td>
            <td class="col-deacordo">
              <div>${checkBox(st, "SIM")} SIM</div>
              <div>${checkBox(st, "NAO_APLICAVEL")} NÃO APLICÁVEL</div>
              ${showThird ? `<div>${checkBox(st, "NAO_EXECUTADO")} NÃO EXECUTADO</div>` : ""}
            </td>
          </tr>
        `;
      }).join("");

    // Map latest log entry from public.jw_logs per item_key for electronic signature page
    const latestLogByItem = new Map();
    if (Array.isArray(termoLogs)) {
      for (const l of termoLogs) {
        if (l.event_type === "termo_item_marked" && l.item_key) {
          latestLogByItem.set(l.item_key, l);
        }
      }
    }

    const auditSignatureRows = ALL_ITEMS.map((item) => {
      const resp = termoMap.get(item.key);
      const logEntry = latestLogByItem.get(item.key);
      const st = resp ? (STATUS_LABELS[resp.status] || resp.status) : "Não preenchido";
      const actorName = (logEntry && logEntry.actor_name) || (resp && resp.marked_by_name) || "—";
      const actorLogin = (logEntry && logEntry.actor_username) || (resp && resp.marked_by_username) || "—";
      const actorEmail = (logEntry && logEntry.details && logEntry.details.actor_email) || (resp && resp.marked_by_email) || "";
      const ts = (logEntry && logEntry.created_at) || (resp && resp.marked_at) || "";
      const groupName = item.section === "processos" ? "Termo de Aceite" : "Fiscal/Tributária";
      return `
        <tr>
          <td style="text-align:center;font-weight:700;">${esc(groupName)}</td>
          <td style="text-align:center;font-weight:700;">${item.number}</td>
          <td>${esc(item.text.slice(0, 92))}${item.text.length > 92 ? "..." : ""}</td>
          <td style="text-align:center;font-weight:700;">${esc(st)}</td>
          <td>
            <strong>${esc(actorName)}</strong>
            ${actorLogin !== "—" ? `<div style="font-size:8px;color:#444;">${esc(actorLogin)}${actorEmail ? ` · ${esc(actorEmail)}` : ""}</div>` : ""}
          </td>
          <td style="text-align:center;white-space:nowrap;">${ts ? esc(formatDateTimeBr(ts)) : "—"}</td>
        </tr>
      `;
    }).join("");

    const gpIssuer = window.JWAuth.getAccount();
    const gpIssuerName = gpIssuer ? (gpIssuer.contact_name || gpIssuer.username) : "GP TOTVS";

    const pdfClientName = String(razaoSocial || nomeFantasia || "CLIENTE").trim().toUpperCase();
    const pdfFileTitle = `TERMO DE LIBERAÇÃO DE VIRADA - ${pdfClientName}`;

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
      font-size: 9.5pt;
    }

    /* SCREEN PREVIEW TOOLBAR (HIDDEN ON PRINT) */
    .pdf-toolbar {
      position: sticky;
      top: 0;
      z-index: 99;
      background: #0B1F35;
      color: #FFFFFF;
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
    }
    .pdf-toolbar-title {
      font-size: 14px;
      font-weight: 700;
    }
    .pdf-toolbar-title small {
      display: block;
      font-size: 11.5px;
      font-weight: 400;
      color: #CBD5E1;
      margin-top: 2px;
    }
    .pdf-toolbar-actions {
      display: flex;
      gap: 10px;
    }
    .pdf-btn {
      padding: 9px 18px;
      border-radius: 999px;
      border: none;
      font-family: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .pdf-btn-print {
      background: #00C8FF;
      color: #0B1F35;
    }
    .pdf-btn-close {
      background: rgba(255,255,255,0.14);
      color: #FFFFFF;
    }

    /* SHEET CONTAINER (SIMULATES EXACT A4 — MATCHES PRINT 1:1) */
    .xl-sheet {
      width: 210mm;
      height: 296mm;
      margin: 18px auto;
      padding: 9mm 8mm 9mm 12mm;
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
      .pdf-toolbar {
        display: none !important;
      }
      .xl-sheet {
        width: 210mm;
        height: 296mm;
        margin: 0;
        padding: 9mm 8mm 9mm 12mm;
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

    /* PAGE 1 TITLE BANNER (#434343) */
    .xl-top-banner {
      background: #434343;
      border: 1px solid #000000;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    .xl-top-banner-title {
      font-size: 17pt;
      font-weight: 700;
      color: #FFFFFF;
      letter-spacing: 0.01em;
    }
    .xl-top-banner-title .accent-blue {
      color: #00A2E8;
    }
    .xl-top-banner img {
      height: 34px;
      width: auto;
      display: block;
    }

    /* GRAY SECTION BARS (#D8D8D8) */
    .xl-section-bar {
      background: #D8D8D8;
      border: 1px solid #000000;
      text-align: center;
      font-weight: 700;
      font-size: 11.5pt;
      padding: 4px 8px;
    }

    /* CLIENT HEADER TABLE */
    .xl-header-tbl {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
      font-size: 8.8pt;
    }
    .xl-header-tbl td {
      border: 1px solid #000000;
      padding: 2.5px 6px;
      height: 18px;
      vertical-align: middle;
    }
    .xl-header-tbl td.lbl {
      background: #E5E5E5;
      text-align: right;
      font-weight: 400;
    }
    .xl-header-tbl td.lbl-mid {
      background: #F2F2F2;
      text-align: center;
      font-weight: 400;
    }
    .xl-header-tbl td.val {
      background: #FFFFFF;
      font-weight: 700;
      color: #111111;
    }

    /* BANCOS HOMOLOGADOS TABLE (PAGE 1) */
    .xl-bancos-sub {
      background: #D8D8D8;
      border: 1px solid #000000;
      text-align: center;
      font-weight: 700;
      font-size: 8.5pt;
      padding: 4px 6px;
      margin-top: 8px;
    }
    .xl-bancos-tbl {
      width: 100%;
      border-collapse: collapse;
      font-size: 8pt;
    }
    .xl-bancos-tbl th {
      background: #D8D8D8;
      border: 1px solid #000000;
      padding: 3px 4px;
      font-weight: 700;
      text-align: center;
      line-height: 1.15;
    }
    .xl-bancos-tbl td {
      border: 1px solid #000000;
      padding: 2.5px 5px;
      height: 18.5px;
      text-align: center;
      vertical-align: middle;
    }
    .xl-bancos-tbl td.td-nome {
      text-align: left;
    }
    .xl-bancos-obs {
      vertical-align: middle !important;
      text-align: center !important;
      padding: 8px 10px !important;
      font-weight: 700;
      font-size: 8.4pt;
      line-height: 1.3;
    }
    .xl-bancos-obs img {
      width: 44px;
      height: auto;
      display: block;
      margin: 0 auto 6px;
    }

    /* PAGE 2: OBSERVAÇÕES */
    .xl-obs-outer {
      border: 1px solid #000000;
      border-top: none;
      flex: 1;
      padding: 24mm 12mm 16mm 4mm;
    }
    .xl-obs-inner {
      border: 1px solid #000000;
      padding: 10px 12px 18px;
      font-size: 8.6pt;
      line-height: 1.4;
      color: #000000;
    }
    .xl-obs-inner .obs-title {
      text-align: center;
      font-weight: 700;
      text-decoration: underline;
      margin-bottom: 10px;
      font-size: 9.2pt;
    }
    .xl-obs-inner p {
      margin: 0 0 11px;
      text-align: left;
    }
    .xl-obs-inner .u-b {
      font-weight: 700;
      text-decoration: underline;
    }

    /* PAGES 3 & 4: CHECKLIST TABLE */
    .xl-decl-text {
      font-size: 8.4pt;
      margin: 4px 0;
      line-height: 1.25;
    }
    .xl-check-tbl {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.4pt;
      line-height: 1.2;
    }
    .xl-check-tbl th {
      background: #D8D8D8;
      border: 1px solid #000000;
      padding: 3px 5px;
      font-size: 8.4pt;
      font-weight: 700;
      text-align: center;
    }
    .xl-check-tbl td {
      border: 1px solid #000000;
      padding: 2px 5px;
      vertical-align: middle;
    }
    .xl-check-tbl td.col-item {
      width: 42px;
      text-align: center;
      font-weight: 700;
      font-size: 8.5pt;
    }
    .xl-check-tbl td.col-desc {
      text-align: left;
    }
    .xl-check-tbl td.col-deacordo {
      width: 122px;
      white-space: nowrap;
      font-size: 7.1pt;
      line-height: 1.32;
      font-weight: 600;
    }

    /* OBSERVATIONS & WARNING BOX UNDER CHECKLIST */
    .xl-obs-notes {
      border: 1px solid #000000;
      border-top: none;
      padding: 4px 8px 6px 46px;
      font-size: 7.1pt;
      line-height: 1.25;
    }
    .xl-obs-notes .note-head {
      font-weight: 700;
      text-decoration: underline;
      margin-bottom: 2px;
    }
    .xl-obs-notes p {
      margin: 0 0 4px;
    }
    .xl-obs-notes p:last-child {
      margin-bottom: 0;
    }

    .xl-atencao-row {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.1pt;
      line-height: 1.25;
    }
    .xl-atencao-row td {
      border: 1px solid #000000;
      border-top: none;
      padding: 4px 6px;
      vertical-align: middle;
    }
    .xl-atencao-row td.ico-col {
      width: 58px;
      text-align: center;
    }
    .xl-atencao-row td.ico-col img {
      width: 46px;
      height: auto;
      display: block;
      margin: 0 auto;
    }
    .xl-atencao-row p {
      margin: 0 0 4px;
      font-weight: 700;
    }
    .xl-atencao-row p:last-child {
      margin-bottom: 0;
    }

    /* SIGNATURE BLOCK WITH STAMP + CURSIVE SIGNATURES */
    .xl-sig-box {
      border: 1px solid #000000;
      border-top: none;
      flex: 1 1 auto;
      padding: 6px 18px 10px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .xl-stamp-wrap {
      text-align: center;
      margin: 2px 0 4px;
    }
    .xl-stamp-wrap img {
      height: 78px;
      width: auto;
      display: inline-block;
    }
    .xl-sig-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      column-gap: 32px;
      row-gap: 14px;
      margin-top: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .xl-sig-cell {
      text-align: center;
    }
    .xl-sig-cursive {
      font-family: "Dancing Script", "Brush Script MT", "Segoe Script", cursive;
      font-size: 16.5pt;
      font-weight: 700;
      color: #0F172A;
      min-height: 24px;
      line-height: 1.08;
      padding-bottom: 2px;
    }
    .xl-sig-date-val {
      font-size: 10.5pt;
      font-weight: 700;
      color: #000000;
      min-height: 24px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 3px;
    }
    .xl-sig-line {
      border-top: 1px solid #000000;
      padding-top: 3px;
      font-size: 7.5pt;
      color: #000000;
    }

    .xl-rq-footer {
      display: flex;
      justify-content: space-between;
      font-size: 7.5pt;
      padding-top: 4px;
      margin-top: 2px;
      color: #000000;
      flex-shrink: 0;
    }

    /* COMPACT RHYTHM FOR PAGE 4 (11 ITEMS + EXTRA HEADER ROW + 4 OBSERVATIONS) */
    .xl-sheet-p4 {
      padding: 7mm 8mm 7mm 12mm !important;
    }
    .xl-sheet-p4 .xl-section-bar {
      margin-bottom: 4px !important;
      padding: 3px 8px;
      font-size: 11pt;
    }
    .xl-sheet-p4 .xl-header-tbl {
      margin-bottom: 4px;
      font-size: 8.3pt;
    }
    .xl-sheet-p4 .xl-header-tbl td {
      padding: 1.5px 6px;
      height: 15px;
    }
    .xl-sheet-p4 .xl-decl-text {
      font-size: 8pt;
      margin: 2px 0 3px;
      line-height: 1.18;
    }
    .xl-sheet-p4 .xl-check-tbl {
      font-size: 6.95pt;
      line-height: 1.14;
    }
    .xl-sheet-p4 .xl-check-tbl th {
      padding: 2px 5px;
      font-size: 8pt;
    }
    .xl-sheet-p4 .xl-check-tbl td {
      padding: 1.6px 5px;
    }
    .xl-sheet-p4 .xl-check-tbl td.col-deacordo {
      font-size: 6.8pt;
      line-height: 1.22;
    }
    .xl-sheet-p4 .xl-obs-notes {
      padding: 3px 8px 4px 36px;
      font-size: 6.75pt;
      line-height: 1.18;
    }
    .xl-sheet-p4 .xl-obs-notes p {
      margin: 0 0 2px;
    }
    .xl-sheet-p4 .xl-sig-box {
      padding: 4px 18px 8px;
    }
    .xl-sheet-p4 .xl-stamp-wrap {
      margin: 2px 0;
    }
    .xl-sheet-p4 .xl-stamp-wrap img {
      height: 62px;
    }
    .xl-sheet-p4 .xl-sig-grid {
      row-gap: 10px;
      margin-top: 2px;
    }
    .xl-sheet-p4 .xl-sig-cursive {
      font-size: 15.5pt;
      min-height: 22px;
      line-height: 1.06;
    }
    .xl-sheet-p4 .xl-sig-date-val {
      font-size: 10pt;
      min-height: 22px;
    }
    .xl-sheet-p4 .xl-sig-line {
      padding-top: 2px;
      font-size: 7.2pt;
    }

    /* PAGE 5: ELECTRONIC SIGNATURE AUDIT LOGS TABLE */
    .xl-audit-intro {
      font-size: 8.2pt;
      line-height: 1.4;
      margin: 8px 0 10px;
      padding: 8px 10px;
      border: 1px solid #000000;
      background: #F8FAFC;
    }
    .xl-audit-tbl {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.2pt;
      line-height: 1.25;
    }
    .xl-audit-tbl th {
      background: #D8D8D8;
      border: 1px solid #000000;
      padding: 4px 5px;
      text-align: center;
      font-weight: 700;
    }
    .xl-audit-tbl td {
      border: 1px solid #000000;
      padding: 3px 5px;
      vertical-align: middle;
    }
  </style>
</head>
<body>
  <!-- ================= PÁGINA 1: CAPA + CABEÇALHO + BANCOS HOMOLOGADOS ================= -->
  <section class="xl-sheet">
    <div class="xl-top-banner">
      <div class="xl-top-banner-title">
        Termo de Liberacao Da Virada <span class="accent-blue">- Essencial I</span>
      </div>
      <img src="assets/termo/logo-totvs-termo.png" alt="TOTVS" />
    </div>

    ${headerRowsHtml(false)}

    <div class="xl-section-bar" style="margin-top:8px;">Bancos Homologados</div>

    <div class="xl-bancos-sub">RELAÇÃO DE INSTITUIÇÕES FINANCEIRAS HOMOLOGADAS PARA EMISSÃO DE BOLETO/CUSTÓDIA DE CHEQUES</div>
    <table class="xl-bancos-tbl">
      <colgroup>
        <col style="width:10%" />
        <col style="width:17%" />
        <col style="width:14%" />
        <col style="width:18%" />
        <col style="width:11%" />
        <col style="width:30%" />
      </colgroup>
      <thead>
        <tr>
          <th>CÓDIGO</th>
          <th>NOME BANCO</th>
          <th>BOLETO BANCÁRIO<br />SIM - NÃO</th>
          <th>TIPO<br />REGISTRADA - S/REGISTRO</th>
          <th>CUSTÓDIA<br />SIM-NÃO</th>
          <th>OBSERVAÇÃO</th>
        </tr>
      </thead>
      <tbody>
        ${bancos10.map((b, i) => `
          <tr>
            <td>${esc(b.codigo)}</td>
            <td class="td-nome">${esc(b.nome_banco)}</td>
            <td>${esc(b.boleto)}</td>
            <td>${esc(b.tipo)}</td>
            <td>${esc(b.custodia)}</td>
            ${i === 0 ? `
              <td class="xl-bancos-obs" rowspan="10">
                <img src="assets/termo/atencao.jpg" alt="ATENÇÃO!" />
                Caso seja necessário homologar novos bancos ou novas modalidades de integração (boleto e/ou custódia) além dos aqui relacionados, o serviço será prestado (COBRADO) a título de consultoria.
              </td>` : ""}
          </tr>
        `).join("")}
      </tbody>
    </table>

    <div style="margin-top:auto;">
      <div class="xl-rq-footer" style="border-top:1px solid #000000;">
        <span>Registro de Qualidade - RQ</span>
        <span>Página 1 de 5 · V 1.1</span>
      </div>
    </div>
  </section>

  <!-- ================= PÁGINA 2: OBSERVAÇÕES / ATENÇÃO CLIENTE ================= -->
  <section class="xl-sheet">
    <div class="xl-section-bar">Observações</div>
    <div class="xl-obs-outer">
      <div class="xl-obs-inner">
        <div class="obs-title">ATENÇÃO CLIENTE</div>
        <p>1) Caso necessite emitir cupons fiscais, antes de continuar, certifique-se que a <span class="u-b">versão</span> da rotina de frente de loja utilizada está credenciada no <span class="u-b">PAF</span> junto ao SEFAZ do seu estado. A utilização da versão incorreta acarretará em auto de infração a legislação tributária, sujeito a multa e processo. Consulte seu contador para maiores detalhes.</p>
        <p>2) Em decorrência da troca de sistema, para emissão de cupom fiscal ou nota fiscal eletrônica, verifique junto ao SEFAZ do seu estado quanto a necessidade de apresentação da <span class="u-b">DECLARAÇÃO CONJUNTA</span> ou outro documento de autorização para utilização do software. Consulte seu contador para maiores detalhes.</p>
        <p>3) Antes de prosseguir, certifique-se de que a homologação dos boletos de cobrança magnética de todos os bancos tenha sido concluída. Este procedimento é indispensável para garantir que os créditos sejam realizados corretamente em sua conta corrente. O tempo para execução da homologação é variável de acordo com os processos de cada instituição financeira. A impossibilidade de emitir/receber os boletos inviabilizará suas operações, e poderá levar a perda de receita.</p>
      </div>
    </div>
    <div class="xl-rq-footer">
      <span>Registro de Qualidade - RQ</span>
      <span>Página 2 de 5 · V 1.1</span>
    </div>
  </section>

  <!-- ================= PÁGINA 3: TERMO DE ACEITE DA IMPLANTAÇÃO ================= -->
  <section class="xl-sheet">
    <div class="xl-section-bar" style="margin-bottom:6px;">Termo de Aceite da Implantação</div>
    ${headerRowsHtml(false)}
    <div class="xl-decl-text">Por meio deste termo de aceite, o contratante supra identificado declara que:</div>

    <table class="xl-check-tbl">
      <thead>
        <tr>
          <th>ITEM</th>
          <th>DESCRIÇÃO</th>
          <th>DE ACORDO</th>
        </tr>
      </thead>
      <tbody>
        ${buildChecklistRows(PROCESSOS_ITEMS, true)}
      </tbody>
    </table>

    <div class="xl-obs-notes">
      <div class="note-head">OBSERVAÇÕES:</div>
      <p>- Em caso de projeto sem a etapa "<u>INSPEÇÃO II</u>" ou projeto onde a mesma seja executada após a etapa "<u>VIRADA</u>", é obrigatória a coleta de aceite de todos os envolvidos neste documento, e nenhum item acima poderá ser marcado como "<u>NÃO EXECUTADO</u>";</p>
      <p>- Se houver qualquer item acima marcado como "NÃO EXECUTADO", fica proibida a realização da etapa "VIRADA" sem o devido preenchimento e coleta de aceite dos envolvidos no "RQ.IMS.017.2 - Termo de Liberação da Virada - Essencial II" até a conclusão da etapa "INSPEÇÃO II";</p>
    </div>

    <table class="xl-atencao-row">
      <tr>
        <td class="ico-col"><img src="assets/termo/atencao.jpg" alt="ATENÇÃO!" /></td>
        <td>
          <p>Declaro estar ciente que o servidor de produção, após a virada, não pode ser utilizado para a replicação de trinamento de conteúdo para as filiais da empresa. É necessário possuir um servidor de treinamento ou teste para tal finalidade, pois, as informações inseridas no servidor de produção não podem ser removidas após a virada da primeira unidade da empresa.</p>
          <p>Declaro estar ciente que a Totvs não se responsabiliza por problemas judiciais e tributários provenientes da migração de estoque. Estou ciente da minha responsabilidade em fornecer os dados para a migração.</p>
        </td>
      </tr>
    </table>

    <div class="xl-sig-box">
      <div class="xl-stamp-wrap">
        <img src="assets/termo/stamp-metodo-qa.png" alt="MÉTODO QA" />
      </div>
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

    <div class="xl-rq-footer">
      <span>Registro de Qualidade - RQ</span>
      <span>Página 3 de 5 · V 1.1</span>
    </div>
  </section>

  <!-- ================= PÁGINA 4: TERMO DE RESPONSABILIDADE FISCAL/TRIBUTÁRIA ================= -->
  <section class="xl-sheet xl-sheet-p4">
    <div class="xl-section-bar" style="margin-bottom:6px;">Termo de Responsabilidade Fiscal/Tributária</div>
    ${headerRowsHtml(true)}
    <div class="xl-decl-text">Por meio deste termo de aceite, o contratante supra identificado, aqui devidamente representado por profissional contabilista de sua livre escolha e confiança, declara que:</div>

    <table class="xl-check-tbl">
      <thead>
        <tr>
          <th>ITEM</th>
          <th>DESCRIÇÃO</th>
          <th>DE ACORDO</th>
        </tr>
      </thead>
      <tbody>
        ${buildChecklistRows(FISCAL_ITEMS, false)}
      </tbody>
    </table>

    <div class="xl-obs-notes">
      <div class="note-head">OBSERVAÇÕES:</div>
      <p>- Em caso de projeto sem a etapa "<u>INSPEÇÃO II</u>" ou projeto onde a mesma seja executada após a etapa "<u>VIRADA</u>", é obrigatória a coleta de aceite de todos os envolvidos neste documento, e nenhum item acima poderá ser marcado como "<u>NÃO EXECUTADO</u>";</p>
      <p>- Se houver qualquer item acima marcado como "<u>NÃO EXECUTADO</u>", fica proibida a realização da etapa "VIRADA" sem o devido preenchimento e coleta de aceite dos envolvidos no "<u>RQ.IMS.017.2 - Termo de Liberação da Virada - Essencial II</u>" até a conclusão da etapa "<u>INSPEÇÃO II</u>";</p>
      <p>- A coleta do aceite do contador nesse documento só é dispensável caso a mesma seja realizada no "<u>RQ.IMS.017.2 - Termo de Liberação da Virada - Essencial II</u>" em concordância com as regras anteriores;</p>
      <p>- É obrigatório colher o aceite de todos os envolvidos no quadro abaixo;</p>
    </div>

    <div class="xl-sig-box">
      <div class="xl-stamp-wrap">
        <img src="assets/termo/stamp-servico-qa.png" alt="SERVIÇO DE QA" />
      </div>
      <div class="xl-sig-grid">
        <div class="xl-sig-cell">
          <div class="xl-sig-cursive">${esc(proprietario)}</div>
          <div class="xl-sig-line">assinatura do(a) proprietário(a) ou pessoa autorizada</div>
        </div>
        <div class="xl-sig-cell">
          <div class="xl-sig-cursive">${esc(contador)}</div>
          <div class="xl-sig-line">assinatura do(a) contador(a)</div>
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

    <div class="xl-rq-footer">
      <span>Registro de Qualidade - RQ</span>
      <span>V 1.0</span>
    </div>
  </section>

  <!-- ================= PÁGINA 5: ASSINATURA ELETRÔNICA & REGISTRO DE LOGS ================= -->
  <section class="xl-sheet">
    <div class="xl-top-banner" style="margin-bottom:8px;">
      <div class="xl-top-banner-title" style="font-size:13pt;">
        Registro Eletrônico de Aceite e Auditoria <span class="accent-blue">— Assinatura Digital</span>
      </div>
      <img src="assets/termo/logo-totvs-termo.png" alt="TOTVS" style="height:28px;" />
    </div>

    <div class="xl-audit-intro">
      <strong>Comprovante Eletrônico de Validação do Termo de Liberação de Virada</strong><br />
      Empresa: <strong>${esc(razaoSocial)}</strong> ${cnpj ? `· CNPJ: <strong>${esc(cnpj)}</strong>` : ""} · Código: <strong>${esc(codigo || "—")}</strong><br />
      Contador / Resp. Fiscal: <strong>${esc(contador || "—")}</strong> (${esc(contadorCrc || "—")}) · Consultor: <strong>${esc(consultor || "—")}</strong><br />
      Documento emitido eletronicamente pelo GP <strong>${esc(gpIssuerName)}</strong> em <strong>${esc(emittedAtStr)}</strong> com base nos registros imutáveis da tabela de logs (<code>public.jw_logs</code>).
    </div>

    <table class="xl-audit-tbl">
      <thead>
        <tr>
          <th style="width:82px;">Grupo</th>
          <th style="width:32px;">Item</th>
          <th>Atividade Validada</th>
          <th style="width:82px;">Marcação</th>
          <th style="width:140px;">Marcado / Assinado Por</th>
          <th style="width:108px;">Data e Horário</th>
        </tr>
      </thead>
      <tbody>
        ${auditSignatureRows}
      </tbody>
    </table>

    <div style="margin-top:auto;">
      <div class="xl-rq-footer" style="border-top:1px solid #000000;">
        <span>Registro Eletrônico de Auditoria · Jornada de Implantação WinThor — TOTVS Oeste</span>
        <span>Página 5 de 5 · Emitido em ${esc(emittedAtStr)}</span>
      </div>
    </div>
  </section>
</body>
</html>`;

    const existingOverlay = document.getElementById("termoPdfPreviewOverlay");
    if (existingOverlay) existingOverlay.remove();

    const overlay = document.createElement("div");
    overlay.id = "termoPdfPreviewOverlay";
    overlay.className = "termo-pdf-overlay";
    overlay.innerHTML = `
      <div class="termo-pdf-topbar">
        <div class="termo-pdf-topbar-title">
          <strong>Termo de Liberação da Virada — ${esc(razaoSocial)}</strong>
          <small>Layout fiel ao modelo oficial (4 páginas + Página 5 de Assinatura Eletrônica via Logs). Clique em "Imprimir / Salvar PDF".</small>
        </div>
        <div class="termo-pdf-topbar-actions">
          <button type="button" id="btnPrintTermoIframe" class="termo-pdf-btn-print">Imprimir / Salvar PDF</button>
          <button type="button" id="btnCloseTermoOverlay" class="termo-pdf-btn-close">Fechar</button>
        </div>
      </div>
      <iframe id="termoPdfPreviewFrame" class="termo-pdf-iframe" title="Pré-visualização do Termo de Liberação da Virada"></iframe>
    `;
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    const iframe = overlay.querySelector("#termoPdfPreviewFrame");
    iframe.srcdoc = docHtml;

    const closeOverlay = () => {
      document.body.style.overflow = "";
      overlay.remove();
    };

    overlay.querySelector("#btnCloseTermoOverlay").addEventListener("click", closeOverlay);
    overlay.querySelector("#btnPrintTermoIframe").addEventListener("click", () => {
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

  window.JWTermoVirada = {
    PROCESSOS_ITEMS,
    FISCAL_ITEMS,
    ALL_ITEMS,
    STATUS_LABELS,
    getProgressStats,
    hasContadorFilled,
    renderQuadrantsHtml,
    bindQuadrantEvents,
    openTermoViradaPdf
  };
})();
