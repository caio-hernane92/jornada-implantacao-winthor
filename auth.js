(() => {
  const SUPABASE_URL = "https://ejkgsjjgyzcddeovzogt.supabase.co";
  const SUPABASE_KEY = "sb_publishable_RC4AbGmUXugEFaT09fsyOg_6FdZwuvW";

  const TOKEN_KEY = "jw_session_token_v1";
  const ACCOUNT_KEY = "jw_session_account_v1";
  const SELECTED_CLIENT_KEY = "jw_gp_selected_client_v1";

  let currentToken = localStorage.getItem(TOKEN_KEY) || "";
  let currentAccount = loadJson(ACCOUNT_KEY);
  let gpClientsCache = [];
  let postLoginRedirect = null;

  function loadJson(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function rpc(fnName, params = {}) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`
      },
      body: JSON.stringify(params)
    });

    const text = await res.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }

    if (!res.ok) {
      const msg =
        (data && (data.message || data.error_description || data.details || data.hint)) ||
        "Não foi possível concluir a operação no servidor.";
      if (msg.toLowerCase().includes("sessão inválida") || msg.toLowerCase().includes("expirada")) {
        clearSessionLocal();
        syncNavbar();
        window.dispatchEvent(new CustomEvent("jw:auth-changed", { detail: { account: null } }));
      }
      throw new Error(msg);
    }
    return data;
  }

  function setSessionLocal(token, account) {
    currentToken = token || "";
    currentAccount = account || null;
    if (currentToken && currentAccount) {
      localStorage.setItem(TOKEN_KEY, currentToken);
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(currentAccount));
    } else {
      clearSessionLocal();
    }
  }

  function clearSessionLocal() {
    currentToken = "";
    currentAccount = null;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ACCOUNT_KEY);
  }

  function getSelectedClientId() {
    if (!currentAccount) return null;
    if (currentAccount.role === "client") return currentAccount.id;
    return localStorage.getItem(SELECTED_CLIENT_KEY) || null;
  }

  function setSelectedClientId(clientId) {
    if (clientId) {
      localStorage.setItem(SELECTED_CLIENT_KEY, clientId);
    } else {
      localStorage.removeItem(SELECTED_CLIENT_KEY);
    }
    window.dispatchEvent(new CustomEvent("jw:client-changed", { detail: { clientId } }));
  }

  // =========================================================
  // NAVBAR PROTECTION & LOGIN / GP BUTTONS
  // =========================================================
  function syncNavbar() {
    const loggedIn = Boolean(currentToken && currentAccount);

    // Hide or reveal "Etapas & Atividades" link in navbar across all pages
    document.querySelectorAll('.nav-links a[href^="etapas.html"]').forEach((link) => {
      link.classList.toggle("hidden", !loggedIn);
    });

    // Inject or update auth controls in .nav-links
    const nav = document.querySelector(".nav-links");
    if (!nav) return;

    let authSlot = document.getElementById("jwNavAuthSlot");
    if (!authSlot) {
      authSlot = document.createElement("div");
      authSlot.id = "jwNavAuthSlot";
      authSlot.className = "jw-nav-auth-slot";
      nav.appendChild(authSlot);
    }

    if (!loggedIn) {
      authSlot.innerHTML = `
        <button type="button" id="btnOpenLoginModal" class="btn-nav-login">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
          <span>Login</span>
        </button>
      `;
      authSlot.querySelector("#btnOpenLoginModal").addEventListener("click", () => openLoginModal());
    } else {
      const isGp = currentAccount.role === "gp";
      const displayLabel = isGp
        ? (currentAccount.contact_name || "GP TOTVS").split(" ").slice(0, 2).join(" ")
        : currentAccount.company_name;

      authSlot.innerHTML = `
        <div class="jw-user-bar">
          ${isGp ? `
            <button type="button" id="btnOpenGpPanel" class="btn-nav-gp" title="Gerenciar clientes, acessos e escopo dos projetos">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              <span>Clientes (GP)</span>
            </button>
          ` : ""}
          <span class="jw-user-pill" title="${escapeHtml(currentAccount.company_name)} (${escapeHtml(currentAccount.username)})">
            <span class="jw-role-tag ${isGp ? "tag-gp" : "tag-client"}">${isGp ? "GP" : "CLIENTE"}</span>
            <span class="jw-user-name">${escapeHtml(displayLabel)}</span>
          </span>
          <button type="button" id="btnNavLogout" class="btn-nav-logout" title="Sair da conta">Sair</button>
        </div>
      `;

      if (isGp) {
        authSlot.querySelector("#btnOpenGpPanel").addEventListener("click", () => openGpPanelModal());
      }
      authSlot.querySelector("#btnNavLogout").addEventListener("click", handleLogout);
    }

    // Intercept protected links on public pages when logged out
    document.querySelectorAll('a[href^="etapas.html"]').forEach((a) => {
      if (a.dataset.jwGuarded) return;
      a.dataset.jwGuarded = "1";
      a.addEventListener("click", (e) => {
        if (!currentToken || !currentAccount) {
          e.preventDefault();
          openLoginModal(a.getAttribute("href"), "Faça login para acessar as Etapas, Rotinas e Vídeos da sua Jornada.");
        }
      });
    });
  }

  // =========================================================
  // INJECT GLOBAL LOGIN & GP MANAGEMENT MODALS
  // =========================================================
  function ensureModals() {
    if (document.getElementById("jwLoginModal")) return;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <!-- LOGIN MODAL -->
      <div id="jwLoginModal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="jwLoginTitle">
        <div class="modal-card modal-edit" style="max-width: 440px;">
          <div class="modal-header">
            <div>
              <span class="modal-routine-badge">Jornada WinThor · Controle de Acesso</span>
              <h3 id="jwLoginTitle" class="modal-title">Entrar no Portal</h3>
            </div>
            <button id="btnCloseJwLogin" class="modal-close" type="button" aria-label="Fechar">&times;</button>
          </div>
          <form id="jwLoginForm" class="edit-form">
            <p id="jwLoginNotice" class="jw-login-notice hidden"></p>
            <label for="jwInputUser" class="form-label">Usuário ou E-mail</label>
            <input id="jwInputUser" type="text" class="form-input" placeholder="Ex: empresa.cliente ou seu e-mail" autocomplete="username" required />

            <label for="jwInputPass" class="form-label" style="margin-top:12px;">Senha de Acesso</label>
            <input id="jwInputPass" type="password" class="form-input" placeholder="Digite sua senha..." autocomplete="current-password" required />

            <p id="jwLoginError" class="auth-error hidden"></p>

            <div class="edit-form-actions" style="margin-top:18px;">
              <button id="btnCancelJwLogin" type="button" class="btn-secondary-light">Cancelar</button>
              <button id="btnSubmitJwLogin" type="submit" class="btn-primary-sm">Entrar na Jornada</button>
            </div>
          </form>
        </div>
      </div>

      <!-- GP CLIENT MANAGEMENT MODAL -->
      <div id="jwGpModal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="jwGpTitle">
        <div class="modal-card modal-gp-panel">
          <div class="modal-header">
            <div>
              <span class="modal-routine-badge">Gestão de Projetos · TOTVS</span>
              <h3 id="jwGpTitle" class="modal-title">Painel de Clientes — Jornada WinThor</h3>
            </div>
            <button id="btnCloseJwGp" class="modal-close" type="button" aria-label="Fechar">&times;</button>
          </div>

          <div class="gp-modal-body">
            <div class="gp-toolbar">
              <p class="gp-toolbar-desc">Cadastre clientes, defina senhas e escopo (Treinamento Essencial 2) ou selecione um cliente para acompanhar/homologar etapas.</p>
              <button type="button" id="btnNewClientForm" class="btn-primary-sm">+ Novo Cliente</button>
            </div>

            <!-- CLIENT CREATE/EDIT FORM -->
            <form id="gpClientForm" class="gp-client-form hidden">
              <div class="gp-form-header">
                <strong id="gpFormHeading">Cadastrar Novo Cliente</strong>
                <button type="button" id="btnCancelClientForm" class="btn-link-muted">Cancelar edição</button>
              </div>
              <input type="hidden" id="gpClientId" value="" />
              <div class="gp-form-grid">
                <div>
                  <label class="form-label" for="gpCompanyName">Empresa / Cliente *</label>
                  <input id="gpCompanyName" type="text" class="form-input form-input-sm" placeholder="Ex: Distribuidora Alvorada" required />
                </div>
                <div>
                  <label class="form-label" for="gpContactName">Responsável no Cliente</label>
                  <input id="gpContactName" type="text" class="form-input form-input-sm" placeholder="Ex: João Silva (Key User)" />
                </div>
                <div>
                  <label class="form-label" for="gpProjectCode">Código / Proposta</label>
                  <input id="gpProjectCode" type="text" class="form-input form-input-sm" placeholder="Ex: PRJ-2027-015" />
                </div>
                <div>
                  <label class="form-label" for="gpStartDate">Data de Início do Projeto</label>
                  <input id="gpStartDate" type="date" class="form-input form-input-sm" />
                </div>
                <div>
                  <label class="form-label" for="gpUsername">Usuário de Login *</label>
                  <input id="gpUsername" type="text" class="form-input form-input-sm" placeholder="Ex: alvorada" required />
                </div>
                <div>
                  <label class="form-label" for="gpPassword">Senha <span id="gpPassHint">(obrigatória)</span></label>
                  <input id="gpPassword" type="text" class="form-input form-input-sm" placeholder="Defina a senha do cliente" />
                </div>
              </div>
              <div class="gp-form-checks">
                <label class="gp-check-label">
                  <input id="gpIncludeTreino2" type="checkbox" checked />
                  <span>Incluir <strong>Treinamento Essencial 2 (+ Replicação)</strong> no escopo deste cliente</span>
                </label>
                <label class="gp-check-label">
                  <input id="gpActive" type="checkbox" checked />
                  <span>Acesso ativo</span>
                </label>
              </div>
              <p id="gpFormError" class="auth-error hidden"></p>
              <div class="edit-form-actions" style="margin-top:12px;">
                <button type="submit" id="btnSaveClient" class="btn-primary-sm">Salvar Cliente</button>
              </div>
            </form>

            <!-- CLIENTS LIST -->
            <div id="gpClientsList" class="gp-clients-list">
              <div class="gp-loading">Carregando clientes...</div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper);

    // Wire Login Modal
    const loginModal = document.getElementById("jwLoginModal");
    const loginForm = document.getElementById("jwLoginForm");
    document.getElementById("btnCloseJwLogin").addEventListener("click", closeLoginModal);
    document.getElementById("btnCancelJwLogin").addEventListener("click", closeLoginModal);
    loginModal.addEventListener("click", (e) => { if (e.target === loginModal) closeLoginModal(); });

    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("jwLoginError");
      const btn = document.getElementById("btnSubmitJwLogin");
      errEl.classList.add("hidden");
      btn.disabled = true;
      btn.textContent = "Autenticando...";

      try {
        const username = document.getElementById("jwInputUser").value.trim();
        const password = document.getElementById("jwInputPass").value;
        const res = await rpc("jw_login", { p_username: username, p_password: password });
        setSessionLocal(res.token, res.account);
        closeLoginModal();
        syncNavbar();
        window.dispatchEvent(new CustomEvent("jw:auth-changed", { detail: { account: res.account } }));

        if (postLoginRedirect) {
          const target = postLoginRedirect;
          postLoginRedirect = null;
          window.location.href = target;
        }
      } catch (err) {
        errEl.textContent = err.message || "Usuário ou senha inválidos.";
        errEl.classList.remove("hidden");
      } finally {
        btn.disabled = false;
        btn.textContent = "Entrar na Jornada";
      }
    });

    // Wire GP Panel Modal
    const gpModal = document.getElementById("jwGpModal");
    document.getElementById("btnCloseJwGp").addEventListener("click", closeGpPanelModal);
    gpModal.addEventListener("click", (e) => { if (e.target === gpModal) closeGpPanelModal(); });

    document.getElementById("btnNewClientForm").addEventListener("click", () => openClientEditor(null));
    document.getElementById("btnCancelClientForm").addEventListener("click", () => {
      document.getElementById("gpClientForm").classList.add("hidden");
    });

    document.getElementById("gpClientForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("gpFormError");
      const btn = document.getElementById("btnSaveClient");
      errEl.classList.add("hidden");
      btn.disabled = true;
      btn.textContent = "Salvando...";

      try {
        const cid = document.getElementById("gpClientId").value || null;
        const saved = await rpc("jw_gp_save_client", {
          p_token: currentToken,
          p_client_id: cid,
          p_username: document.getElementById("gpUsername").value.trim(),
          p_password: document.getElementById("gpPassword").value,
          p_company_name: document.getElementById("gpCompanyName").value.trim(),
          p_contact_name: document.getElementById("gpContactName").value.trim(),
          p_project_code: document.getElementById("gpProjectCode").value.trim(),
          p_include_treino2: document.getElementById("gpIncludeTreino2").checked,
          p_start_date: document.getElementById("gpStartDate").value || null,
          p_active: document.getElementById("gpActive").checked
        });
        document.getElementById("gpClientForm").classList.add("hidden");
        if (!getSelectedClientId() && saved && saved.id) {
          setSelectedClientId(saved.id);
        }
        await refreshGpClientsList();
        window.dispatchEvent(new CustomEvent("jw:clients-updated", { detail: { saved } }));
      } catch (err) {
        errEl.textContent = err.message || "Erro ao salvar cliente.";
        errEl.classList.remove("hidden");
      } finally {
        btn.disabled = false;
        btn.textContent = "Salvar Cliente";
      }
    });
  }

  function openLoginModal(redirectUrl = null, noticeText = "") {
    ensureModals();
    postLoginRedirect = redirectUrl;
    const noticeEl = document.getElementById("jwLoginNotice");
    if (noticeText) {
      noticeEl.textContent = noticeText;
      noticeEl.classList.remove("hidden");
    } else {
      noticeEl.classList.add("hidden");
    }
    document.getElementById("jwLoginError").classList.add("hidden");
    document.getElementById("jwInputPass").value = "";
    document.getElementById("jwLoginModal").classList.remove("hidden");
    setTimeout(() => document.getElementById("jwInputUser").focus(), 50);
  }

  function closeLoginModal() {
    const m = document.getElementById("jwLoginModal");
    if (m) m.classList.add("hidden");
  }

  function openClientEditor(client) {
    const form = document.getElementById("gpClientForm");
    document.getElementById("gpFormError").classList.add("hidden");
    if (!client) {
      document.getElementById("gpFormHeading").textContent = "Cadastrar Novo Cliente";
      document.getElementById("gpClientId").value = "";
      document.getElementById("gpCompanyName").value = "";
      document.getElementById("gpContactName").value = "";
      document.getElementById("gpProjectCode").value = "";
      document.getElementById("gpStartDate").value = new Date().toISOString().slice(0, 10);
      document.getElementById("gpUsername").value = "";
      document.getElementById("gpPassword").value = "";
      document.getElementById("gpPassHint").textContent = "(obrigatória)";
      document.getElementById("gpIncludeTreino2").checked = true;
      document.getElementById("gpActive").checked = true;
    } else {
      document.getElementById("gpFormHeading").textContent = `Editar Cliente — ${client.company_name}`;
      document.getElementById("gpClientId").value = client.id;
      document.getElementById("gpCompanyName").value = client.company_name || "";
      document.getElementById("gpContactName").value = client.contact_name || "";
      document.getElementById("gpProjectCode").value = client.project_code || "";
      document.getElementById("gpStartDate").value = (client.start_date || "").slice(0, 10);
      document.getElementById("gpUsername").value = client.username || "";
      document.getElementById("gpPassword").value = "";
      document.getElementById("gpPassHint").textContent = "(deixe em branco para manter a atual)";
      document.getElementById("gpIncludeTreino2").checked = Boolean(client.include_treino2);
      document.getElementById("gpActive").checked = client.active !== false;
    }
    form.classList.remove("hidden");
  }

  async function openGpPanelModal() {
    ensureModals();
    document.getElementById("jwGpModal").classList.remove("hidden");
    document.getElementById("gpClientForm").classList.add("hidden");
    await refreshGpClientsList();
  }

  function closeGpPanelModal() {
    const m = document.getElementById("jwGpModal");
    if (m) m.classList.add("hidden");
  }

  async function refreshGpClientsList() {
    const listEl = document.getElementById("gpClientsList");
    if (!listEl) return [];
    listEl.innerHTML = `<div class="gp-loading">Carregando clientes cadastrados...</div>`;
    try {
      const clients = await rpc("jw_gp_list_clients", { p_token: currentToken });
      gpClientsCache = Array.isArray(clients) ? clients : [];
      const selectedId = getSelectedClientId();

      if (gpClientsCache.length === 0) {
        listEl.innerHTML = `<div class="badge-no-video">Nenhum cliente cadastrado ainda. Clique em "+ Novo Cliente" acima.</div>`;
        return gpClientsCache;
      }

      listEl.innerHTML = gpClientsCache.map((c) => {
        const totalPhases = c.include_treino2 ? 13 : 11;
        const isSel = c.id === selectedId;
        return `
          <div class="gp-client-row ${isSel ? "is-selected" : ""}">
            <div class="gp-client-main">
              <div class="gp-client-title-row">
                <strong>${escapeHtml(c.company_name)}</strong>
                ${c.project_code ? `<span class="gp-code-pill">${escapeHtml(c.project_code)}</span>` : ""}
                <span class="gp-scope-pill">${c.include_treino2 ? "Essencial 1 + 2" : "Apenas Essencial 1"}</span>
                ${!c.active ? `<span class="gp-inactive-pill">Inativo</span>` : ""}
              </div>
              <div class="gp-client-sub">
                Login: <code>${escapeHtml(c.username)}</code>
                ${c.contact_name ? ` · Contato: ${escapeHtml(c.contact_name)}` : ""}
                ${c.start_date ? ` · Início: ${new Date(c.start_date + "T12:00:00").toLocaleDateString("pt-BR")}` : ""}
              </div>
              <div class="gp-client-metrics">
                <span><strong>${c.phases_done || 0}/${totalPhases}</strong> etapas homologadas</span>
                <span><strong>${c.tasks_done || 0}</strong> atividades marcadas</span>
                <span><strong>${c.videos_done || 0}</strong> vídeos vistos</span>
                <span><strong>${c.comments_count || 0}</strong> comentários</span>
              </div>
            </div>
            <div class="gp-client-actions">
              <button type="button" class="btn-primary-sm" data-select-client="${c.id}">
                ${isSel ? "✓ Selecionado" : "Abrir Jornada"}
              </button>
              <button type="button" class="btn-secondary-light" data-edit-client="${c.id}">Editar</button>
              <button type="button" class="btn-remove-item" data-delete-client="${c.id}">Excluir</button>
            </div>
          </div>
        `;
      }).join("");

      listEl.querySelectorAll("[data-select-client]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cid = btn.dataset.selectClient;
          setSelectedClientId(cid);
          closeGpPanelModal();
          if (!window.location.pathname.endsWith("etapas.html") && !document.getElementById("cronograma-grafico")) {
            window.location.href = "etapas.html";
          }
        });
      });

      listEl.querySelectorAll("[data-edit-client]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = gpClientsCache.find((x) => x.id === btn.dataset.editClient);
          if (found) openClientEditor(found);
        });
      });

      listEl.querySelectorAll("[data-delete-client]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const found = gpClientsCache.find((x) => x.id === btn.dataset.deleteClient);
          if (!found) return;
          if (!window.confirm(`Deseja realmente excluir o acesso e histórico do cliente "${found.company_name}"?`)) return;
          await rpc("jw_gp_delete_client", { p_token: currentToken, p_client_id: found.id });
          if (getSelectedClientId() === found.id) setSelectedClientId(null);
          await refreshGpClientsList();
          window.dispatchEvent(new CustomEvent("jw:clients-updated", { detail: { deletedId: found.id } }));
        });
      });

      return gpClientsCache;
    } catch (err) {
      listEl.innerHTML = `<div class="auth-error">${escapeHtml(err.message)}</div>`;
      return [];
    }
  }

  async function handleLogout() {
    try {
      if (currentToken) await rpc("jw_logout", { p_token: currentToken });
    } catch {
      // ignore network error on logout
    }
    clearSessionLocal();
    syncNavbar();
    window.dispatchEvent(new CustomEvent("jw:auth-changed", { detail: { account: null } }));
    if (window.location.pathname.endsWith("etapas.html")) {
      window.location.href = "index.html";
    }
  }

  async function verifySessionOnLoad() {
    syncNavbar();
    if (!currentToken) return;
    try {
      const acc = await rpc("jw_me", { p_token: currentToken });
      setSessionLocal(currentToken, acc);
      syncNavbar();
      window.dispatchEvent(new CustomEvent("jw:auth-changed", { detail: { account: acc } }));
    } catch {
      clearSessionLocal();
      syncNavbar();
      window.dispatchEvent(new CustomEvent("jw:auth-changed", { detail: { account: null } }));
    }
  }

  // Expose clean API for app.js
  window.JWAuth = {
    rpc,
    isLoggedIn: () => Boolean(currentToken && currentAccount),
    getToken: () => currentToken,
    getAccount: () => currentAccount,
    isGp: () => Boolean(currentAccount && currentAccount.role === "gp"),
    getSelectedClientId,
    setSelectedClientId,
    openLoginModal,
    openGpPanelModal,
    listClientsForGp: async () => {
      if (!currentToken || !currentAccount || currentAccount.role !== "gp") return [];
      const list = await rpc("jw_gp_list_clients", { p_token: currentToken });
      gpClientsCache = Array.isArray(list) ? list : [];
      return gpClientsCache;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", verifySessionOnLoad);
  } else {
    verifySessionOnLoad();
  }
})();
