// Jornada de Implantação WinThor — TOTVS Oeste
// Edge Function: sends the access e-mail (login + password) to a newly registered
// user (client or GP) or after a password reset done by the GP.
//
// Required secrets: GMAIL_USER         (e.g. "jornadawinthor@gmail.com")
//                   GMAIL_APP_PASSWORD (16-char Google App Password)
// Optional secrets: GMAIL_FROM_NAME    (defaults to "Jornada WinThor - TOTVS Oeste")
//                   JW_SITE_URL        (defaults to the Vercel production URL)
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.49.4";
import nodemailer from "npm:nodemailer@6.9.16";

const SITE_URL = (Deno.env.get("JW_SITE_URL") || "https://jornada-implantacao-winthor.vercel.app").replace(/\/+$/, "");
const GMAIL_USER = (Deno.env.get("GMAIL_USER") || "").trim();
const GMAIL_APP_PASSWORD = (Deno.env.get("GMAIL_APP_PASSWORD") || "").replace(/\s+/g, "");
const GMAIL_FROM_NAME = (Deno.env.get("GMAIL_FROM_NAME") || "Jornada WinThor - TOTVS Oeste").trim();
const ACCESS_EMAIL_BCC = (Deno.env.get("JW_ACCESS_EMAIL_BCC") || "caio.hernane.c@totvs.com.br").trim();

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

