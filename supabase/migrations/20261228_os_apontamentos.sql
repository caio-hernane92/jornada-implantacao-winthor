-- =============================================================================
-- Jornada de Implantação WinThor — TOTVS Oeste
-- Módulo de Apontamento e Emissão de Ordem de Serviço (O.S.)
-- Perfis permitidos: GP (todos os clientes) e Consultor (cliente vinculado)
-- =============================================================================

-- 0. Libera a categoria 'os' na tabela de auditoria jw_logs
alter table public.jw_logs drop constraint if exists jw_logs_category_check;
alter table public.jw_logs add constraint jw_logs_category_check
  check (category = any (array['user'::text, 'task'::text, 'video'::text, 'phase'::text, 'client'::text, 'termo'::text, 'os'::text]));

-- 1. Tabela de apontamentos diários (horas trabalhadas + descrição)
create table if not exists public.jw_os_entries (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.jw_clients(id) on delete cascade,
  account_id uuid references public.jw_accounts(id) on delete set null,
  entry_date date not null,
  hora_entrada text not null,
  hora_almoco text not null default '01:00',
  hora_saida text not null,
  minutos_trabalhados integer not null default 0,
  descricao text not null,
  author_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint jw_os_entries_client_date_unique unique (client_id, entry_date)
);

create index if not exists idx_jw_os_entries_client_date
  on public.jw_os_entries (client_id, entry_date desc);

alter table public.jw_os_entries enable row level security;

-- 2. Tabela de histórico de Ordens de Serviço geradas
create table if not exists public.jw_os_docs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.jw_clients(id) on delete cascade,
  generated_by_id uuid references public.jw_accounts(id) on delete set null,
  generated_by_name text not null default '',
  os_number text not null default '',
  periodo_tipo text not null check (periodo_tipo in ('mensal', 'semanal', 'diario', 'intervalo')),
  periodo_inicio date not null,
  periodo_fim date not null,
  periodo_label text not null default '',
  total_dias integer not null default 0,
  total_minutos integer not null default 0,
  aprovador_nome text not null,
  aprovador_funcao text not null default '',
  assinatura_tipo text not null default 'Eletronica',
  data_geracao date not null default current_date,
  header_snapshot jsonb not null default '{}'::jsonb,
  entries_snapshot jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_jw_os_docs_client_created
  on public.jw_os_docs (client_id, created_at desc);

alter table public.jw_os_docs enable row level security;

-- Helper interno: valida se o usuário é GP ou Consultor e resolve o client_id
create or replace function public._jw_os_check_access(
  p_token text,
  p_client_id uuid
)
returns table (
  acc_id uuid,
  acc_username text,
  acc_name text,
  acc_role text,
  acc_profile text,
  target_client_id uuid
)
language plpgsql
security definer
set search_path = 'public', 'extensions'
as $$
declare
  v_acc public.jw_accounts;
  v_profile text;
  v_target uuid;
begin
  v_acc := public._jw_auth(p_token);
  v_profile := coalesce(nullif(trim(coalesce(v_acc.user_profile, '')), ''), 'client');

  if v_acc.role <> 'gp' and v_profile <> 'consultant' then
    raise exception 'Acesso restrito ao perfil Consultor ou Gerente de Projetos (GP).';
  end if;

  if v_acc.role = 'gp' then
    v_target := p_client_id;
    if v_target is null then
      select id into v_target from public.jw_clients order by company_name asc limit 1;
    end if;
  else
    v_target := v_acc.client_id;
    if v_target is null then
      raise exception 'Seu usuário consultor não está vinculado a nenhum cliente.';
    end if;
  end if;

  if v_target is null then
    raise exception 'Cliente não encontrado.';
  end if;

  return query select
    v_acc.id,
    v_acc.username,
    coalesce(nullif(trim(v_acc.contact_name), ''), v_acc.username),
    v_acc.role,
    v_profile,
    v_target;
end;
$$;

-- Helper interno: converte HH:MM em minutos
create or replace function public._jw_hhmm_to_minutes(p_hhmm text)
returns integer
language plpgsql
immutable
as $$
declare
  v_parts text[];
  v_h integer;
  v_m integer;
