(() => {
  const SUPABASE_URL = "https://ejkgsjjgyzcddeovzogt.supabase.co";
  const SUPABASE_KEY = "sb_publishable_RC4AbGmUXugEFaT09fsyOg_6FdZwuvW";

  const TOKEN_KEY = "jw_session_token_v1";
  const ACCOUNT_KEY = "jw_session_account_v1";
  const SELECTED_CLIENT_KEY = "jw_gp_selected_client_v1";
  const COOKIE_CONSENT_NAME = "jw_cookie_consent";
  const SESSION_COOKIE_NAME = "jw_session_token";

  // =========================================================
  // COOKIE SYSTEM (FIRST-PARTY SESSION & CONSENT COOKIES)
  // =========================================================
  function setCookie(name, value, days = 365) {
    try {
      const maxAge = Math.max(0, Math.round(days * 86400));
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(String(value))}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
    } catch {
      // ignore cookie write errors
    }
  }

  function getCookie(name) {
    try {
      const prefix = `${encodeURIComponent(name)}=`;
      const parts = (document.cookie || "").split(";");
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i].trim();
        if (part.startsWith(prefix)) {
          return decodeURIComponent(part.slice(prefix.length));
        }
      }
    } catch {
      // ignore cookie read errors
    }
    return "";
  }

  function deleteCookie(name) {
    try {
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${encodeURIComponent(name)}=; Max-Age=0; Path=/; SameSite=Lax${secure}`;
    } catch {
      // ignore
    }
  }

  function hasCookieConsent() {
    return getCookie(COOKIE_CONSENT_NAME) === "accepted" || localStorage.getItem(COOKIE_CONSENT_NAME) === "accepted";
  }

  function initCookieBanner() {
    if (hasCookieConsent()) return;
    if (document.getElementById("jwCookieBanner")) return;

    const banner = document.createElement("div");
    banner.id = "jwCookieBanner";
    banner.className = "jw-cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.setAttribute("aria-label", "Aviso de uso de cookies");
    banner.innerHTML = `
      <div class="jw-cookie-inner">
        <div class="jw-cookie-text">
          <strong>🍪 Este site utiliza cookies</strong>
          <span>Utilizamos cookies essenciais para manter sua sessão ativa, salvar preferências de navegação e registrar com segurança o andamento da sua Jornada de Implantação WinThor.</span>
        </div>
        <button type="button" id="btnAcceptCookies" class="jw-cookie-btn">OK, entendi</button>
      </div>
    `;
    document.body.appendChild(banner);

    banner.querySelector("#btnAcceptCookies").addEventListener("click", () => {
      setCookie(COOKIE_CONSENT_NAME, "accepted", 365);
      try {
        localStorage.setItem(COOKIE_CONSENT_NAME, "accepted");
      } catch {
        // ignore
      }
      if (currentToken) {
        setCookie(SESSION_COOKIE_NAME, currentToken, 30);
      }
      banner.classList.add("is-hiding");
      setTimeout(() => banner.remove(), 220);
    });
  }

  let currentToken = localStorage.getItem(TOKEN_KEY) || getCookie(SESSION_COOKIE_NAME) || "";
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
      setCookie(SESSION_COOKIE_NAME, currentToken, 30);
    } else {
      clearSessionLocal();
    }
  }

  function clearSessionLocal() {
    currentToken = "";
    currentAccount = null;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ACCOUNT_KEY);
    deleteCookie(SESSION_COOKIE_NAME);
  }

  function getSelectedClientId() {
    if (!currentAccount) return null;
    if (currentAccount.role === "client") {
      return currentAccount.client_id || currentAccount.id;
    }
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
  // MOBILE DROPDOWN MENU (<= 960px)
  // =========================================================
  function ensureMobileMenuToggle() {
    const inner = document.querySelector(".navbar-inner");
    const nav = document.querySelector(".nav-links");
    if (!inner || !nav) return;

    let toggleBtn = document.getElementById("jwMobileMenuBtn");
    if (!toggleBtn) {
      toggleBtn = document.createElement("button");
      toggleBtn.id = "jwMobileMenuBtn";
      toggleBtn.type = "button";
      toggleBtn.className = "jw-mobile-menu-btn";
      toggleBtn.setAttribute("aria-label", "Abrir menu de navegação");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.innerHTML = `
        <svg class="jw-icon-menu" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        <svg class="jw-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="6" y1="18" x2="18" y2="6"/></svg>
        <span>Menu</span>
      `;
      inner.insertBefore(toggleBtn, nav);

      const closeMenu = () => {
        nav.classList.remove("is-mobile-open");
        toggleBtn.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      };

      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = nav.classList.toggle("is-mobile-open");
        toggleBtn.classList.toggle("is-open", isOpen);
        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      document.addEventListener("click", (e) => {
        if (!nav.contains(e.target) && !toggleBtn.contains(e.target)) {
          closeMenu();
        }
      });

      nav.addEventListener("click", (e) => {
        if (e.target.closest("a.nav-link")) closeMenu();
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 960) closeMenu();
      });
    }
  }

  // =========================================================
  // NAVBAR PROTECTION & ROLE-BASED MENU VISIBILITY
  // =========================================================
  function syncNavbar() {
    ensureMobileMenuToggle();
    const loggedIn = Boolean(currentToken && currentAccount);
    const isGp = Boolean(loggedIn && currentAccount.role === "gp");

    // 1. "Etapas & Atividades" -> visible ONLY when logged in (Client or GP)
    document.querySelectorAll('.nav-links a[href^="etapas.html"]').forEach((link) => {
      link.classList.toggle("hidden", !loggedIn);
    });

    // 2. "Gestão de Acessos" -> visible ONLY when logged in as GP
    document.querySelectorAll('.nav-links a[href^="clientes.html"], .nav-links [data-gp-only="true"]').forEach((link) => {
      link.classList.toggle("hidden", !isGp);
    });

    // 2b. Consultant-only tabs (accessible by Consultor do Projeto or GP)
    const isConsultantOrGp = Boolean(loggedIn && (isGp || currentAccount.user_profile === "consultant"));
    document.querySelectorAll('.nav-links [data-consultant-only="true"]').forEach((link) => {
      link.classList.toggle("hidden", !isConsultantOrGp);
    });

    // 3. Inject or update Login / User badge in .nav-links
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
      const isConsultant = !isGp && currentAccount.user_profile === "consultant";
      const displayLabel = isGp
        ? (currentAccount.contact_name || "GP TOTVS").split(" ").slice(0, 2).join(" ")
        : (isConsultant ? (currentAccount.contact_name || currentAccount.username) : currentAccount.company_name);
      const roleTagClass = isGp ? "tag-gp" : (isConsultant ? "tag-consultant" : "tag-client");
      const roleTagText = isGp ? "GP" : (isConsultant ? "CONSULTOR" : "CLIENTE");

      authSlot.innerHTML = `
        <div class="jw-user-bar">
          <span class="jw-user-pill" title="${escapeHtml(currentAccount.company_name)} (${escapeHtml(currentAccount.username)})">
            <span class="jw-role-tag ${roleTagClass}">${roleTagText}</span>
            <span class="jw-user-name">${escapeHtml(displayLabel)}</span>
          </span>
          <button type="button" id="btnNavSettings" class="btn-nav-settings" title="Configurações da minha conta (Nome, E-mail e Senha)" aria-label="Configurações">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
          <button type="button" id="btnNavLogout" class="btn-nav-logout" title="Sair da conta">Sair</button>
        </div>
      `;

      authSlot.querySelector("#btnNavSettings").addEventListener("click", openProfileSettingsModal);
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
  // GLOBAL LOGIN MODAL
  // =========================================================
  function ensureLoginModal() {
    if (document.getElementById("jwLoginModal")) return;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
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
            <input id="jwInputUser" type="text" class="form-input" placeholder="Digite seu login ou e-mail" autocomplete="username" required />

            <label for="jwInputPass" class="form-label" style="margin-top:12px;">Senha de Acesso</label>
            <div style="position:relative;display:flex;align-items:center;">
              <input id="jwInputPass" type="password" class="form-input" style="padding-right:42px;width:100%;" placeholder="Digite sua senha..." autocomplete="current-password" required />
              <button type="button" id="btnToggleJwPass" aria-label="Mostrar senha" title="Mostrar/ocultar senha" style="position:absolute;right:8px;background:transparent;border:none;color:#64748B;cursor:pointer;padding:4px;display:inline-flex;align-items:center;justify-content:center;">
                <svg id="icoJwPassEye" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>

            <p id="jwLoginError" class="auth-error hidden"></p>
            <div style="text-align:right;margin-top:8px;">
              <button type="button" id="btnJwForgotPass" style="background:none;border:none;color:#0284C7;font-size:12.5px;font-weight:600;cursor:pointer;padding:0;text-decoration:underline;">Esqueci minha senha</button>
            </div>

            <div class="edit-form-actions" style="margin-top:16px;">
              <button id="btnCancelJwLogin" type="button" class="btn-secondary-light">Cancelar</button>
              <button id="btnSubmitJwLogin" type="submit" class="btn-primary-sm">Entrar na Jornada</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper);

    const loginModal = document.getElementById("jwLoginModal");
    const loginForm = document.getElementById("jwLoginForm");
    document.getElementById("btnCloseJwLogin").addEventListener("click", closeLoginModal);
    document.getElementById("btnCancelJwLogin").addEventListener("click", closeLoginModal);
    const togglePassBtn = document.getElementById("btnToggleJwPass");
    const forgotBtn = document.getElementById("btnJwForgotPass");
    if (forgotBtn) {
      forgotBtn.addEventListener("click", async () => {
        const userVal = (document.getElementById("jwInputUser").value || "").trim();
        const ident = window.prompt(
          "Informe seu usuário ou e-mail cadastrado para solicitar a redefinição de senha ao GP:",
          userVal
        );
        if (!ident || !ident.trim()) return;
        const errEl = document.getElementById("jwLoginError");
        try {
          const res = await rpc("jw_request_password_reset", { p_identifier: ident.trim() });
          errEl.classList.add("hidden");
          window.alert((res && res.message) || "Solicitação registrada! Entre em contato com seu GP caso precise de liberação imediata.");
        } catch (err) {
          errEl.textContent = err.message || "Não foi possível enviar a solicitação.";
          errEl.classList.remove("hidden");
        }
      });
    }
    if (togglePassBtn) {
      togglePassBtn.addEventListener("click", () => {
        const passInput = document.getElementById("jwInputPass");
        const isHidden = passInput.type === "password";
        passInput.type = isHidden ? "text" : "password";
        togglePassBtn.setAttribute("aria-label", isHidden ? "Ocultar senha" : "Mostrar senha");
        togglePassBtn.innerHTML = isHidden
          ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
          : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
        passInput.focus();
      });
    }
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
        errEl.textContent = err.message || "Usuário/e-mail ou senha inválidos.";
        errEl.classList.remove("hidden");
      } finally {
        btn.disabled = false;
        btn.textContent = "Entrar na Jornada";
      }
    });
  }

  function openLoginModal(redirectUrl = null, noticeText = "") {
    ensureLoginModal();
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

  async function handleLogout() {
    try {
      if (currentToken) await rpc("jw_logout", { p_token: currentToken });
    } catch {
      // ignore network error on logout
    }
    clearSessionLocal();
    syncNavbar();
    window.dispatchEvent(new CustomEvent("jw:auth-changed", { detail: { account: null } }));
    const p = window.location.pathname;
    if (p.endsWith("etapas.html") || p.endsWith("clientes.html") || p.endsWith("ordem-servico.html")) {
      window.location.href = "index.html";
    }
  }

  async function verifySessionOnLoad() {
    initCookieBanner();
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

  async function sendAccessEmail({ targetUserId = null, targetUsername = null, password = "", kind = "welcome" }) {
    if (!currentToken || (!password && kind !== "user_updated") || (!targetUserId && !targetUsername)) {
      return { ok: false, skipped: true, error: "Dados insuficientes para enviar o e-mail." };
    }
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/jw-send-access-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        },
        body: JSON.stringify({
          token: currentToken,
          target_user_id: targetUserId,
          target_username: targetUsername,
          password,
          kind
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { ok: false, error: data.error || `Falha ao enviar e-mail (HTTP ${res.status}).`, recipient: data.recipient };
      }
      return data;
    } catch (err) {
      return { ok: false, error: (err && err.message) || "Erro de conexão ao enviar o e-mail." };
    }
  }

  async function sendOsNotification({ docId }) {
    if (!currentToken || !docId) {
      return { ok: false, skipped: true, error: "Dados insuficientes para notificação." };
    }
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/jw-send-os-notification`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        },
        body: JSON.stringify({
          token: currentToken,
          doc_id: docId
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { ok: false, error: data.error || `Falha ao enviar notificação (HTTP ${res.status}).` };
      }
      return data;
    } catch (err) {
      return { ok: false, error: (err && err.message) || "Erro de conexão ao notificar O.S." };
    }
  }

  function openProfileSettingsModal() {
    if (!currentToken || !currentAccount) {
      openLoginModal();
      return;
    }
    const existing = document.getElementById("jwProfileSettingsModal");
    if (existing) existing.remove();

    const modal = document.createElement("div");
    modal.id = "jwProfileSettingsModal";
    modal.className = "modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-card modal-edit" style="max-width: 480px;">
        <div class="modal-header">
          <div>
            <span class="modal-routine-badge">Minha Conta · ${escapeHtml(currentAccount.username)}</span>
            <h3 class="modal-title">Configurações do Perfil</h3>
          </div>
          <button type="button" class="modal-close" id="btnCloseProfModal" aria-label="Fechar">&times;</button>
        </div>
        <form id="jwProfileSettingsForm" class="edit-form" novalidate>
          <div>
            <label class="form-label" for="jwProfName">Nome Completo *</label>
            <input id="jwProfName" type="text" class="form-input" value="${escapeHtml(currentAccount.contact_name || "")}" placeholder="Seu nome completo" required />
          </div>
          <div style="margin-top:12px;">
            <label class="form-label" for="jwProfEmail">E-mail</label>
            <input id="jwProfEmail" type="email" class="form-input" value="${escapeHtml(currentAccount.email || "")}" placeholder="seuemail@empresa.com.br" />
          </div>
          <div style="margin-top:14px;padding-top:14px;border-top:1px solid #E2E8F0;">
            <div style="font-size:12px;font-weight:700;color:#334155;margin-bottom:8px;">Alterar Senha <span style="font-weight:400;color:#64748B;">(opcional — deixe em branco para manter a atual)</span></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div>
                <label class="form-label" for="jwProfNewPass">Nova Senha</label>
                <input id="jwProfNewPass" type="password" class="form-input" placeholder="Mín. 4 caracteres" autocomplete="new-password" />
              </div>
              <div>
                <label class="form-label" for="jwProfConfirmPass">Confirmar Senha</label>
                <input id="jwProfConfirmPass" type="password" class="form-input" placeholder="Repita a nova senha" autocomplete="new-password" />
              </div>
            </div>
          </div>
          <p id="jwProfError" class="auth-error hidden" style="margin-top:12px;"></p>
          <p id="jwProfSuccess" style="display:none;margin-top:12px;padding:8px 12px;border-radius:8px;background:#DCFCE7;color:#166534;font-size:13px;font-weight:600;"></p>
          <div class="edit-form-actions" style="margin-top:18px;">
            <button type="button" id="btnCancelProfModal" class="btn-secondary-light">Fechar</button>
            <button type="submit" id="btnSaveProfModal" class="btn-primary-sm">Salvar Alterações</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelector("#btnCloseProfModal").addEventListener("click", close);
    modal.querySelector("#btnCancelProfModal").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });

    modal.querySelector("#jwProfileSettingsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = modal.querySelector("#jwProfError");
      const okEl = modal.querySelector("#jwProfSuccess");
      const btn = modal.querySelector("#btnSaveProfModal");
      errEl.classList.add("hidden");
      okEl.style.display = "none";

      const name = modal.querySelector("#jwProfName").value.trim();
      const email = modal.querySelector("#jwProfEmail").value.trim();
      const newPass = modal.querySelector("#jwProfNewPass").value;
      const confirmPass = modal.querySelector("#jwProfConfirmPass").value;

      if (!name) {
        errEl.textContent = "Informe seu nome completo.";
        errEl.classList.remove("hidden");
        modal.querySelector("#jwProfName").focus();
        return;
      }
      if (newPass || confirmPass) {
        if (newPass.length < 4) {
          errEl.textContent = "A nova senha deve ter pelo menos 4 caracteres.";
          errEl.classList.remove("hidden");
          modal.querySelector("#jwProfNewPass").focus();
          return;
        }
        if (newPass !== confirmPass) {
          errEl.textContent = "As senhas digitadas não conferem.";
          errEl.classList.remove("hidden");
          modal.querySelector("#jwProfConfirmPass").focus();
          return;
        }
      }

      btn.disabled = true;
      btn.textContent = "Salvando...";

      try {
        const updated = await rpc("jw_update_my_profile", {
          p_token: currentToken,
          p_contact_name: name,
          p_email: email,
          p_new_password: newPass
        });
        if (updated) {
          currentAccount = { ...currentAccount, ...updated };
          syncNavAuth();
        }
        modal.querySelector("#jwProfNewPass").value = "";
        modal.querySelector("#jwProfConfirmPass").value = "";
        okEl.textContent = newPass
          ? "Perfil e senha atualizados com sucesso!"
          : "Dados do perfil atualizados com sucesso!";
        okEl.style.display = "block";
      } catch (err) {
        errEl.textContent = err.message || "Erro ao atualizar seu perfil.";
        errEl.classList.remove("hidden");
      } finally {
        btn.disabled = false;
        btn.textContent = "Salvar Alterações";
      }
    });

    setTimeout(() => modal.querySelector("#jwProfName").focus(), 40);
  }

  window.JWAuth = {
    rpc,
    sendAccessEmail,
    sendOsNotification,
    cookies: { set: setCookie, get: getCookie, remove: deleteCookie, hasConsent: hasCookieConsent },
    isLoggedIn: () => Boolean(currentToken && currentAccount),
    getToken: () => currentToken,
    getAccount: () => currentAccount,
    isGp: () => Boolean(currentAccount && currentAccount.role === "gp"),
    isConsultant: () => Boolean(currentAccount && currentAccount.user_profile === "consultant"),
    getProfile: () => (!currentAccount ? null : (currentAccount.role === "gp" ? "gp" : (currentAccount.user_profile === "consultant" ? "consultant" : "client"))),
    getSelectedClientId,
    setSelectedClientId,
    openLoginModal,
    openProfileSettingsModal,
    openGpPanelModal: () => {
      window.location.href = "clientes.html";
    },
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

  // =========================================================
  // GLOBAL THEME TOGGLE (LIGHT / DARK)
  // =========================================================
  const THEME_KEY = "jw_theme_mode";
  function applyTheme(mode) {
    const isDark = mode === "dark";
    document.documentElement.classList.toggle("jw-dark", isDark);
    const btn = document.getElementById("btnJwThemeToggle");
    if (btn) {
      btn.title = isDark ? "Mudar para modo claro" : "Mudar para modo escuro";
      btn.setAttribute("aria-label", btn.title);
      btn.innerHTML = isDark
        ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    }
  }

  function mountThemeToggle() {
    if (document.getElementById("btnJwThemeToggle")) return;
    const navLinks = document.querySelector(".nav-links");
    if (!navLinks) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnJwThemeToggle";
    btn.className = "btn-nav-theme";
    btn.addEventListener("click", () => {
      const next = document.documentElement.classList.contains("jw-dark") ? "light" : "dark";
      try { localStorage.setItem(THEME_KEY, next); } catch {}
      applyTheme(next);
    });
    const authSlot = navLinks.querySelector("#jwNavAuthSlot");
    if (authSlot) navLinks.insertBefore(btn, authSlot);
    else navLinks.appendChild(btn);
    let saved = "light";
    try { saved = localStorage.getItem(THEME_KEY) || "light"; } catch {}
    applyTheme(saved);
  }

  // Apply immediately to avoid flash
  try {
    if (localStorage.getItem(THEME_KEY) === "dark") {
      document.documentElement.classList.add("jw-dark");
    }
  } catch {}
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountThemeToggle);
  } else {
    mountThemeToggle();
  }

  // =========================================================
  // GLOBAL INPUT MASKS & MATHEMATICAL CPF/CNPJ VALIDATORS
  // =========================================================
  const onlyDigits = (v) => String(v || "").replace(/\D/g, "");

  function formatPhone(v) {
    const d = onlyDigits(v).slice(0, 11);
    if (!d) return "";
    if (d.length <= 2) return `(${d}`;
    if (d.length <= 6) return `(${d.slice(0, 2)})${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)})${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)})${d.slice(2, 7)}-${d.slice(7)}`;
  }

  function formatCpf(v) {
    const d = onlyDigits(v).slice(0, 11);
    if (!d) return "";
    if (d.length <= 3) return d;
    if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
    if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
  }

  function formatCnpj(v) {
    const d = onlyDigits(v).slice(0, 14);
    if (!d) return "";
    if (d.length <= 2) return d;
    if (d.length <= 5) return `${d.slice(0, 2)}.${d.slice(2)}`;
    if (d.length <= 8) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5)}`;
    if (d.length <= 12) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8)}`;
    return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
  }

  function isValidCpf(v) {
    const d = onlyDigits(v);
    if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
    let sum = 0;
    for (let i = 0; i < 9; i++) sum += Number(d[i]) * (10 - i);
    let r = (sum * 10) % 11;
    if (r === 10) r = 0;
    if (r !== Number(d[9])) return false;
    sum = 0;
    for (let i = 0; i < 10; i++) sum += Number(d[i]) * (11 - i);
    r = (sum * 10) % 11;
    if (r === 10) r = 0;
    return r === Number(d[10]);
  }

  function isValidCnpj(v) {
    const d = onlyDigits(v);
    if (d.length !== 14 || /^(\d)\1{13}$/.test(d)) return false;
    const calc = (len) => {
      const weights = len === 12
        ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
        : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
      let sum = 0;
      for (let i = 0; i < len; i++) sum += Number(d[i]) * weights[i];
      const mod = sum % 11;
      return mod < 2 ? 0 : 11 - mod;
    };
    return calc(12) === Number(d[12]) && calc(13) === Number(d[13]);
  }

  function bindMask(el, formatter) {
    if (!el || el.dataset.jwMaskBound) return;
    el.dataset.jwMaskBound = "1";
    el.addEventListener("input", () => {
      el.value = formatter(el.value);
    });
    if (el.value) el.value = formatter(el.value);
  }

  window.JWMasks = {
    onlyDigits,
    formatPhone,
    formatCpf,
    formatCnpj,
    isValidCpf,
    isValidCnpj,
    attachPhoneMask: (el) => bindMask(el, formatPhone),
    attachCpfMask: (el) => bindMask(el, formatCpf),
    attachCnpjMask: (el) => bindMask(el, formatCnpj),
    attachCpfOrCrcMask: (el) => {
      if (!el || el.dataset.jwMaskBound) return;
      el.dataset.jwMaskBound = "1";
      el.addEventListener("input", () => {
        const raw = el.value;
        // If user is typing letters (e.g. CRC-GO 012345/O-0), leave free text
        if (/[a-zA-Z]/.test(raw)) return;
        const d = onlyDigits(raw);
        el.value = d.length > 11 ? formatCnpj(d) : formatCpf(d);
      });
    }
  };
})();
