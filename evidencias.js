(() => {
  const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtBytes(b) {
    const n = Number(b || 0);
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  }

  function readAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Erro ao ler o arquivo."));
      reader.readAsDataURL(file);
    });
  }

  function renderSectionHtml(phase) {
    return `
      <section class="termo-quadrant-card" id="jwEvidenciasSection" data-ev-phase="${esc(phase.id)}" style="margin-top:18px;">
        <div class="termo-quadrant-header" style="margin-bottom:10px;">
          <div>
            <span class="termo-eyebrow">ANEXOS &amp; COMPROVANTES · ${esc(phase.title)}</span>
            <h4 class="termo-title">Evidências da Etapa</h4>
            <p class="termo-subtitle">Anexe prints, PDFs ou comprovantes (ex.: layout de etiqueta, teste bancário) — até 2 MB por arquivo.</p>
          </div>
          <label class="btn-primary-sm" style="cursor:pointer;white-space:nowrap;">
            📎 Anexar Evidência
            <input id="inputEvidenciaFile" type="file" accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt" style="display:none;" />
          </label>
        </div>
        <div id="jwEvidenciasDescWrap" style="margin-bottom:10px;">
          <input id="inputEvidenciaDesc" type="text" class="form-input form-input-sm" placeholder="Descrição opcional (ex.: Comprovante homologação boleto Sicredi)..." />
        </div>
        <div id="jwEvidenciasList" style="display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:12.5px;color:#64748B;">Carregando evidências...</div>
        </div>
      </section>
    `;
  }

  async function loadAndBind(rootEl, { client, phase, isGp, onToast }) {
    const sec = rootEl.querySelector("#jwEvidenciasSection");
    if (!sec || !client || !phase || !window.JWAuth) return;
    const listEl = sec.querySelector("#jwEvidenciasList");
    const fileInput = sec.querySelector("#inputEvidenciaFile");
    const descInput = sec.querySelector("#inputEvidenciaDesc");
    const myAcc = window.JWAuth.getAccount();

    const refresh = async () => {
      try {
        const items = await window.JWAuth.rpc("jw_list_evidencias", {
          p_token: window.JWAuth.getToken(),
          p_client_id: client.id,
          p_phase_id: phase.id
        });
        const arr = Array.isArray(items) ? items : [];
        if (arr.length === 0) {
          listEl.innerHTML = `<div style="font-size:12.5px;color:#64748B;padding:8px 0;">Nenhuma evidência anexada nesta etapa ainda.</div>`;
          return;
        }
        listEl.innerHTML = arr.map((ev) => {
          const canDel = isGp || (myAcc && myAcc.id === ev.uploaded_by_id);
          const dt = ev.created_at ? new Date(ev.created_at).toLocaleString("pt-BR") : "";
          return `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 12px;border:1px solid #E2E8F0;border-radius:10px;background:#F8FAFC;flex-wrap:wrap;">
              <div style="min-width:0;flex:1;">
                <a href="${esc(ev.file_url)}" download="${esc(ev.file_name)}" target="_blank" rel="noopener" style="font-weight:700;font-size:13px;color:#0284C7;text-decoration:none;word-break:break-word;">
                  📄 ${esc(ev.file_name)}
                </a>
                <span style="font-size:11.5px;color:#64748B;margin-left:6px;">(${fmtBytes(ev.file_size)})</span>
                ${ev.description ? `<div style="font-size:12px;color:#334155;margin-top:2px;">${esc(ev.description)}</div>` : ""}
                <div style="font-size:11px;color:#64748B;margin-top:2px;">Enviado por <strong>${esc(ev.uploaded_by_name || "—")}</strong>${dt ? ` em ${dt}` : ""}</div>
              </div>
              <div style="display:flex;gap:6px;flex-shrink:0;">
                <a href="${esc(ev.file_url)}" download="${esc(ev.file_name)}" class="btn-user-act" style="text-decoration:none;">Baixar</a>
                ${canDel ? `<button type="button" class="btn-user-act act-danger" data-del-ev="${ev.id}">Excluir</button>` : ""}
              </div>
            </div>
          `;
        }).join("");

        listEl.querySelectorAll("[data-del-ev]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            if (!window.confirm("Deseja excluir esta evidência?")) return;
            try {
              await window.JWAuth.rpc("jw_delete_evidencia", {
                p_token: window.JWAuth.getToken(),
                p_id: btn.dataset.delEv
              });
              if (onToast) onToast("Evidência excluída.");
              await refresh();
            } catch (err) {
              if (onToast) onToast(err.message || "Erro ao excluir evidência.");
            }
          });
        });
      } catch (err) {
        listEl.innerHTML = `<div style="font-size:12.5px;color:#991B1B;">${esc(err.message || "Erro ao carregar evidências.")}</div>`;
      }
    };

    if (fileInput) {
      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (file.size > MAX_FILE_BYTES) {
          if (onToast) onToast("Arquivo muito grande! O limite é 2 MB por evidência.");
          fileInput.value = "";
          return;
        }
        try {
          const dataUrl = await readAsDataUrl(file);
          await window.JWAuth.rpc("jw_add_evidencia", {
            p_token: window.JWAuth.getToken(),
            p_client_id: client.id,
            p_phase_id: phase.id,
            p_file_name: file.name,
            p_file_type: file.type || "application/octet-stream",
            p_file_size: file.size,
            p_file_url: dataUrl,
            p_description: (descInput && descInput.value.trim()) || ""
          });
          fileInput.value = "";
          if (descInput) descInput.value = "";
          if (onToast) onToast(`Evidência "${file.name}" anexada com sucesso!`);
          await refresh();
        } catch (err) {
          if (onToast) onToast(err.message || "Erro ao enviar evidência.");
        }
      });
    }

    await refresh();
  }

  window.JWEvidencias = {
    renderSectionHtml,
    loadAndBind
  };
})();
