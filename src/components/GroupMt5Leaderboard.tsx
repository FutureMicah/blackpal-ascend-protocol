import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, Trophy, Info, AlertTriangle, Activity, Crown } from "lucide-react";
import { formatDistanceToNowStrict } from "date-fns";

/**
 * Live group leaderboard for the Community page.
 *
 * Data source: public.group_mt5_leaderboard(...) which only reads what BlackPAL
 * already stored from the MT5 sync (user_prop_accounts snapshot). Nothing here
 * talks to the broker.
 *
 * Refresh model is deliberately split in two so the numbers are never faked:
 *   - the table re-reads the stored snapshot every 5s (cheap Postgres read)
 *   - MT5 itself is synced by the background job, so each row carries its own
 *     mt5_last_sync_at and the header shows the freshest one ("synced 40s ago")
 * A 5s table refresh never means the broker data is 5s old.
 */

const REFRESH_MS = 5000;

export interface LeaderboardRow {
  group_id: string;
  user_id: string;
  display_name: string;
  avatar_url: string | null;
  mt5_login: string | null;
  mt5_server: string | null;
  mt5_sync_status: string;
  mt5_last_sync_at: string;
  starting_balance: number | null;
  account_balance: number | null;
  current_equity: number | null;
  total_pnl: number | null;
  total_trades: number | null;
  trading_days: number | null;
  return_pct: number | null;
  is_stale: boolean | null;
}

interface GroupMt5LeaderboardProps {
  groupIds: string[];
  groupNameById?: Record<string, string>;
  currentUserId?: string | null;
  className?: string;
}

