"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Wallet, IndianRupee, Trophy, Gift, TrendingUp, TrendingDown, Clock, CalendarDays, Sparkles, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import ScratchCard from "@/components/premium/ScratchCard";
import { MOCK_USER, MOCK_TRANSACTIONS, MOCK_DAILY_REWARDS } from "@/lib/store/data";
import { formatCurrency, formatDateTime, timeAgo, cn } from "@/lib/utils";
import { toast } from "sonner";

const CATEGORY_ICONS: Record<string, string> = {
  referral_reward: "👥", signup_bonus: "🎉", daily_reward: "📅", reward_redemption: "🎁", withdrawal: "🏦", deposit: "💰", commission: "📊", bonus: "⭐", refund: "↩️",
};

type FilterType = "all" | "credit" | "debit";

export default function WalletPage() {
  const [claiming, setClaiming] = useState(false);
  const [dailyRewards, setDailyRewards] = useState(MOCK_DAILY_REWARDS);
  const [txFilter, setTxFilter] = useState<FilterType>("all");
  const [countdown, setCountdown] = useState("");

  const claimedCount = dailyRewards.filter((d) => d.claimed).length;
  const nextUnclaimed = dailyRewards.find((d) => !d.claimed);

  const claimDaily = () => {
    if (!nextUnclaimed) { toast.info("All rewards claimed for this cycle!"); return; }
    setClaiming(true);
    setTimeout(() => {
      setDailyRewards((prev) => prev.map((d) => d.day === nextUnclaimed.day ? { ...d, claimed: true } : d));
      toast.success(`Day ${nextUnclaimed.day} reward: ${nextUnclaimed.points} points claimed!`);
      setClaiming(false);
    }, 1000);
  };

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const nextMidnight = new Date(now);
      nextMidnight.setDate(nextMidnight.getDate() + 1);
      nextMidnight.setHours(0, 0, 0, 0);
      const diff = nextMidnight.getTime() - now.getTime();
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setCountdown(`${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`);
    };
    updateCountdown();
    const int = setInterval(updateCountdown, 1000);
    return () => clearInterval(int);
  }, []);

  const filtered = txFilter === "all" ? MOCK_TRANSACTIONS : MOCK_TRANSACTIONS.filter((t) => t.type === txFilter);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Wallet</h1>
        <p className="text-sm text-zinc-500">Manage your earnings and rewards</p>
      </div>

      {/* Balance Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-indigo-200">Wallet Balance</p>
              <Wallet className="h-5 w-5 text-indigo-300" />
            </div>
            <p className="mt-2 text-3xl font-bold">{formatCurrency(MOCK_USER.walletBalance)}</p>
          </CardContent>
          <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-white/5" />
        </Card>

        <Card className="relative overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700 text-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-emerald-200">Reward Points</p>
              <Trophy className="h-5 w-5 text-emerald-300" />
            </div>
            <p className="mt-2 text-3xl font-bold">{MOCK_USER.rewardPoints.toLocaleString()}</p>
          </CardContent>
          <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-white/5" />
        </Card>

        <Card className="relative overflow-hidden bg-gradient-to-br from-amber-600 to-orange-700 text-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-amber-200">Lifetime Earnings</p>
              <IndianRupee className="h-5 w-5 text-amber-300" />
            </div>
            <p className="mt-2 text-3xl font-bold">{formatCurrency(MOCK_USER.totalEarnings)}</p>
          </CardContent>
          <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-white/5" />
        </Card>
      </div>

      {/* Daily Rewards + Scratch Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Daily Rewards</h2>
                <p className="text-sm text-zinc-500">Claim your daily bonus</p>
              </div>
              <Badge variant="info">{claimedCount}/7 claimed</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-7 gap-1.5">
              {dailyRewards.map((d) => (
                <div key={d.day} className={cn(
                  "flex flex-col items-center gap-1 rounded-lg border p-2 text-center transition-all",
                  d.claimed
                    ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30"
                    : d.day === (nextUnclaimed?.day || 0)
                      ? "border-indigo-300 bg-indigo-50 dark:border-indigo-700 dark:bg-indigo-950/30"
                      : "border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900",
                )}>
                  <span className="text-[10px] font-medium text-zinc-500">D{d.day}</span>
                  <span className={cn(
                    "text-sm font-bold",
                    d.claimed ? "text-emerald-600 dark:text-emerald-400" : d.bonus ? "text-amber-600 dark:text-amber-400" : "text-zinc-600 dark:text-zinc-400",
                  )}>{d.points}</span>
                  {d.bonus && <Sparkles className="h-3 w-3 text-amber-500" />}
                  {d.claimed && <span className="text-[10px] text-emerald-600 dark:text-emerald-400">✓</span>}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-zinc-400" />
                <div>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Next reward in</p>
                  <p className="text-lg font-bold tabular-nums text-indigo-600 dark:text-indigo-400">{countdown}</p>
                </div>
              </div>
              <Button onClick={claimDaily} loading={claiming} disabled={!nextUnclaimed} icon={<Gift className="h-4 w-4" />}>
                {nextUnclaimed ? `Claim Day ${nextUnclaimed.day}` : "All Claimed"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Scratch Cards</h2>
            <p className="text-sm text-zinc-500">3 daily attempts to win points</p>
          </CardHeader>
          <CardContent>
            <ScratchCard onPrizeWon={(points) => toast.success(`Won ${points} points from scratch card!`)} />
          </CardContent>
        </Card>
      </div>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Transaction History</h2>
              <p className="text-sm text-zinc-500">{filtered.length} transactions</p>
            </div>
            <div className="flex gap-1">
              {(["all", "credit", "debit"] as FilterType[]).map((f) => (
                <button key={f} onClick={() => setTxFilter(f)} className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors",
                  txFilter === f ? "bg-indigo-600 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700",
                )}>{f}</button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {filtered.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg text-lg ${tx.type === "credit" ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-red-100 dark:bg-red-900/30"}`}>
                    {CATEGORY_ICONS[tx.category] || "💳"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{tx.description}</p>
                    <p className="text-xs text-zinc-500">{formatDateTime(tx.createdAt)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold tabular-nums ${tx.type === "credit" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                    {tx.type === "credit" ? "+" : "-"}{formatCurrency(tx.amount)}
                  </p>
                  <p className="text-xs text-zinc-400">{timeAgo(tx.createdAt)}</p>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="flex flex-col items-center gap-2 px-6 py-12 text-zinc-400">
                <Wallet className="h-10 w-10" />
                <p className="text-sm">No transactions found</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
