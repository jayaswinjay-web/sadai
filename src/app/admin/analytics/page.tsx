"use client";
import { motion } from "framer-motion";
import { TrendingUp, Users, Link, Gift, IndianRupee, Activity } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { MOCK_ADMIN_STATS } from "@/lib/store/data";
import { formatCurrency } from "@/lib/utils";

const metrics = [
  { icon: Users, label: "Total Users", value: MOCK_ADMIN_STATS.totalUsers, change: 12, color: "text-violet-400" },
  { icon: TrendingUp, label: "New Users (Month)", value: MOCK_ADMIN_STATS.newUsersThisMonth, change: 8, color: "text-emerald-400" },
  { icon: Link, label: "Total Referrals", value: MOCK_ADMIN_STATS.totalReferrals, change: 15, color: "text-blue-400" },
  { icon: Gift, label: "Redemptions", value: MOCK_ADMIN_STATS.totalRedemptions, change: -3, color: "text-rose-400" },
  { icon: IndianRupee, label: "Revenue", value: formatCurrency(MOCK_ADMIN_STATS.totalRevenue), change: 22, color: "text-amber-400" },
  { icon: Activity, label: "Monthly Revenue", value: formatCurrency(MOCK_ADMIN_STATS.monthlyRevenue), change: 18, color: "text-cyan-400" },
];

const monthlyData = [
  { month: "Jan", users: 850, referrals: 3200 }, { month: "Feb", users: 920, referrals: 3500 },
  { month: "Mar", users: 1050, referrals: 4100 }, { month: "Apr", users: 1150, referrals: 4800 },
  { month: "May", users: 1234, referrals: 5200 }, { month: "Jun", users: 1400, referrals: 5800 },
];

export default function AnalyticsPage() {
  const maxUsers = Math.max(...monthlyData.map(d => d.users));
  const maxRefs = Math.max(...monthlyData.map(d => d.referrals));

  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Analytics</h1><p className="text-foreground/50 mt-1">Platform growth and performance metrics</p></div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {metrics.map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card glass><div className="p-5">
              <div className="flex items-center justify-between mb-3"><m.icon className={`w-8 h-8 ${m.color}`} /><span className={`text-sm font-medium ${m.change >= 0 ? "text-emerald-400" : "text-red-400"}`}>{m.change >= 0 ? "+" : ""}{m.change}%</span></div>
              <p className="text-2xl font-bold">{typeof m.value === "number" ? m.value.toLocaleString() : m.value}</p><p className="text-xs text-foreground/50 mt-1">{m.label}</p>
            </div></Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card glass><div className="p-5">
          <h3 className="font-semibold mb-4">New Users (Last 6 Months)</h3>
          <div className="flex items-end gap-3 h-40">
            {monthlyData.map((d, i) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-foreground/50">{d.users}</span>
                <motion.div initial={{ height: 0 }} animate={{ height: `${(d.users / maxUsers) * 100}%` }} transition={{ delay: i * 0.05, duration: 0.5 }} className="w-full rounded-t-lg bg-gradient-to-t from-violet-600 to-purple-500" />
                <span className="text-xs text-foreground/50">{d.month}</span>
              </div>
            ))}
          </div>
        </div></Card>

        <Card glass><div className="p-5">
          <h3 className="font-semibold mb-4">Referrals (Last 6 Months)</h3>
          <div className="flex items-end gap-3 h-40">
            {monthlyData.map((d, i) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-foreground/50">{(d.referrals / 1000).toFixed(1)}K</span>
                <motion.div initial={{ height: 0 }} animate={{ height: `${(d.referrals / maxRefs) * 100}%` }} transition={{ delay: i * 0.05, duration: 0.5 }} className="w-full rounded-t-lg bg-gradient-to-t from-emerald-600 to-teal-500" />
                <span className="text-xs text-foreground/50">{d.month}</span>
              </div>
            ))}
          </div>
        </div></Card>
      </div>
    </div>
  );
}
