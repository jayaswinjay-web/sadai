"use client";
import { motion } from "framer-motion";
import { Users, UserCheck, Link, Gift, Landmark, IndianRupee, TrendingUp, Building2, UserPlus, Activity } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MOCK_ADMIN_STATS, MOCK_ACTIVITIES } from "@/lib/store/data";
import { formatCurrency, timeAgo } from "@/lib/utils";

const statCards = [
  { icon: Users, label: "Total Users", value: MOCK_ADMIN_STATS.totalUsers, color: "from-violet-500 to-purple-600" },
  { icon: UserCheck, label: "Active Users", value: MOCK_ADMIN_STATS.activeUsers, color: "from-emerald-500 to-teal-600" },
  { icon: Link, label: "Total Referrals", value: MOCK_ADMIN_STATS.totalReferrals, color: "from-blue-500 to-indigo-600" },
  { icon: Gift, label: "Redemptions", value: MOCK_ADMIN_STATS.totalRedemptions, color: "from-rose-500 to-pink-600" },
  { icon: Landmark, label: "Loans", value: MOCK_ADMIN_STATS.totalLoans, color: "from-amber-500 to-orange-600" },
  { icon: IndianRupee, label: "Total Revenue", value: formatCurrency(MOCK_ADMIN_STATS.totalRevenue), color: "from-cyan-500 to-sky-600" },
];

const metricCards = [
  { icon: UserPlus, label: "New Users (Month)", value: MOCK_ADMIN_STATS.newUsersThisMonth, color: "text-emerald-400" },
  { icon: TrendingUp, label: "Monthly Revenue", value: formatCurrency(MOCK_ADMIN_STATS.monthlyRevenue), color: "text-blue-400" },
  { icon: Users, label: "Total Agents", value: MOCK_ADMIN_STATS.totalAgents, color: "text-violet-400" },
  { icon: Building2, label: "Properties", value: MOCK_ADMIN_STATS.totalProperties, color: "text-rose-400" },
];

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Admin Dashboard</h1><p className="text-foreground/50 mt-1">Welcome back, Super Admin</p></div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        {statCards.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card glass><div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center`}><s.icon className="w-6 h-6 text-white" /></div>
              <div><p className="text-sm text-foreground/50">{s.label}</p><p className="text-2xl font-bold">{typeof s.value === "number" ? s.value.toLocaleString() : s.value}</p></div>
            </div></Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metricCards.map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}>
            <Card glass><div className="flex items-center gap-3"><m.icon className={`w-8 h-8 ${m.color}`} /><div><p className="text-xs text-foreground/50">{m.label}</p><p className="text-lg font-bold">{typeof m.value === "number" ? m.value.toLocaleString() : m.value}</p></div></div></Card>
          </motion.div>
        ))}
      </div>

      <Card glass><CardContent><h3 className="font-semibold mb-4 flex items-center gap-2"><Activity className="w-4 h-4" /> Recent Activity</h3>
        <div className="space-y-3">
          {MOCK_ACTIVITIES.map((a) => (
            <div key={a.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">{a.userName[0]}</div><div><p className="text-sm">{a.userName} <span className="text-foreground/50">{a.action}</span></p></div></div>
              <span className="text-xs text-foreground/40">{timeAgo(a.createdAt)}</span>
            </div>
          ))}
        </div>
      </CardContent></Card>
    </div>
  );
}
function CardContent({ children }: { children: React.ReactNode }) { return <div className="p-5">{children}</div>; }
