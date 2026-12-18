-- Live MT5 leaderboard for the Community page (group-scoped).
--
-- Reads ONLY what BlackPAL has already stored from the MT5 sync job
-- (public.user_prop_accounts columns written by apply_mt5_snapshot).
-- This function never calls the MT5 / MetaApi provider: it is a plain read of
-- the last stored snapshot, and it returns mt5_last_sync_at so the UI can show
-- real data freshness instead of pretending the numbers are live from the broker.
--
-- Scope / privacy:
--   * caller only ever sees groups they are a member of (admins see all passed groups)
--   * no credentials are returned (mt5_investor_password / mt5_password are never selected)
--   * only members with a CONNECTED MT5 account are returned, i.e. the "eligible" set
--   * one row per (group, member): the member's best account by return % is used
--
-- Not applied automatically. Run this by hand when you are ready.

create or replace function public.group_mt5_leaderboard(p_group_ids uuid[])
returns table (
  group_id uuid,
  user_id uuid,
  display_name text,
  avatar_url text,
  mt5_login text,
  mt5_server text,
  mt5_sync_status text,
  mt5_last_sync_at timestamptz,
  starting_balance numeric,
  account_balance numeric,
  current_equity numeric,
  total_pnl numeric,
  total_trades integer,
  trading_days integer,
  return_pct numeric,
  is_stale boolean
)
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_is_admin boolean := false;
begin
  if v_uid is null then
    raise exception 'Not authenticated';
  end if;

  if p_group_ids is null or array_length(p_group_ids, 1) is null then
    return;
  end if;

  v_is_admin := public.has_role(v_uid, 'admin');

  return query
  with visible_groups as (
    select distinct gcm.group_id
    from public.group_chat_members gcm
    where gcm.group_id = any(p_group_ids)
      and (gcm.user_id = v_uid or v_is_admin)
  ),
  members as (
    select gcm.group_id, gcm.user_id
    from public.group_chat_members gcm
    join visible_groups v on v.group_id = gcm.group_id
  ),
  connected as (
    select
      a.user_id,
      a.mt5_login,
      a.mt5_server,
      a.mt5_sync_status,
      a.mt5_last_sync_at,
      a.starting_balance,
      a.account_balance,
      a.current_equity,
      a.total_pnl,
      a.total_trades,
      a.trading_days,
      case
        when coalesce(a.starting_balance, 0) > 0 then
          round(
            ((coalesce(a.current_equity, a.account_balance, 0) - a.starting_balance)
              / a.starting_balance) * 100,
            2
          )
        else null
      end as return_pct
    from public.user_prop_accounts a
    where a.mt5_sync_status = 'connected'
      and a.mt5_last_sync_at is not null
      and coalesce(a.starting_balance, 0) > 0
  ),
  best as (
    select distinct on (m.group_id, m.user_id)
      m.group_id,
      m.user_id,
      c.mt5_login,
      c.mt5_server,
      c.mt5_sync_status,
      c.mt5_last_sync_at,
      c.starting_balance,
      c.account_balance,
      c.current_equity,
      c.total_pnl,
      c.total_trades,
      c.trading_days,
      c.return_pct
    from members m
    join connected c on c.user_id = m.user_id
    order by m.group_id, m.user_id, c.return_pct desc nulls last, c.mt5_last_sync_at desc
  )
  select
    b.group_id,
    b.user_id,
    coalesce(p.display_name, 'Trader') as display_name,
    p.avatar_url,
    b.mt5_login,
    b.mt5_server,
    b.mt5_sync_status,
    b.mt5_last_sync_at,
    b.starting_balance,
    b.account_balance,
    b.current_equity,
    b.total_pnl,
    b.total_trades,
    b.trading_days,
    b.return_pct,
    (b.mt5_last_sync_at < now() - interval '15 minutes') as is_stale
  from best b
  left join public.profiles p on p.id = b.user_id
  order by b.return_pct desc nulls last, b.mt5_last_sync_at desc;
end;
$$;

revoke all on function public.group_mt5_leaderboard(uuid[]) from public;
revoke all on function public.group_mt5_leaderboard(uuid[]) from anon;
grant execute on function public.group_mt5_leaderboard(uuid[]) to authenticated;

comment on function public.group_mt5_leaderboard(uuid[]) is
  'Community group leaderboard built from stored MT5 sync snapshots. Read-only, member-scoped, no credentials.';