function esc(v: unknown): string {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type Payload = {
  user_id: string;
  username: string;
  email: string;
  contact_name: string;
  role: "gp" | "client";
  company_name: string;
  project_code: string;
  start_date: string | null;
  include_treino2: boolean;
  actor_id: string;
  actor_name: string;
  actor_email: string;
  actor_phone: string;
};

function credentialRow(label: string, value: string, mono = false) {
  return `
    <tr>
      <td style="padding:10px 16px;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;color:#64748B;text-transform:uppercase;letter-spacing:.04em;width:38%;">${esc(label)}</td>
      <td style="padding:10px 16px;border-bottom:1px solid #E2E8F0;font-size:15px;font-weight:800;color:#0B1F35;${mono ? "font-family:Consolas,'Courier New',monospace;" : ""}">${esc(value)}</td>
    </tr>`;
}

function buildEmail(p: Payload, password: string, kind: "welcome" | "password_reset") {
  const isGp = p.role === "gp";
  const isReset = kind === "password_reset";
  const firstName = (p.contact_name || p.username).split(" ")[0];
  const logoTotvs = `${SITE_URL}/assets/logo-totvs-white.png`;
  const logoWinthor = `${SITE_URL}/assets/winthor-symbol.png`;
  const year = new Date().getFullYear();

  const title = isReset
    ? `Sua senha de acesso foi <span style="color:#38D3FF;">redefinida</span>`
    : isGp
      ? `Bem-vindo(a) à equipe de <span style="color:#38D3FF;">Gestão WinThor</span>`
      : `Seu acesso à <span style="color:#38D3FF;">Jornada de Implantação WinThor</span>`;

  const intro = isReset
    ? `Olá, <strong>${esc(firstName)}</strong>! Sua senha de acesso ao portal <strong>Jornada de Implantação WinThor</strong> foi redefinida pelo Gerente de Projetos. Utilize os dados abaixo no seu próximo acesso.`
    : isGp
      ? `Olá, <strong>${esc(firstName)}</strong>! Você foi cadastrado(a) como <strong>Gerente de Projetos (GP)</strong> no portal <strong>Jornada de Implantação WinThor</strong>. Com este perfil você gerencia clientes e usuários, homologa a conclusão das etapas e acompanha o histórico de auditoria.`
      : `Olá, <strong>${esc(firstName)}</strong>! A <strong>${esc(p.company_name)}</strong> já está com o acesso liberado ao portal <strong>Jornada de Implantação WinThor</strong>. Nele você acompanha o cronograma do projeto, as etapas e atividades, assiste aos vídeos tutoriais das rotinas e registra comentários com o seu Gerente de Projetos.`;

  const subject = isReset
    ? "Sua senha da Jornada de Implantação WinThor foi redefinida"
    : isGp
      ? "Seu acesso de Gerente de Projetos à Jornada de Implantação WinThor"
      : `Seu acesso à Jornada de Implantação WinThor${p.company_name ? ` — ${p.company_name}` : ""}`;

  const startDate = p.start_date
    ? new Date(`${p.start_date}T12:00:00`).toLocaleDateString("pt-BR")
    : "";

  const projectRows = !isGp && !isReset
    ? `
      <tr><td style="padding:0 32px 8px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;">
          <tr><td style="padding:14px 18px;font-size:13px;color:#334155;line-height:1.7;">
            <strong style="color:#0B1F35;">Dados do projeto</strong><br/>
            Empresa: <strong>${esc(p.company_name)}</strong><br/>
            ${p.project_code ? `Código / Proposta: <strong>${esc(p.project_code)}</strong><br/>` : ""}
            ${startDate ? `Início do projeto: <strong>${esc(startDate)}</strong><br/>` : ""}
            Escopo de treinamentos: <strong>${p.include_treino2 ? "Essencial I + Essencial II" : "Essencial I"}</strong>
          </td></tr>
        </table>
      </td></tr>`
    : "";

  const steps = isGp
    ? [
        "Acesse o portal pelo botão acima e clique em <strong>Login</strong> no menu superior.",
        "Informe seu <strong>usuário</strong> (ou e-mail) e a <strong>senha</strong> acima.",
        "Use o menu <strong>Gestão de Clientes</strong> para cadastrar clientes, usuários e outros GPs.",
        "Em <strong>Etapas &amp; Atividades</strong>, selecione o cliente e homologue a conclusão das etapas.",
      ]
    : [
        "Acesse o portal pelo botão acima e clique em <strong>Login</strong> no menu superior.",
        "Informe seu <strong>usuário</strong> (ou e-mail) e a <strong>senha</strong> acima.",
        "Abra <strong>Etapas &amp; Atividades</strong> para ver o cronograma, as rotinas e os vídeos tutoriais.",
        "Marque os vídeos assistidos e as atividades concluídas: a evolução do projeto é calculada automaticamente.",
      ];

  const stepsHtml = steps
    .map((s, i) => `
      <tr>
        <td valign="top" style="padding:6px 12px 6px 0;width:28px;">
          <div style="width:24px;height:24px;line-height:24px;border-radius:12px;background:#0B1F35;color:#38D3FF;font-size:12px;font-weight:800;text-align:center;">${i + 1}</div>
        </td>
        <td style="padding:6px 0;font-size:14px;color:#334155;line-height:1.55;">${s}</td>
      </tr>`)
    .join("");

  const gpContact = p.actor_email
    ? `<strong>${esc(p.actor_name)}</strong> · <a href="mailto:${esc(p.actor_email)}" style="color:#0284C7;text-decoration:none;">${esc(p.actor_email)}</a>`
    : `<strong>${esc(p.actor_name)}</strong>`;

  const rawDigits = String(p.actor_phone || "").replace(/\D+/g, "");
  const waNumber = rawDigits
    ? (rawDigits.length <= 11 && !rawDigits.startsWith("55") ? `55${rawDigits}` : rawDigits)
    : "";
  const waMsg = encodeURIComponent(
    `Olá ${p.actor_name}, recebi o e-mail de acesso à Jornada de Implantação WinThor (${p.company_name || "Portal WinThor"}) e gostaria de falar com você.`
  );
  const waBtnHtml = waNumber
    ? `<div style="margin-top:12px;">
         <a href="https://wa.me/${waNumber}?text=${waMsg}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#25D366;color:#FFFFFF;font-size:13px;font-weight:800;text-decoration:none;padding:9px 18px;border-radius:999px;">Falar no WhatsApp</a>
       </div>`
    : "";

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="color-scheme" content="light" />
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#EEF1F5;font-family:'Plus Jakarta Sans','Segoe UI',Arial,Helvetica,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(isReset ? "Sua nova senha de acesso ao portal Jornada de Implantação WinThor." : "Seu usuário e senha de acesso ao portal Jornada de Implantação WinThor.")}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF1F5;">
    <tr><td align="center" style="padding:28px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:16px;overflow:hidden;box-shadow:0 8px 28px rgba(11,31,53,.10);">

        <!-- HERO (mesmo padrão da primeira seção da página inicial) -->
        <tr>
          <td bgcolor="#1E232B" style="background-color:#1E232B;background-image:linear-gradient(155deg,#090B0E 0%,#1E232B 38%,#5C6470 74%,#D4D9E0 100%);padding:28px 32px 34px;">
            <table role="presentation" cellpadding="0" cellspacing="0">
              <tr>
                <td valign="middle" style="padding-right:16px;">
                  <img src="${logoTotvs}" width="126" height="42" alt="TOTVS Oeste" style="display:block;border:0;width:126px;height:auto;" />
                </td>
                <td valign="middle" style="border-left:1px solid rgba(255,255,255,.28);padding-left:16px;">
                  <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                    <td valign="middle" style="padding-right:9px;">
                      <img src="${logoWinthor}" width="34" height="34" alt="WinThor" style="display:block;border:0;width:34px;height:34px;" />
                    </td>
                    <td valign="middle" style="color:#FFFFFF;font-size:15px;line-height:1.15;">
                      Linha <strong style="color:#38D3FF;">WinThor</strong><br/>
                      <span style="font-size:11px;color:#CBD5E1;">Distribuição &amp; Varejo</span>
                    </td>
                  </tr></table>
                </td>
              </tr>
            </table>
            <div style="height:26px;line-height:26px;">&nbsp;</div>
            <div style="font-size:11px;font-weight:800;letter-spacing:.14em;color:#38D3FF;text-transform:uppercase;">${isReset ? "Redefinição de senha" : "Acesso liberado"}</div>
            <h1 style="margin:8px 0 0;font-size:26px;line-height:1.25;font-weight:800;color:#FFFFFF;">${title}</h1>
          </td>
        </tr>

        <!-- INTRO -->
        <tr><td style="padding:28px 32px 18px;font-size:15px;line-height:1.65;color:#334155;">${intro}</td></tr>

        <!-- CREDENTIALS -->
        <tr><td style="padding:0 32px 18px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1.5px solid #BAE6FD;border-radius:12px;overflow:hidden;">
            <tr><td colspan="2" style="background:#F0F9FF;padding:12px 16px;font-size:13px;font-weight:800;color:#0369A1;border-bottom:1px solid #BAE6FD;">🔐 Seus dados de acesso</td></tr>
            ${credentialRow("Portal", SITE_URL.replace(/^https?:\/\//, ""))}
            ${credentialRow("Usuário", p.username, true)}
            ${p.email ? credentialRow("E-mail", p.email) : ""}
            ${credentialRow(isReset ? "Nova senha" : "Senha", password, true)}
          </table>
          <p style="margin:10px 2px 0;font-size:12px;color:#64748B;line-height:1.5;">O login pode ser feito com o <strong>usuário</strong> ou com o <strong>e-mail</strong>. Guarde esta senha em local seguro e não a compartilhe.</p>
        </td></tr>

        ${projectRows}

        <!-- CTA -->
        <tr><td align="center" style="padding:14px 32px 22px;">
          <a href="${SITE_URL}/" target="_blank" style="display:inline-block;background:#00B8F0;background-image:linear-gradient(135deg,#00C8FF,#0284C7);color:#FFFFFF;font-size:15px;font-weight:800;text-decoration:none;padding:14px 34px;border-radius:999px;">Acessar a Jornada WinThor →</a>
        </td></tr>

        <!-- STEPS -->
        <tr><td style="padding:0 32px 22px;">
          <div style="font-size:15px;font-weight:800;color:#0B1F35;margin-bottom:8px;">Como acessar</div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${stepsHtml}</table>
        </td></tr>

        <!-- GP CONTACT -->
        <tr><td style="padding:0 32px 28px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC;border-left:4px solid #00C8FF;border-radius:8px;">
            <tr><td style="padding:12px 16px;font-size:13px;color:#334155;line-height:1.6;">
              ${isGp && !isReset ? "Cadastro realizado por" : "Dúvidas ou nova senha? Fale com seu Gerente de Projetos"}:<br/>${gpContact}${waBtnHtml}
            </td></tr>
          </table>
        </td></tr>

        <!-- FOOTER -->
        <tr>
          <td bgcolor="#0B0D10" style="background:#0B0D10;padding:20px 32px;text-align:center;">
            <img src="${logoTotvs}" width="84" height="28" alt="TOTVS Oeste" style="display:inline-block;border:0;width:84px;height:auto;opacity:.9;" />
            <div style="margin-top:8px;font-size:12px;color:#CBD5E1;">Jornada de Implantação WinThor - <a href="https://oeste.totvs.com/" style="color:#FFFFFF;text-decoration:none;font-weight:700;">Totvs Oeste</a></div>
            <div style="margin-top:6px;font-size:10px;color:#94A3B8;">E-mail automático enviado pelo portal. Por favor, não responda a esta mensagem.</div>
            <div style="margin-top:10px;font-size:8.5px;color:#64748B;letter-spacing:.02em;">© ${year} · Aplicação desenvolvida por <a href="https://www.linkedin.com/in/caiohernane/" style="color:#64748B;text-decoration:underline;">Caio Hernane Costa Lima</a></div>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = [
    isReset ? "Sua senha da Jornada de Implantação WinThor foi redefinida." : "Seu acesso à Jornada de Implantação WinThor - TOTVS Oeste",
    "",
    `Olá, ${firstName}!`,
    "",
    `Portal: ${SITE_URL}/`,
    `Usuário: ${p.username}`,
    p.email ? `E-mail: ${p.email}` : "",
    `${isReset ? "Nova senha" : "Senha"}: ${password}`,
    !isGp && p.company_name ? `Empresa: ${p.company_name}` : "",
    "",
    "Clique em Login no menu superior do portal e informe seu usuário (ou e-mail) e senha.",
    `Gerente de Projetos: ${p.actor_name}${p.actor_email ? ` (${p.actor_email})` : ""}${waNumber ? ` · WhatsApp: https://wa.me/${waNumber}` : ""}`,
    "",
    "Jornada de Implantação WinThor - Totvs Oeste",
    "Aplicação desenvolvida por Caio Hernane Costa Lima",
  ].filter((l) => l !== "").join("\n");

  return { subject, html, text };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ ok: false, error: "Método não permitido." }, 405);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Requisição inválida." }, 400);
  }

  const token = String(body.token || "");
  const password = String(body.password || "");
  const kind = body.kind === "password_reset" ? "password_reset" : "welcome";
  const targetUserId = body.target_user_id ? String(body.target_user_id) : null;
  const targetUsername = body.target_username ? String(body.target_username) : null;

  if (!token || !password || (!targetUserId && !targetUsername)) {
    return json({ ok: false, error: "Dados insuficientes para enviar o e-mail." }, 400);
  }

  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await admin.rpc("jw_email_access_payload", {
    p_token: token,
    p_target_user_id: targetUserId,
    p_target_username: targetUsername,
    p_password: password,
  });

  if (error || !data) {
    return json({ ok: false, error: error?.message || "Não foi possível validar o envio." }, 403);
  }

  const p = data as Payload;

  const log = async (status: string, recipient: string, detail: string) => {
    await admin.rpc("jw_email_log", {
      p_actor_id: p.actor_id,
      p_target_user_id: p.user_id,
      p_kind: kind,
      p_status: status,
      p_recipient: recipient,
      p_detail: detail,
    });
  };

  if (!p.email) {
    await log("skipped", "", "Usuário sem e-mail cadastrado.");
    return json({ ok: false, skipped: true, error: "Usuário sem e-mail cadastrado." });
  }

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    await log("failed", p.email, "GMAIL_USER ou GMAIL_APP_PASSWORD não configurados.");
    return json({ ok: false, error: "Envio de e-mail ainda não configurado (GMAIL_USER / GMAIL_APP_PASSWORD)." }, 500);
  }

  const { subject, html, text } = buildEmail(p, password, kind);

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: GMAIL_USER,
        pass: GMAIL_APP_PASSWORD,
      },
    });

    const bccList = ACCESS_EMAIL_BCC
      .split(",")
      .map((addr) => addr.trim())
      .filter((addr) => addr && addr.toLowerCase() !== p.email.trim().toLowerCase());

    const info = await transporter.sendMail({
      from: `"${GMAIL_FROM_NAME}" <${GMAIL_USER}>`,
      to: p.email,
      ...(bccList.length > 0 ? { bcc: bccList.join(", ") } : {}),
      replyTo: p.actor_email || GMAIL_USER,
      subject,
      html,
      text,
    });

    const logDetail = bccList.length > 0
      ? `${info.messageId || ""} (BCC: ${bccList.join(", ")})`.trim()
      : String(info.messageId || "");
    await log("sent", p.email, logDetail);
    return json({ ok: true, recipient: p.email, bcc: bccList, id: info.messageId || null });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Falha ao enviar e-mail via Gmail SMTP.";
    await log("failed", p.email, msg);
    return json({ ok: false, error: msg, recipient: p.email }, 502);
  }
});