begin
  if p_hhmm is null or position(':' in p_hhmm) = 0 then
    return 0;
  end if;
  v_parts := string_to_array(trim(p_hhmm), ':');
  v_h := coalesce(nullif(v_parts[1], '')::integer, 0);
  v_m := coalesce(nullif(v_parts[2], '')::integer, 0);
  return v_h * 60 + v_m;
exception when others then
  return 0;
end;
$$;

-- 3. RPC: dados do cliente + proposta comercial + padrões TOTVS Oeste
create or replace function public.jw_os_get_client_data(
  p_token text,
  p_client_id uuid default null
)
returns jsonb
language plpgsql
security definer
set search_path = 'public', 'extensions'
as $$
declare
  v_ctx record;
  v_cl public.jw_clients;
  v_proposta text := '';
  v_coord_totvs text := '';
begin
  select * into v_ctx from public._jw_os_check_access(p_token, p_client_id);

  select * into v_cl from public.jw_clients where id = v_ctx.target_client_id;
  if not found then
    raise exception 'Cliente não encontrado.';
  end if;

  if v_cl.dashboard_projeto_id is not null then
    select coalesce(nullif(trim(p.codigo_proposta), ''), '')
      into v_proposta
      from public.projetos p
     where p.id = v_cl.dashboard_projeto_id;
  end if;

  -- Busca primeiro GP cadastrado para preencher Gerente/Coordenador TOTVS
  select coalesce(nullif(trim(a.contact_name), ''), a.username)
    into v_coord_totvs
    from public.jw_accounts a
   where a.role = 'gp'
     and coalesce(a.active, true) = true
   order by a.created_at asc
   limit 1;

  return jsonb_build_object(
    'client', row_to_json(v_cl)::jsonb,
    'segmento', 'Distribuição e Varejo',
    'unidade', 'TOTVS Oeste',
    'proposta', coalesce(v_proposta, ''),
    'coord_totvs', coalesce(nullif(v_coord_totvs, ''), 'TOTVS Oeste'),
    'coord_cliente', coalesce(
      nullif(trim(v_cl.gerente_projeto_cliente), ''),
      nullif(trim(v_cl.proprietario), ''),
      nullif(trim(v_cl.contact_name), ''),
      ''
    )
  );
end;
$$;

-- 4. RPC: listar apontamentos por período
create or replace function public.jw_os_list_entries(
  p_token text,
  p_client_id uuid default null,
  p_start_date date default null,
  p_end_date date default null
)
returns jsonb
language plpgsql
security definer
set search_path = 'public', 'extensions'
as $$
declare
  v_ctx record;
  v_res jsonb;
begin
  select * into v_ctx from public._jw_os_check_access(p_token, p_client_id);

  select coalesce(jsonb_agg(jsonb_build_object(
    'id', e.id,
    'client_id', e.client_id,
    'entry_date', e.entry_date,
    'hora_entrada', e.hora_entrada,
    'hora_almoco', e.hora_almoco,
    'hora_saida', e.hora_saida,
    'minutos_trabalhados', e.minutos_trabalhados,
    'descricao', e.descricao,
    'author_name', e.author_name,
    'updated_at', e.updated_at
  ) order by e.entry_date asc), '[]'::jsonb)
    into v_res
    from public.jw_os_entries e
   where e.client_id = v_ctx.target_client_id
     and (p_start_date is null or e.entry_date >= p_start_date)
     and (p_end_date is null or e.entry_date <= p_end_date);

  return v_res;
end;
$$;

