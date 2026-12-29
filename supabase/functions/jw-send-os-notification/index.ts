// Jornada de Implantação WinThor — TOTVS Oeste
// Edge Function: sends an automatic notification e-mail to the client contact
// AND active GP(s) whenever a consultant (or GP) generates an Ordem de Serviço (O.S.).
//
// Required secrets: GMAIL_USER
//                   GMAIL_APP_PASSWORD
// Optional secrets: GMAIL_FROM_NAME    (defaults to "Jornada WinThor - TOTVS Oeste")
//                   JW_SITE_URL        (defaults to the Vercel production URL)
//                   JW_ACCESS_EMAIL_BCC (defaults to "caio.hernane.c@totvs.com.br")
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.49.4";
import nodemailer from "npm:nodemailer@6.9.16";

const SITE_URL = (Deno.env.get("JW_SITE_URL") || "https://jornada-implantacao-winthor.vercel.app").replace(/\/+$/, "");
const GMAIL_USER = (Deno.env.get("GMAIL_USER") || "").trim();
const GMAIL_APP_PASSWORD = (Deno.env.get("GMAIL_APP_PASSWORD") || "").replace(/\s+/g, "");
const GMAIL_FROM_NAME = (Deno.env.get("GMAIL_FROM_NAME") || "Jornada WinThor - TOTVS Oeste").trim();
const DEFAULT_BCC = (Deno.env.get("JW_ACCESS_EMAIL_BCC") || "caio.hernane.c@totvs.com.br").trim();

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

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function fmtMin(mins: number) {
  const safe = Math.max(0, Math.round(Number(mins || 0)));
  return `${pad(Math.floor(safe / 60))}:${pad(safe % 60)}h`;
}

