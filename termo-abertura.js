(() => {
  const PDFJS_CDN = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  const PDFJS_WORKER = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadPdfJs() {
    return new Promise((resolve, reject) => {
      if (window.pdfjsLib) {
        resolve(window.pdfjsLib);
        return;
      }
      const s = document.createElement("script");
      s.src = PDFJS_CDN;
      s.async = true;
      s.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
          resolve(window.pdfjsLib);
        } else {
          reject(new Error("Não foi possível inicializar o leitor de PDF."));
        }
      };
      s.onerror = () => reject(new Error("Falha ao carregar o leitor de PDF (verifique a conexão)."));
      document.head.appendChild(s);
    });
  }

  async function extractTextFromPdf(file) {
    const pdfjsLib = await loadPdfJs();
    const buf = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
    const pages = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const tc = await page.getTextContent();
      const text = tc.items.map((it) => it.str).join(" ");
      pages.push(text);
    }
    return pages.join("\n");
  }

  function parseProposalText(rawText) {
    const text = String(rawText || "").replace(/\s+/g, " ").trim();
    const pick = (re) => {
      const m = text.match(re);
      return m && m[1] ? m[1].trim() : "";
    };

    const proposta = pick(/Proposta\s*N[ºo°.]?:?\s*([A-Z0-9-]{4,30})/i);
    const clienteRaw = pick(/RAZ[ÃA]O\s+SOCIAL:\s*([A-Z0-9À-Ü .,&\/-]{3,120}?)(?=\s+(?:NOME\s+FANTASIA|LOGRADOURO|CIDADE|CNPJ))/i)
      || pick(/Cliente:\s*(?:[A-Z0-9]+\s*[–-]\s*)?([A-Z0-9À-Ü .,&\/-]{3,120}?)(?=\s+(?:Gerente|Executivo|Data|Unidade))/i);
    const cnpj = pick(/CNPJ(?:\/MF)?:\s*(\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2})/i);
    const unidade = pick(/Unidade\s+TOTVS\s+OESTE:\s*([A-ZÀ-Ü ]{3,40}?)(?=\s+HASH|\s+TOTVS:|$)/i) || "TOTVS OESTE";
    const contatoNome = pick(/CONTATO:\s*([A-Za-zÀ-ÿ .'-]{2,80}?)(?=\s+(?:TELEFONE|E-MAIL|ENDERE[ÇC]O))/i);
    const contatoTel = pick(/TELEFONE:\s*(\(\d{2}\)\s*[\d\s-]{8,14})/i);
    const contatoEmail = pick(/E-MAIL:\s*([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/i);

    // Count unique CNPJs in "Empresas e Unidades" (excluding TOTVS Oeste CNPJ 39.920.879/0001-25)
    const allCnpjs = Array.from(new Set(text.match(/\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/g) || []))
      .filter((c) => !c.startsWith("39.920.879"));
    const qtdUnidades = allCnpjs.length > 0 ? String(allCnpjs.length) : "1";

    // Detect trainings and additional modules
    const treinamentos = [];
    if (/TREINAMENTO\s+ESSENCIAL\s+I(?!I)/i.test(text)) treinamentos.push("Treinamento Essencial I");
    if (/TREINAMENTO\s+ESSENCIAL\s+II/i.test(text)) treinamentos.push("Treinamento Essencial II");
    const hasWms = /\bWMS\b/i.test(text);
    if (hasWms) treinamentos.push("WMS");

    const modulos = [];
    if (/M[ÓO]DULO\s+DE\s+IMPORTA[ÇC][ÃA]O/i.test(text)) modulos.push("Módulo de Importação");
    if (/CT-?E/i.test(text) && /MDF-?E/i.test(text)) modulos.push("Parametrização de CT-e e MDF-e");
    const bancosMatch = text.match(/CNAB\)\s*:\s*([A-Za-zÀ-ÿ ,&]+?)(?=\s+(?:DISTRIBUICAO|TREINAMENTO|Pr[ée]-cadastros|$))/i);
    const bancosCnab = bancosMatch && bancosMatch[1] ? bancosMatch[1].trim() : "";

    return {
      proposta,
      cliente: clienteRaw,
      cnpj,
      unidade,
      contatoNome,
      contatoTel,
      contatoEmail,
      qtdUnidades,
      treinamentos: treinamentos.join(", ") || "Treinamento Essencial I",
      modulos: modulos.join(", "),
      bancosCnab,
      hasWms
    };
  }

  function renderQuadrantHtml({ client }) {
    if (!client) return "";
    const todayStr = new Date().toLocaleDateString("pt-BR");
    const acc = window.JWAuth ? window.JWAuth.getAccount() : null;
    const defaultGp = (acc && acc.role === "gp") ? (acc.contact_name || acc.username) : "";

    return `
      <section class="termo-quadrant-card" id="termoAberturaQuadrant">
        <div class="termo-quadrant-header">
          <div>
            <span class="termo-eyebrow">DOCUMENTO DE ABERTURA · ETAPA KICKOFF (GP &amp; CONSULTOR)</span>
            <h4 class="termo-title">Plano de Projeto / Termo de Abertura (Word)</h4>
            <p class="termo-subtitle">
              Importe o <strong>PDF da Proposta Comercial de Serviços</strong> para preencher automaticamente os dados no documento. O arquivo é gerado em <strong>Word (.doc)</strong> para que o consultor possa completar o restante depois.
            </p>
          </div>
          <div class="termo-header-right" style="display:flex;gap:8px;flex-wrap:wrap;">
            <label class="btn-secondary-light" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
              <span>📄 Importar Proposta (PDF)</span>
              <input id="inputTaProposalPdf" type="file" accept="application/pdf,.pdf" style="display:none;" />
            </label>
            <button type="button" id="btnExportTaWord" class="btn-primary-sm">
              ⬇ Gerar Plano de Projeto (Word)
            </button>
          </div>
        </div>

        <p id="taParseStatus" style="display:none;margin:0 0 12px;padding:8px 12px;border-radius:8px;background:#E0F2FE;color:#0369A1;font-size:12.5px;font-weight:600;"></p>

        <div class="gp-form-grid" style="margin-top:8px;">
          <div>
            <label class="form-label" for="taCliente">Nome do Cliente</label>
            <input id="taCliente" type="text" class="form-input form-input-sm" value="${esc(client.razao_social || client.company_name || "")}" />
          </div>
          <div>
            <label class="form-label" for="taProposta">Proposta Comercial</label>
            <input id="taProposta" type="text" class="form-input form-input-sm" value="" placeholder="Ex: PB070826RP" />
          </div>
          <div>
            <label class="form-label" for="taCodCliente">Código do Cliente</label>
            <input id="taCodCliente" type="text" class="form-input form-input-sm" value="${esc(client.codigo_cliente || "")}" />
          </div>
          <div>
            <label class="form-label" for="taCodProjeto">Código do Projeto</label>
            <input id="taCodProjeto" type="text" class="form-input form-input-sm" value="${esc(client.project_code || "")}" />
          </div>
          <div>
            <label class="form-label" for="taUnidade">Unidade TOTVS</label>
            <input id="taUnidade" type="text" class="form-input form-input-sm" value="TOTVS OESTE" />
          </div>
          <div>
            <label class="form-label" for="taData">Data</label>
            <input id="taData" type="text" class="form-input form-input-sm" value="${esc(todayStr)}" />
          </div>
          <div>
            <label class="form-label" for="taGpTotvs">Gerente/Coordenador TOTVS</label>
            <input id="taGpTotvs" type="text" class="form-input form-input-sm" value="${esc(defaultGp)}" placeholder="Nome do GP TOTVS" />
          </div>
          <div>
            <label class="form-label" for="taGpCliente">Gerente/Coordenador Cliente</label>
            <input id="taGpCliente" type="text" class="form-input form-input-sm" value="${esc(client.gerente_projeto_cliente || client.proprietario || client.contact_name || "")}" />
          </div>
          <div>
            <label class="form-label" for="taContatoEmail">E-mail do Contato (Cliente)</label>
            <input id="taContatoEmail" type="text" class="form-input form-input-sm" value="${esc(client.email || "")}" />
          </div>
          <div>
            <label class="form-label" for="taContatoTel">Telefone do Contato (Cliente)</label>
            <input id="taContatoTel" type="text" class="form-input form-input-sm" value="" placeholder="Ex: (45) 99984-0772" />
          </div>
          <div>
            <label class="form-label" for="taQtdUnidades">Qtd. Unidades</label>
            <input id="taQtdUnidades" type="text" class="form-input form-input-sm" value="1" />
          </div>
          <div>
            <label class="form-label" for="taTreinamentos">Treinamentos Contratados</label>
            <input id="taTreinamentos" type="text" class="form-input form-input-sm" value="${client.include_treino2 ? "Treinamento Essencial I, Treinamento Essencial II" : "Treinamento Essencial I"}${client.include_wms ? ", WMS" : ""}" />
          </div>
          <div style="grid-column: 1 / -1;">
            <label class="form-label" for="taModulos">Módulos / Integrações Adicionais</label>
            <input id="taModulos" type="text" class="form-input form-input-sm" value="" placeholder="Ex: Módulo de Importação, CT-e/MDF-e, CNAB (preenchido ao importar a proposta)" />
          </div>
        </div>
        <small style="display:block;margin-top:10px;color:#64748B;font-size:12px;">
          Padrão aplicado no Word: <strong>1 servidor</strong> · <strong>sem total de horas</strong> · <strong>participantes livres (in loco)</strong> · seções <strong>1.6, 1.7, 1.8 e Seção 2</strong> em branco para preenchimento pelo consultor.
        </small>
      </section>
    `;
  }

  function buildWordDocHtml(d) {
    const wmsBlock = d.hasWms
      ? `<p>• O WinThor WMS é composto de aproximadamente 100 rotinas das quais serão treinadas neste projeto somente as relacionadas no documento "RQ.EXI.001.3 - Plano de Acompanhamento de Projeto WinThor WMS".</p><p>• Foi contratado junto a Totvs o Treinamento de WMS in loco.</p>`
      : "";

    return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8" />
<title>Plano de Projeto - ${esc(d.cliente)}</title>
<style>
  body { font-family: Arial, Calibri, sans-serif; font-size: 10pt; color: #1F2937; }
  h1 { color: #00A2E8; font-size: 18pt; margin-bottom: 6pt; }
  h2 { color: #00A2E8; font-size: 13pt; margin-top: 14pt; margin-bottom: 6pt; }
  h3 { color: #0B1F35; font-size: 11pt; margin-top: 10pt; margin-bottom: 4pt; }
  table { border-collapse: collapse; width: 100%; margin: 8pt 0; font-size: 9pt; }
  th, td { border: 1px solid #9333EA; padding: 5pt 6pt; vertical-align: top; }
  th { background-color: #FDE68A; color: #111827; font-weight: bold; }
  .lbl { font-weight: bold; background-color: #F3F4F6; }
  .page-break { page-break-before: always; }
</style>
</head>
<body>
  <h1>PLANO DO PROJETO — TOTVS DISTRIBUIÇÃO E VAREJO - LINHA WINTHOR</h1>
  <h2>Ambientação</h2>
  <table>
    <tr><td class="lbl" style="width:28%;">Nome do cliente:</td><td style="width:32%;">${esc(d.cliente)}</td><td class="lbl" style="width:20%;">Código de cliente:</td><td style="width:20%;">${esc(d.codCliente)}</td></tr>
    <tr><td class="lbl">Nome do projeto:</td><td>${esc(d.cliente)}</td><td class="lbl">Código do projeto:</td><td>${esc(d.codProjeto)}</td></tr>
    <tr><td class="lbl">Segmento cliente:</td><td>Distribuição e Varejo</td><td class="lbl">Unidade TOTVS:</td><td>${esc(d.unidade)}</td></tr>
    <tr><td class="lbl">Data:</td><td>${esc(d.data)}</td><td class="lbl">Proposta comercial:</td><td>${esc(d.proposta)}</td></tr>
    <tr><td class="lbl">Gerente/Coordenador TOTVS:</td><td colspan="3">${esc(d.gpTotvs)}</td></tr>
    <tr><td class="lbl">Gerente/Coordenador cliente:</td><td colspan="3">${esc(d.gpCliente)}</td></tr>
  </table>

  <h2>1. Termo de Abertura</h2>
  <h3>1.1. Objetivo</h3>
  <p>Implantar o sistema ERP denominado <strong>TOTVS Distribuição &amp; Varejo — Linha WinThor</strong> da empresa Totvs em <strong>1 servidor</strong>. O sistema será utilizado em <strong>${esc(d.qtdUnidades)}</strong> unidade(s) da empresa contratante.</p>

  <h3>1.2. Declaração do Escopo</h3>
  <p><em>O que vai ser feito:</em></p>
  <ul>
    <li>O sistema <strong>TOTVS Linha WinThor</strong> será implantado com foco nos processos relacionados no documento "RQ.EXI.001.x - Plano de Acompanhamento de Projeto".</li>
    <li>Serão levantados os processos de negócio da empresa supracitada, avaliados os pontos de não aderência do(s) produto(s) contratado(s) e validados pela TOTVS e pelo cliente.</li>
    <li>Foi contratado junto à Totvs o treinamento presencial <strong>${esc(d.treinamentos)}</strong>, sendo possível participar <strong>quantos participantes a empresa desejar (treinamento in loco)</strong>.</li>
    ${d.modulos ? `<li>Módulos / integrações adicionais previstos na proposta: <strong>${esc(d.modulos)}</strong>.</li>` : ""}
    ${d.bancosCnab ? `<li>Integrações bancárias (CNAB) previstas: <strong>${esc(d.bancosCnab)}</strong>.</li>` : ""}
  </ul>
  ${wmsBlock}

  <h3>1.5. Quadro de Comunicação</h3>
  <table>
    <tr><th>ATRIBUIÇÃO</th><th>NOME</th><th>ND*</th><th>IT**</th><th>E-MAIL</th><th>TELEFONE</th></tr>
    <tr><td>Gerente de Serviços – TOTVS</td><td>Victor Cavalcante</td><td>D</td><td>A</td><td>victor.cavalcante@totvs.com.br</td><td>3003-2111</td></tr>
    <tr><td>Gerente de Projetos – TOTVS</td><td>${esc(d.gpTotvs)}</td><td>A</td><td>A</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>Patrocinador / Cliente</td><td>${esc(d.gpCliente)}</td><td>P</td><td>A</td><td>${esc(d.contatoEmail)}</td><td>${esc(d.contatoTel)}</td></tr>
    <tr><td>Gerente de TI</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
  </table>

  <h3>1.6. Pessoas Autorizadas no Projeto</h3>
  <p>(*) Nome por extenso: _______________________________________________</p>
  <p>(*) Nome por extenso: _______________________________________________</p>
  <p>(*) Nome por extenso: _______________________________________________</p>

  <h3>1.7. Cronograma de Marcos do Projeto</h3>
  <table>
    <tr><th>ATIVIDADE</th><th>DATA INICIAL</th><th>DATA FINAL</th><th>QTD DIAS</th><th>OBSERVAÇÃO</th><th>CONSULTOR</th></tr>
    <tr><td>Abertura Projeto</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>Execução Parametrização</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>Cliente</td></tr>
    <tr><td>Migração de Dados</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>Treinamento Essencial I</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>Replicação Treinamento Essencial I</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>Cliente</td></tr>
    <tr><td>Visita de Inspeção I</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>Treinamento Essencial II</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>Replicação Treinamento Essencial II</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>Cliente</td></tr>
    <tr><td>Inspeção II</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>Virada</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>Acompanhamento Pós Virada</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>Entrega para o Suporte</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
  </table>

  <h3>1.8. Observações Gerais</h3>
  <p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p>

  <h2 class="page-break">2. Levantamento de Requisitos</h2>
  <h3>2.1. Resumo do Levantamento de Aderência dos Processos</h3>
  <table>
    <tr><th>PROCESSO</th><th>NOME RESPONSÁVEL</th><th>P</th><th>E</th><th>A</th><th>S</th><th>N</th><th>NU</th></tr>
    ${["Compras", "Entrada de Mercadoria", "Vendas", "Força de Vendas", "Montag./Separ. de Carga", "Faturamento", "Adm. do Estoque", "Transporte", "Devolução de Cliente", "Acerto de Caixa", "Contas a Receber", "Contas a Pagar", "Tesouraria", "Fiscal"].map((p) =>
      `<tr><td>${p}</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>`
    ).join("")}
  </table>

  <h3>2.2. Levantamento de Dados</h3>
  <p><em>(Preenchimento pelo consultor durante o Kickoff)</em></p>

  <h3>2.3. Observações / Soluções acordadas para Pontos de Não Aderência</h3>
  <p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p>

  <h2>5. Aceite</h2>
  <table>
    <tr><th style="width:35%;">Aprovado por</th><th style="width:45%;">Assinatura</th><th style="width:20%;">Data</th></tr>
    <tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
    <tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
  </table>
</body>
</html>`;
  }

  function bindQuadrantEvents(rootEl, { onToast }) {
    if (!rootEl) return;
    const fileInput = rootEl.querySelector("#inputTaProposalPdf");
    const statusEl = rootEl.querySelector("#taParseStatus");
    const exportBtn = rootEl.querySelector("#btnExportTaWord");

    if (fileInput) {
      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        statusEl.style.display = "block";
        statusEl.textContent = "Lendo PDF da proposta comercial...";
        try {
          const text = await extractTextFromPdf(file);
          const parsed = parseProposalText(text);
          if (parsed.cliente) rootEl.querySelector("#taCliente").value = parsed.cliente;
          if (parsed.proposta) rootEl.querySelector("#taProposta").value = parsed.proposta;
          if (parsed.unidade) rootEl.querySelector("#taUnidade").value = parsed.unidade;
          if (parsed.contatoNome) rootEl.querySelector("#taGpCliente").value = parsed.contatoNome;
          if (parsed.contatoEmail) rootEl.querySelector("#taContatoEmail").value = parsed.contatoEmail;
          if (parsed.contatoTel) rootEl.querySelector("#taContatoTel").value = parsed.contatoTel;
          if (parsed.qtdUnidades) rootEl.querySelector("#taQtdUnidades").value = parsed.qtdUnidades;
          if (parsed.treinamentos) rootEl.querySelector("#taTreinamentos").value = parsed.treinamentos;
          const mods = [parsed.modulos, parsed.bancosCnab ? `CNAB: ${parsed.bancosCnab}` : ""].filter(Boolean).join(" · ");
          if (mods) rootEl.querySelector("#taModulos").value = mods;
          rootEl.dataset.hasWms = parsed.hasWms ? "1" : "0";
          rootEl.dataset.bancosCnab = parsed.bancosCnab || "";
          statusEl.textContent = `✓ Proposta "${parsed.proposta || file.name}" lida com sucesso! Confira os campos acima e clique em "Gerar Plano de Projeto (Word)".`;
          if (onToast) onToast("Proposta importada para o Termo de Abertura!");
        } catch (err) {
          statusEl.textContent = `Não foi possível ler o PDF: ${err.message || err}`;
        }
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const d = {
          cliente: rootEl.querySelector("#taCliente").value.trim() || "CLIENTE",
          proposta: rootEl.querySelector("#taProposta").value.trim(),
          codCliente: rootEl.querySelector("#taCodCliente").value.trim(),
          codProjeto: rootEl.querySelector("#taCodProjeto").value.trim(),
          unidade: rootEl.querySelector("#taUnidade").value.trim() || "TOTVS OESTE",
          data: rootEl.querySelector("#taData").value.trim(),
          gpTotvs: rootEl.querySelector("#taGpTotvs").value.trim(),
          gpCliente: rootEl.querySelector("#taGpCliente").value.trim(),
          contatoEmail: rootEl.querySelector("#taContatoEmail").value.trim(),
          contatoTel: rootEl.querySelector("#taContatoTel").value.trim(),
          qtdUnidades: rootEl.querySelector("#taQtdUnidades").value.trim() || "1",
          treinamentos: rootEl.querySelector("#taTreinamentos").value.trim(),
          modulos: rootEl.querySelector("#taModulos").value.trim(),
          bancosCnab: rootEl.dataset.bancosCnab || "",
          hasWms: rootEl.dataset.hasWms === "1"
        };
        const html = buildWordDocHtml(d);
        const blob = new Blob(["\ufeff", html], { type: "application/msword" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `PLANO DE PROJETO - ${d.cliente.toUpperCase()}.doc`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        if (onToast) onToast("Arquivo Word (.doc) gerado com sucesso!");
      });
    }
  }

  window.JWTermoAbertura = {
    extractTextFromPdf,
    parseProposalText,
    buildWordDocHtml,
    renderQuadrantHtml,
    bindQuadrantEvents
  };
})();