-- 5. RPC: salvar 1 ou vários apontamentos (usado também para replicar na semana)
create or replace function public.jw_os_save_entries(
  p_token text,
  p_client_id uuid,
  p_entries jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = 'public', 'extensions'
as $$
declare
  v_ctx record;
  v_cl public.jw_clients;
  v_item jsonb;
  v_date date;
  v_ent text;
  v_alm text;
  v_sai text;
  v_desc text;
  v_mins integer;
  v_saved_count integer := 0;
begin
  select * into v_ctx from public._jw_os_check_access(p_token, p_client_id);
  select * into v_cl from public.jw_clients where id = v_ctx.target_client_id;

  if p_entries is null or jsonb_typeof(p_entries) <> 'array' or jsonb_array_length(p_entries) = 0 then
    raise exception 'Informe ao menos um apontamento para salvar.';
  end if;

  for v_item in select * from jsonb_array_elements(p_entries) loop
    v_date := (v_item->>'entry_date')::date;
    v_ent := trim(coalesce(v_item->>'hora_entrada', '08:00'));
    v_alm := trim(coalesce(nullif(v_item->>'hora_almoco', ''), '01:00'));
    v_sai := trim(coalesce(v_item->>'hora_saida', '17:00'));
    v_desc := trim(coalesce(v_item->>'descricao', ''));
    v_mins := public._jw_hhmm_to_minutes(v_sai) - public._jw_hhmm_to_minutes(v_ent) - public._jw_hhmm_to_minutes(v_alm);

    if v_mins <= 0 then
      raise exception 'Horários inválidos em %: a saída deve ser maior que entrada + almoço.', to_char(v_date, 'DD/MM/YYYY');
    end if;
    if v_desc = '' then
      raise exception 'Informe a descrição da atividade para o dia %.', to_char(v_date, 'DD/MM/YYYY');
    end if;

    insert into public.jw_os_entries (
      client_id, account_id, entry_date, hora_entrada, hora_almoco, hora_saida,
      minutos_trabalhados, descricao, author_name, updated_at
    ) values (
      v_ctx.target_client_id, v_ctx.acc_id, v_date, v_ent, v_alm, v_sai,
      v_mins, v_desc, v_ctx.acc_name, now()
    )
    on conflict (client_id, entry_date) do update set
      account_id = excluded.account_id,
      hora_entrada = excluded.hora_entrada,
      hora_almoco = excluded.hora_almoco,
      hora_saida = excluded.hora_saida,
      minutos_trabalhados = excluded.minutos_trabalhados,
      descricao = excluded.descricao,
      author_name = excluded.author_name,
      updated_at = now();

    v_saved_count := v_saved_count + 1;
  end loop;

  insert into public.jw_logs (
    event_type, category, client_id, client_name,
    actor_id, actor_username, actor_name, actor_role,
    item_key, item_label, completed, details
  ) values (
    'os_entry_saved', 'os', v_ctx.target_client_id, coalesce(v_cl.company_name, ''),
    v_ctx.acc_id, v_ctx.acc_username, v_ctx.acc_name, v_ctx.acc_role,
    'os_entries', format('Apontamento O.S. (%s dia(s))', v_saved_count), true,
    jsonb_build_object('saved_count', v_saved_count, 'profile', v_ctx.acc_profile)
  );

  return jsonb_build_object('ok', true, 'saved_count', v_saved_count);
end;
$$;

-- 6. RPC: excluir apontamento de um dia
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
begin
  select * into v_ctx from public._jw_os_check_access(p_token, p_client_id);

  delete from public.jw_os_entries
   where client_id = v_ctx.target_client_id
     and entry_date = p_entry_date;

  return jsonb_build_object('ok', true);
end;
$$;

-- 7. RPC: listar histórico de O.S. geradas
create or replace function public.jw_os_list_docs(
  p_token text,
  p_client_id uuid default null
)
returns jsonb
language plpgsql
security definer
set search_path = 'public', 'extensions'
as $$
declare
  v_ctx record;
  v_res jsonb;
begin
  select * into v_ctx from public._jw_os_check_access(p_token, p_client_id);

  select coalesce(jsonb_agg(row_to_json(t)::jsonb order by t.created_at desc), '[]'::jsonb)
    into v_res
    from (
      select
        d.id, d.client_id, d.os_number, d.periodo_tipo, d.periodo_inicio, d.periodo_fim,
        d.periodo_label, d.total_dias, d.total_minutos, d.aprovador_nome, d.aprovador_funcao,
        d.assinatura_tipo, d.data_geracao, d.generated_by_name, d.header_snapshot,
        d.entries_snapshot, d.created_at
      from public.jw_os_docs d
      where d.client_id = v_ctx.target_client_id
    ) t;

  return v_res;
end;
$$;

-- 8. RPC: salvar snapshot de O.S. gerada no histórico
create or replace function public.jw_os_save_doc(
  p_token text,
  p_client_id uuid,
  p_periodo_tipo text,
  p_periodo_inicio date,
  p_periodo_fim date,
  p_periodo_label text,
  p_aprovador_nome text,
  p_aprovador_funcao text default '',
  p_header_snapshot jsonb default '{}'::jsonb,
  p_entries_snapshot jsonb default '[]'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = 'public', 'extensions'
as $$
declare
  v_ctx record;
  v_cl public.jw_clients;
  v_seq integer;
  v_os_num text;
  v_total_dias integer := 0;
  v_total_mins integer := 0;
  v_doc public.jw_os_docs;
begin
  select * into v_ctx from public._jw_os_check_access(p_token, p_client_id);
  select * into v_cl from public.jw_clients where id = v_ctx.target_client_id;

  if p_periodo_tipo not in ('mensal', 'semanal', 'diario', 'intervalo') then
    raise exception 'Período inválido. Escolha mensal, semanal, diário ou intervalo.';
  end if;
  if trim(coalesce(p_aprovador_nome, '')) = '' then
    raise exception 'Informe o nome da pessoa que vai aprovar a O.S.';
  end if;

  if p_entries_snapshot is not null and jsonb_typeof(p_entries_snapshot) = 'array' then
    v_total_dias := jsonb_array_length(p_entries_snapshot);
    select coalesce(sum(coalesce((elem->>'minutos_trabalhados')::integer, 0)), 0)
      into v_total_mins
      from jsonb_array_elements(p_entries_snapshot) elem;
  end if;

  select count(*) + 1 into v_seq
    from public.jw_os_docs
   where extract(year from created_at) = extract(year from now());

  v_os_num := format('OS-%s-%s', to_char(now(), 'YYYY'), lpad(v_seq::text, 4, '0'));

  insert into public.jw_os_docs (
    client_id, generated_by_id, generated_by_name, os_number,
    periodo_tipo, periodo_inicio, periodo_fim, periodo_label,
    total_dias, total_minutos, aprovador_nome, aprovador_funcao,
    assinatura_tipo, data_geracao, header_snapshot, entries_snapshot
  ) values (
    v_ctx.target_client_id, v_ctx.acc_id, v_ctx.acc_name, v_os_num,
    p_periodo_tipo, p_periodo_inicio, p_periodo_fim, trim(coalesce(p_periodo_label, '')),
    v_total_dias, v_total_mins, trim(p_aprovador_nome), trim(coalesce(p_aprovador_funcao, '')),
    'Eletronica', current_date, coalesce(p_header_snapshot, '{}'::jsonb), coalesce(p_entries_snapshot, '[]'::jsonb)
  )
  returning * into v_doc;

  insert into public.jw_logs (
    event_type, category, client_id, client_name,
    actor_id, actor_username, actor_name, actor_role,
    item_key, item_label, completed, details
  ) values (
    'os_generated', 'os', v_ctx.target_client_id, coalesce(v_cl.company_name, ''),
    v_ctx.acc_id, v_ctx.acc_username, v_ctx.acc_name, v_ctx.acc_role,
    v_doc.os_number, format('O.S. %s (%s)', v_doc.os_number, v_doc.periodo_label), true,
    jsonb_build_object(
      'periodo_tipo', v_doc.periodo_tipo,
      'total_dias', v_doc.total_dias,
      'total_minutos', v_doc.total_minutos,
      'aprovador', v_doc.aprovador_nome
    )
  );

  return row_to_json(v_doc)::jsonb;
end;
$$;

-- 9. RPC: excluir O.S. do histórico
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
  v_ctx record;
begin
  select * into v_doc from public.jw_os_docs where id = p_doc_id;
  if not found then
    raise exception 'Ordem de Serviço não encontrada.';
  end if;

  select * into v_ctx from public._jw_os_check_access(p_token, v_doc.client_id);

  delete from public.jw_os_docs where id = p_doc_id;
  return jsonb_build_object('ok', true);
end;
$$;

-- Permissões de execução (controle real feito por _jw_os_check_access)
grant execute on function public.jw_os_get_client_data(text, uuid) to anon, authenticated, service_role;
grant execute on function public.jw_os_list_entries(text, uuid, date, date) to anon, authenticated, service_role;
grant execute on function public.jw_os_save_entries(text, uuid, jsonb) to anon, authenticated, service_role;
grant execute on function public.jw_os_delete_entry(text, uuid, date) to anon, authenticated, service_role;
grant execute on function public.jw_os_list_docs(text, uuid) to anon, authenticated, service_role;
grant execute on function public.jw_os_save_doc(text, uuid, text, date, date, text, text, text, jsonb, jsonb) to anon, authenticated, service_role;
grant execute on function public.jw_os_delete_doc(text, uuid) to anon, authenticated, service_role;
