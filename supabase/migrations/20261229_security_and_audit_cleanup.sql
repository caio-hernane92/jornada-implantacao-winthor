-- =============================================================================
-- Jornada de Implantação WinThor — Hardening & Limpeza de Overloads
-- =============================================================================
-- Nota: REVOKE EXECUTE nos helpers/triggers, ALTER FUNCTION search_path e
-- índices das FKs de jw_os_docs/jw_os_entries já foram aplicados diretamente.
-- Execute este script no SQL Editor do Supabase para concluir a limpeza dos
-- overloads antigos e adicionar auditoria nas exclusões de O.S.

-- 1. Remover overloads antigos (mantém apenas as assinaturas mais recentes)
drop function if exists public.jw_gp_save_client(
  text, uuid, text, text, text, text, boolean, date, boolean,
  text, text, text, text, text, text, text, text
);
drop function if exists public.jw_gp_save_client(
  text, uuid, text, text, text, text, boolean, date, boolean,
  text, text, text, text, text, text, text, text, text
);
drop function if exists public.jw_gp_save_user(
  text, uuid, uuid, text, text, text, text, boolean
);

-- 2. Registrar log de auditoria ao excluir apontamento de O.S.
create or replace function public.jw_os_delete_entry(
  p_token text,
  p_client_id uuid,
  p_entry_date date
)
returns jsonb
language plpgsql
security definer
set search_path = 'public', 'extensions'
as $$
declare
  v_ctx record;
  v_cl public.jw_clients;
  v_deleted integer := 0;
begin
  select * into v_ctx from public._jw_os_check_access(p_token, p_client_id);
  select * into v_cl from public.jw_clients where id = v_ctx.target_client_id;

  delete from public.jw_os_entries
   where client_id = v_ctx.target_client_id
     and entry_date = p_entry_date;

  get diagnostics v_deleted = row_count;

  if v_deleted > 0 then
    insert into public.jw_logs (
      event_type, category, client_id, client_name,
      actor_id, actor_username, actor_name, actor_role,
      item_key, item_label, completed, details
    ) values (
      'os_entry_deleted', 'os', v_ctx.target_client_id, coalesce(v_cl.company_name, ''),
      v_ctx.acc_id, v_ctx.acc_username, v_ctx.acc_name, v_ctx.acc_role,
      p_entry_date::text, format('Apontamento O.S. excluído (%s)', to_char(p_entry_date, 'DD/MM/YYYY')), false,
      jsonb_build_object('entry_date', p_entry_date, 'profile', v_ctx.acc_profile)
    );
  end if;

  return jsonb_build_object('ok', true);
end;
$$;

-- 3. Registrar log de auditoria ao excluir O.S. gerada do histórico
create or replace function public.jw_os_delete_doc(
  p_token text,
  p_doc_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = 'public', 'extensions'
as $$
declare
  v_doc public.jw_os_docs;
  v_cl public.jw_clients;
  v_ctx record;
begin
  select * into v_doc from public.jw_os_docs where id = p_doc_id;
  if not found then
    raise exception 'Ordem de Serviço não encontrada.';
  end if;

  select * into v_ctx from public._jw_os_check_access(p_token, v_doc.client_id);
  select * into v_cl from public.jw_clients where id = v_doc.client_id;

  delete from public.jw_os_docs where id = p_doc_id;

  insert into public.jw_logs (
    event_type, category, client_id, client_name,
    actor_id, actor_username, actor_name, actor_role,
    item_key, item_label, completed, details
  ) values (
    'os_doc_deleted', 'os', v_doc.client_id, coalesce(v_cl.company_name, ''),
    v_ctx.acc_id, v_ctx.acc_username, v_ctx.acc_name, v_ctx.acc_role,
    v_doc.os_number, format('O.S. %s excluída (%s)', v_doc.os_number, v_doc.periodo_label), false,
    jsonb_build_object('periodo_tipo', v_doc.periodo_tipo, 'aprovador', v_doc.aprovador_nome)
  );

  return jsonb_build_object('ok', true);
end;
$$;