const fmtMoney = (v: number | null | undefined) =>
  v === null || v === undefined
    ? "-"
    : `$${Number(v).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

const fmtPct = (v: number | null | undefined) =>
  v === null || v === undefined ? "-" : `${v > 0 ? "+" : ""}${Number(v).toFixed(2)}%`;

const fmtAgo = (iso: string | null | undefined) => {
  if (!iso) return "never";
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return "never";
  return `${formatDistanceToNowStrict(new Date(t))} ago`;
};

export function GroupMt5Leaderboard({
  groupIds,
  groupNameById,
  currentUserId,
  className = "",
}: GroupMt5LeaderboardProps) {
  const [rows, setRows] = useState<LeaderboardRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastReadAt, setLastReadAt] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);
  const [, setClock] = useState(0);
  const inFlight = useRef(false);

  const idsKey = useMemo(() => [...groupIds].sort().join(","), [groupIds]);

  const load = useCallback(
    async (manual = false) => {
      if (!idsKey) {
        setRows([]);
        setLoading(false);
        return;
      }
      if (inFlight.current) return;
      inFlight.current = true;
      if (manual) setRefreshing(true);
      try {
        // the generated Database types do not include this function until the
        // migration is applied and types are regenerated, so call it untyped
        const { data, error: rpcError } = await (supabase as any).rpc("group_mt5_leaderboard", {
          p_group_ids: idsKey.split(","),
        });

        if (rpcError) {
          const code = (rpcError as any).code;
          const notDeployed =
            code === "PGRST202" ||
            code === "404" ||
            /could not find the function|does not exist|no such function/i.test(
              rpcError.message || "",
            );
          if (notDeployed) {
            setMissing(true);
            setError(null);
            setRows([]);
          } else {
            setMissing(false);
            setError(rpcError.message || "Could not load the leaderboard");
          }
          setLastReadAt(new Date());
          return;
        }

        setMissing(false);
        setError(null);
        setRows(((data as LeaderboardRow[]) || []).filter(Boolean));
        setLastReadAt(new Date());
      } catch (e: any) {
        setError(e?.message || "Could not load the leaderboard");
      } finally {
        inFlight.current = false;
        setLoading(false);
        setRefreshing(false);
      }
    },
    [idsKey],
  );

  // initial load + every 5s, paused while the tab is hidden
  useEffect(() => {
    setLoading(true);
    load();
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      load();
    }, REFRESH_MS);
    const onVisible = () => {
      if (!document.hidden) load();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [load]);

  // keeps the "x ago" labels honest without re-reading the db
  useEffect(() => {
    const t = setInterval(() => setClock((c) => c + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const ranked = useMemo(
    () =>
      [...rows].sort((a, b) => {
        const ra = a.return_pct ?? -Infinity;
        const rb = b.return_pct ?? -Infinity;
        if (rb !== ra) return rb - ra;
        return (b.current_equity ?? 0) - (a.current_equity ?? 0);
      }),
    [rows],
  );

  const freshestSync = useMemo(() => {
    const times = rows
      .map((r) => (r.mt5_last_sync_at ? new Date(r.mt5_last_sync_at).getTime() : 0))
      .filter((t) => t > 0);
    if (!times.length) return null;
    return new Date(Math.max(...times));
  }, [rows]);

  const anyStale = rows.some((r) => r.is_stale);
  const myIndex = currentUserId ? ranked.findIndex((r) => r.user_id === currentUserId) : -1;
  const multiGroup = new Set(rows.map((r) => r.group_id)).size > 1;

  return (
    <div className={`rounded-2xl border border-border bg-card/50 overflow-hidden ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Live leaderboard</h3>
          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            auto-refresh 5s
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-muted-foreground">
            {lastReadAt ? `table read ${fmtAgo(lastReadAt.toISOString())}` : "not read yet"}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2"
            onClick={() => load(true)}
            disabled={refreshing}
            aria-label="Refresh leaderboard now"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      <div className="px-4 py-2 border-b border-border/60 space-y-1">
        <p className="flex items-start gap-1.5 text-[11px] text-muted-foreground">
          <Info className="h-3 w-3 mt-0.5 shrink-0" />
          Ranked by return % vs starting balance, taken from each member's best connected MT5
          account. The table re-reads BlackPAL's stored snapshot every 5s; MT5 itself is synced by
          the background job, so freshness is the sync time shown here, not 5s.
        </p>
        <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Activity className="h-3 w-3 shrink-0" />
          {freshestSync
            ? `mt5 sync: freshest account synced ${fmtAgo(freshestSync.toISOString())}`
            : "mt5 sync: no synced account in these groups yet"}
          {anyStale && <span className="text-amber-500">· some accounts are stale</span>}
        </p>
      </div>

      {missing && (
        <div className="px-4 py-6 text-center space-y-2">
          <AlertTriangle className="h-5 w-5 text-amber-500 mx-auto" />
          <p className="text-sm text-foreground">Leaderboard query is not deployed yet</p>
          <p className="text-xs text-muted-foreground">
            the community leaderboard migration has not been applied to this database, so there is
            no verified MT5 data to rank. nothing is shown rather than placeholder numbers.
          </p>
        </div>
      )}

      {!missing && error && (
        <div className="px-4 py-6 text-center space-y-2">
          <AlertTriangle className="h-5 w-5 text-destructive mx-auto" />
          <p className="text-sm text-foreground">Could not read leaderboard data</p>
          <p className="text-xs text-muted-foreground break-words">{error}</p>
        </div>
      )}

      {!missing && !error && loading && (
        <div className="px-4 py-8 text-center text-sm text-muted-foreground">Loading rankings…</div>
      )}

      {!missing && !error && !loading && ranked.length === 0 && (
        <div className="px-4 py-8 text-center space-y-1">
          <p className="text-sm text-foreground">No eligible traders yet</p>
          <p className="text-xs text-muted-foreground">
            a member only appears once their MT5 account is connected and has synced at least once.
          </p>
        </div>
      )}

      {!missing && !error && ranked.length > 0 && (
        <ul className="divide-y divide-border/60">
          {ranked.map((row, i) => {
            const isMe = !!currentUserId && row.user_id === currentUserId;
            const up = (row.return_pct ?? 0) >= 0;
            return (
              <motion.li
                key={`${row.group_id}:${row.user_id}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15, delay: Math.min(i * 0.02, 0.2) }}
                className={`flex items-center gap-3 px-4 py-2.5 ${isMe ? "bg-primary/5" : ""}`}
              >
                <div className="w-6 shrink-0 text-center">
                  {i === 0 ? (
                    <Crown className="h-4 w-4 text-amber-500 mx-auto" />
                  ) : (
                    <span className="text-[11px] font-bold text-muted-foreground">#{i + 1}</span>
                  )}
                </div>
                <Avatar className="h-7 w-7 shrink-0">
                  <AvatarImage src={row.avatar_url || undefined} />
                  <AvatarFallback className="text-[10px]">
                    {(row.display_name || "T").slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm text-foreground">{row.display_name}</p>
                    {isMe && (
                      <Badge variant="secondary" className="h-4 px-1 text-[9px]">
                        you
                      </Badge>
                    )}
                    {row.is_stale && (
                      <Badge
                        variant="outline"
                        className="h-4 border-amber-500/50 px-1 text-[9px] text-amber-500"
                      >
                        stale
                      </Badge>
                    )}
                  </div>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {multiGroup && groupNameById?.[row.group_id]
                      ? `${groupNameById[row.group_id]} · `
                      : ""}
                    {row.mt5_login ? `mt5 ${row.mt5_login}` : "mt5"}
                    {row.mt5_server ? ` · ${row.mt5_server}` : ""} · synced{" "}
                    {fmtAgo(row.mt5_last_sync_at)}
                  </p>
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-[11px] text-muted-foreground">equity</p>
                  <p className="text-xs text-foreground">
                    {fmtMoney(row.current_equity ?? row.account_balance)}
                  </p>
                </div>
                <div className="hidden md:block text-right">
                  <p className="text-[11px] text-muted-foreground">trades</p>
                  <p className="text-xs text-foreground">{row.total_trades ?? 0}</p>
                </div>
                <div className="w-16 shrink-0 text-right">
                  <p className={`text-sm font-semibold ${up ? "text-emerald-500" : "text-red-500"}`}>
                    {fmtPct(row.return_pct)}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{fmtMoney(row.starting_balance)}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      )}

      {!missing && !error && myIndex >= 0 && (
        <div className="border-t border-border px-4 py-2 text-[11px] text-muted-foreground">
          your position: #{myIndex + 1} of {ranked.length} eligible traders in this leaderboard
        </div>
      )}
    </div>
  );
}

export default GroupMt5Leaderboard;