function fmtDateBR(iso: string) {
  if (!iso) return "";
  const parts = String(iso).slice(0, 10).split("-");
  if (parts.length !== 3) return String(iso);
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

type Entry = {
  entry_date: string;
  hora_entrada: string;
  hora_almoco: string;
  hora_saida: string;
  minutos_trabalhados: number;
  descricao: string;
};

type Payload = {
  doc_id: string;
  os_number: string;
  periodo_tipo: string;
  periodo_label: string;
  total_dias: number;
  total_minutos: number;
  aprovador_nome: string;
  aprovador_funcao: string;
  data_geracao: string;
  generated_by_name: string;
  header_snapshot: Record<string, string>;
  entries_snapshot: Entry[];
  client_id: string;
  company_name: string;
  client_email: string;
  gp_emails: string[];
  gp_name: string;
  gp_phone: string;
  actor_id: string;
  actor_name: string;
};

function buildOsEmail(p: Payload) {
  const logoTotvs = `${SITE_URL}/assets/logo-totvs-white.png`;
  const logoWinthor = `${SITE_URL}/assets/winthor-symbol.png`;
  const year = new Date().getFullYear();
  const totalHrs = fmtMin(p.total_minutos);
  const tipoLabel = p.periodo_tipo === "diario"
    ? "Diário"
    : p.periodo_tipo === "semanal"
      ? "Semanal"
      : p.periodo_tipo === "intervalo"
        ? "Intervalo"
        : "Mensal";
  const aprovador = `${p.aprovador_nome || ""}${p.aprovador_funcao ? ` — ${p.aprovador_funcao}` : ""}`;
  const entries = Array.isArray(p.entries_snapshot) ? p.entries_snapshot : [];
  const h = p.header_snapshot || {};

  const subject = `Nova O.S. gerada (${p.os_number}) — ${p.company_name} · ${totalHrs}`;

  const rowsHtml = entries.length === 0
    ? `<tr><td colspan="4" style="padding:10px;text-align:center;color:#64748B;">Sem detalhes de atividades.</td></tr>`
    : entries.map((e) => `
      <tr>
        <td style="padding:7px 8px;border-bottom:1px solid #E2E8F0;font-size:12px;white-space:nowrap;color:#0B1F35;"><strong>${fmtDateBR(e.entry_date)}</strong></td>
        <td style="padding:7px 8px;border-bottom:1px solid #E2E8F0;font-size:12px;white-space:nowrap;color:#475569;text-align:center;">${esc(e.hora_entrada)} – ${esc(e.hora_saida)} (alm. ${esc(e.hora_almoco)})</td>
        <td style="padding:7px 8px;border-bottom:1px solid #E2E8F0;font-size:12px;white-space:nowrap;font-weight:700;color:#15803D;text-align:center;">${fmtMin(e.minutos_trabalhados)}</td>
        <td style="padding:7px 8px;border-bottom:1px solid #E2E8F0;font-size:12px;color:#334155;">${esc(e.descricao)}</td>
      </tr>`).join("");

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="color-scheme" content="light" />
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#EEF1F5;font-family:'Plus Jakarta Sans','Segoe UI',Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF1F5;">
    <tr><td align="center" style="padding:28px 12px;">
      <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="width:100%;max-width:640px;background:#FFFFFF;border-radius:16px;overflow:hidden;box-shadow:0 8px 28px rgba(11,31,53,.10);">

        <!-- HERO -->
        <tr>
          <td bgcolor="#1E232B" style="background-color:#1E232B;background-image:linear-gradient(155deg,#090B0E 0%,#1E232B 38%,#5C6470 74%,#D4D9E0 100%);padding:24px 30px 28px;">
            <table role="presentation" cellpadding="0" cellspacing="0">
              <tr>
                <td valign="middle" style="padding-right:16px;">
                  <img src="${logoTotvs}" width="118" height="39" alt="TOTVS Oeste" style="display:block;border:0;width:118px;height:auto;" />
                </td>
                <td valign="middle" style="border-left:1px solid rgba(255,255,255,.28);padding-left:16px;">
                  <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                    <td valign="middle" style="padding-right:9px;">
                      <img src="${logoWinthor}" width="32" height="32" alt="WinThor" style="display:block;border:0;width:32px;height:32px;" />
                    </td>
                    <td valign="middle" style="color:#FFFFFF;font-size:14px;line-height:1.15;">
                      Linha <strong style="color:#38D3FF;">WinThor</strong><br/>
                      <span style="font-size:10.5px;color:#CBD5E1;">Distribuição &amp; Varejo</span>
                    </td>
                  </tr></table>
                </td>
              </tr>
            </table>
            <div style="height:20px;line-height:20px;">&nbsp;</div>
            <div style="font-size:11px;font-weight:800;letter-spacing:.14em;color:#38D3FF;text-transform:uppercase;">Notificação de Horas Apontadas</div>
            <h1 style="margin:6px 0 0;font-size:23px;line-height:1.25;font-weight:800;color:#FFFFFF;">Ordem de Serviço <span style="color:#38D3FF;">${esc(p.os_number)}</span></h1>
          </td>
        </tr>

        <!-- INTRO -->
        <tr><td style="padding:24px 30px 14px;font-size:14px;line-height:1.6;color:#334155;">
          Uma nova <strong>Ordem de Serviço (O.S.)</strong> com apontamento de horas foi gerada por <strong>${esc(p.generated_by_name || p.actor_name)}</strong> para o projeto da empresa <strong>${esc(p.company_name)}</strong>.
        </td></tr>

        <!-- SUMMARY -->
        <tr><td style="padding:0 30px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F0F9FF;border:1.5px solid #BAE6FD;border-radius:12px;">
            <tr><td style="padding:14px 18px;font-size:13px;color:#0B1F35;line-height:1.75;">
              <strong>Cliente:</strong> ${esc(h.nome_cliente || p.company_name)}<br/>
              ${h.cod_cliente ? `<strong>Código do Cliente:</strong> ${esc(h.cod_cliente)} &nbsp;·&nbsp; ` : ""}${h.cod_projeto ? `<strong>Código do Projeto:</strong> ${esc(h.cod_projeto)}<br/>` : ""}
              ${h.proposta ? `<strong>Proposta Comercial:</strong> ${esc(h.proposta)}<br/>` : ""}
              <strong>Período (${esc(tipoLabel)}):</strong> ${esc(p.periodo_label)}<br/>
              <strong>Total Apontado:</strong> <span style="color:#15803D;font-weight:800;">${p.total_dias} ${p.total_dias === 1 ? "dia" : "dias"} · ${totalHrs}</span><br/>
              <strong>Aprovador designado:</strong> ${esc(aprovador)}<br/>
              <strong>Data de emissão:</strong> ${fmtDateBR(p.data_geracao)} &nbsp;·&nbsp; <strong>Assinatura:</strong> Eletronica
            </td></tr>
          </table>
        </td></tr>

        <!-- ENTRIES TABLE -->
        <tr><td style="padding:0 30px 18px;">
          <div style="font-size:13px;font-weight:800;color:#0B1F35;margin-bottom:8px;">Resumo das atividades apontadas</div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;">
            <thead>
              <tr style="background:#F8FAFC;">
                <th style="padding:8px;border-bottom:1px solid #CBD5E1;font-size:11px;text-align:left;color:#475569;">Data</th>
                <th style="padding:8px;border-bottom:1px solid #CBD5E1;font-size:11px;text-align:center;color:#475569;">Horário</th>
                <th style="padding:8px;border-bottom:1px solid #CBD5E1;font-size:11px;text-align:center;color:#475569;">Horas</th>
                <th style="padding:8px;border-bottom:1px solid #CBD5E1;font-size:11px;text-align:left;color:#475569;">Descrição</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </td></tr>

        <!-- CTA -->
        <tr><td align="center" style="padding:8px 30px 24px;">
          <a href="${SITE_URL}/ordem-servico.html" target="_blank" style="display:inline-block;background:#00B8F0;background-image:linear-gradient(135deg,#00C8FF,#0284C7);color:#FFFFFF;font-size:14px;font-weight:800;text-decoration:none;padding:12px 30px;border-radius:999px;">Acessar Portal de O.S. →</a>
        </td></tr>

        <!-- FOOTER -->
        <tr>
          <td bgcolor="#0B0D10" style="background:#0B0D10;padding:18px 30px;text-align:center;">
            <img src="${logoTotvs}" width="80" height="27" alt="TOTVS Oeste" style="display:inline-block;border:0;width:80px;height:auto;opacity:.9;" />
            <div style="margin-top:8px;font-size:12px;color:#CBD5E1;">Jornada de Implantação WinThor - <a href="https://oeste.totvs.com/" style="color:#FFFFFF;text-decoration:none;font-weight:700;">Totvs Oeste</a></div>
            <div style="margin-top:6px;font-size:10px;color:#94A3B8;">Notificação automática de apontamento de horas (O.S.).</div>
            <div style="margin-top:8px;font-size:8.5px;color:#64748B;">© ${year} · Aplicação desenvolvida por <a href="https://www.linkedin.com/in/caiohernane/" style="color:#64748B;text-decoration:underline;">Caio Hernane Costa Lima</a></div>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const lines = entries.map((e) =>
    `- ${fmtDateBR(e.entry_date)} | ${e.hora_entrada}-${e.hora_saida} (alm. ${e.hora_almoco}) | ${fmtMin(e.minutos_trabalhados)} | ${e.descricao}`
  );

  const text = [
    `Nova Ordem de Serviço gerada: ${p.os_number}`,
    `Cliente: ${h.nome_cliente || p.company_name}`,
    `Período (${tipoLabel}): ${p.periodo_label}`,
    `Total: ${p.total_dias} dia(s) · ${totalHrs}`,
    `Gerada por: ${p.generated_by_name || p.actor_name}`,
    `Aprovador designado: ${aprovador}`,
    `Data de emissão: ${fmtDateBR(p.data_geracao)} | Assinatura: Eletronica`,
    "",
    "Atividades:",
    ...lines,
    "",
    `Portal: ${SITE_URL}/ordem-servico.html`,
  ].join("\n");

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
  const docId = String(body.doc_id || "");
  if (!token || !docId) {
    return json({ ok: false, error: "Token e doc_id são obrigatórios." }, 400);
  }

  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await admin.rpc("jw_os_notification_payload", {
    p_token: token,
    p_doc_id: docId,
  });

  if (error || !data) {
    return json({ ok: false, error: error?.message || "Não foi possível carregar dados da O.S." }, 403);
  }

  const p = data as Payload;

  const toSet = new Set<string>();
  if (p.client_email) toSet.add(p.client_email.trim().toLowerCase());
  if (Array.isArray(p.gp_emails)) {
    p.gp_emails.forEach((em) => {
      const clean = String(em || "").trim().toLowerCase();
      if (clean) toSet.add(clean);
    });
  }
  const toList = Array.from(toSet);

  const bccList = DEFAULT_BCC
    .split(",")
    .map((addr) => addr.trim().toLowerCase())
    .filter((addr) => addr && !toSet.has(addr));

  const log = async (status: string, recipients: string, detail: string) => {
    await admin.rpc("jw_os_notification_log", {
      p_actor_id: p.actor_id,
      p_client_id: p.client_id,
      p_client_name: p.company_name,
      p_os_number: p.os_number,
      p_status: status,
      p_recipients: recipients,
      p_detail: detail,
    });
  };

  if (toList.length === 0) {
    await log("failed", "", "Nenhum e-mail de cliente ou GP cadastrado.");
    return json({ ok: false, skipped: true, error: "Nenhum e-mail de cliente ou GP cadastrado." });
  }

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    await log("failed", toList.join(", "), "GMAIL_USER ou GMAIL_APP_PASSWORD não configurados.");
    return json({ ok: false, error: "Envio de e-mail não configurado." }, 500);
  }

  const { subject, html, text } = buildOsEmail(p);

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

    const info = await transporter.sendMail({
      from: `"${GMAIL_FROM_NAME}" <${GMAIL_USER}>`,
      to: toList.join(", "),
      ...(bccList.length > 0 ? { bcc: bccList.join(", ") } : {}),
      subject,
      html,
      text,
    });

    const recStr = bccList.length > 0
      ? `${toList.join(", ")} (BCC: ${bccList.join(", ")})`
      : toList.join(", ");
    await log("sent", recStr, String(info.messageId || ""));
    return json({ ok: true, recipients: toList, bcc: bccList, id: info.messageId || null });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Falha ao enviar notificação via Gmail SMTP.";
    await log("failed", toList.join(", "), msg);
    return json({ ok: false, error: msg }, 502);
  }
});
