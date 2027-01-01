import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import nodemailer from "npm:nodemailer@6.9.15";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const gmailUser = Deno.env.get("GMAIL_USER") || "";
    const gmailPass = Deno.env.get("GMAIL_APP_PASSWORD") || "";

    if (!gmailUser || !gmailPass) {
      return new Response(
        JSON.stringify({ ok: false, error: "GMAIL_USER / GMAIL_APP_PASSWORD não configurados." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const admin = createClient(supabaseUrl, serviceKey);

    const { data: gps } = await admin
      .from("jw_accounts")
      .select("id, contact_name, email, username")
      .eq("role", "gp")
      .eq("active", true);

    const { data: clients } = await admin
      .from("jw_clients")
      .select("id, company_name, gp_account_id, include_treino2, include_wms, contador_nome, contador_crc_cpf, gestor_logistica_nome, gestor_logistica_cpf")
      .eq("active", true);

    const { data: rejectedOs } = await admin
      .from("jw_os_docs")
      .select("id, os_number, client_id, periodo_label, recusa_motivo")
      .eq("status", "recusada");

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailPass },
    });

    const sent: string[] = [];
    for (const gp of gps || []) {
      const toEmail = String(gp.email || "").trim();
      if (!toEmail) continue;

      const myClients = (clients || []).filter((c) => !c.gp_account_id || c.gp_account_id === gp.id);
      const rowsHtml = myClients.map((c) => {
        const contOk = Boolean(c.contador_nome && c.contador_crc_cpf);
        const gestOk = !c.include_wms || Boolean(c.gestor_logistica_nome && c.gestor_logistica_cpf);
        const status = contOk && gestOk ? "OK" : "Pendências obrigatórias";
        return `<tr><td style="padding:6px 8px;border:1px solid #E2E8F0;">${c.company_name}</td><td style="padding:6px 8px;border:1px solid #E2E8F0;text-align:center;">${c.include_wms ? "Sim" : "Não"}</td><td style="padding:6px 8px;border:1px solid #E2E8F0;text-align:center;">${status}</td></tr>`;
      }).join("");

      const rejCount = (rejectedOs || []).length;
      const html = `
        <div style="font-family:Arial,sans-serif;color:#0F172A;max-width:640px;margin:0 auto;">
          <div style="background:#0B1F35;color:#FFFFFF;padding:18px 22px;border-radius:10px 10px 0 0;">
            <h2 style="margin:0;font-size:18px;">Resumo Semanal da Carteira — Jornada WinThor</h2>
            <p style="margin:4px 0 0;font-size:12px;color:#CBD5E1;">TOTVS Oeste · ${new Date().toLocaleDateString("pt-BR")}</p>
          </div>
          <div style="padding:18px 22px;border:1px solid #E2E8F0;border-top:none;border-radius:0 0 10px 10px;">
            <p>Olá, <strong>${gp.contact_name || gp.username}</strong>!</p>
            <p>Você possui <strong>${myClients.length} projeto(s) ativo(s)</strong> na carteira${rejCount > 0 ? ` e <strong>${rejCount} O.S. recusada(s)</strong> aguardando ajuste` : ""}.</p>
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;margin:12px 0;">
              <thead><tr style="background:#F1F5F9;"><th style="padding:6px 8px;border:1px solid #E2E8F0;text-align:left;">Cliente</th><th style="padding:6px 8px;border:1px solid #E2E8F0;">WMS</th><th style="padding:6px 8px;border:1px solid #E2E8F0;">Status Termos</th></tr></thead>
              <tbody>${rowsHtml || '<tr><td colspan="3" style="padding:8px;">Nenhum projeto ativo.</td></tr>'}</tbody>
            </table>
            <p style="margin-top:14px;"><a href="https://jornada-implantacao-winthor.vercel.app/clientes.html" style="display:inline-block;background:#0284C7;color:#FFFFFF;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:700;">Abrir Gestão de Acessos →</a></p>
          </div>
        </div>
      `;

      await transporter.sendMail({
        from: `"Jornada WinThor — TOTVS Oeste" <${gmailUser}>`,
        to: toEmail,
        subject: `Resumo Semanal da Carteira WinThor — ${new Date().toLocaleDateString("pt-BR")}`,
        html,
      });
      sent.push(toEmail);
    }

    return new Response(
      JSON.stringify({ ok: true, sent }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: String(err) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
