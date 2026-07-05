"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Award, Search, Eye } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_REFERRALS } from "@/lib/store/data";
import { formatDate, formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const statusColors: Record<string, "success" | "warning" | "danger" | "info" | "default"> = { rewarded: "success", approved: "info", verified: "warning", registered: "default", pending: "default", rejected: "danger" };

export default function AdminReferralsPage() {
  const [referrals, setReferrals] = useState(MOCK_REFERRALS);
  const [search, setSearch] = useState("");
  const counts = { pending: referrals.filter(r => r.status === "pending").length, verified: referrals.filter(r => r.status === "verified").length, approved: referrals.filter(r => r.status === "approved").length, rewarded: referrals.filter(r => r.status === "rewarded").length, rejected: referrals.filter(r => r.status === "rejected").length };

  const updateStatus = (id: string, status: string) => {
    setReferrals(prev => prev.map(r => r.id === id ? { ...r, status: status as any, rewardAmount: status === "rewarded" ? 1000 : r.rewardAmount } : r));
    toast.success(`Referral ${status}`);
  };

  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Referral Management</h1><p className="text-foreground/50 mt-1">Track and manage all referrals</p></div>
      <div className="grid grid-cols-5 gap-3 mb-6">
        {Object.entries(counts).map(([k, v]) => (
          <Card key={k} glass><CardContent className="text-center"><p className="text-2xl font-bold gradient-text">{v}</p><p className="text-xs text-foreground/50 capitalize">{k}</p></CardContent></Card>
        ))}
      </div>
      <Card glass><CardContent>
        <Input placeholder="Search referrals..." iconLeft={<Search className="w-4 h-4" />} value={search} onChange={e => setSearch(e.target.value)} className="mb-4" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm"><thead><tr className="border-b border-white/10 text-foreground/50 text-left"><th className="pb-3 font-medium">Referrer</th><th className="pb-3 font-medium">Referee</th><th className="pb-3 font-medium">Code</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Reward</th><th className="pb-3 font-medium">Date</th><th className="pb-3 font-medium">Actions</th></tr></thead><tbody>
            {referrals.filter(r => !search || r.referrerName.toLowerCase().includes(search.toLowerCase()) || (r.refereeName?.toLowerCase() || "").includes(search.toLowerCase())).map((r, i) => (
              <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-3">{r.referrerName}</td>
                <td className="py-3 text-foreground/50">{r.refereeName || r.refereeEmail || "-"}</td>
                <td className="py-3 font-mono text-xs">{r.code}</td>
                <td className="py-3"><Badge variant={statusColors[r.status]}>{r.status}</Badge></td>
                <td className="py-3">{r.rewardAmount > 0 ? formatCurrency(r.rewardAmount) : "-"}</td>
                <td className="py-3 text-foreground/50 text-xs">{formatDate(r.createdAt)}</td>
                <td className="py-3"><div className="flex gap-1">
                  {r.status !== "rewarded" && r.status !== "rejected" && <Button size="sm" variant="ghost" className="text-emerald-400" onClick={() => updateStatus(r.id, "approved")}><CheckCircle className="w-3 h-3" /></Button>}
                  {r.status === "approved" && <Button size="sm" variant="ghost" className="text-amber-400" onClick={() => updateStatus(r.id, "rewarded")}><Award className="w-3 h-3" /></Button>}
                  {r.status !== "rewarded" && r.status !== "rejected" && <Button size="sm" variant="ghost" className="text-red-400" onClick={() => updateStatus(r.id, "rejected")}><XCircle className="w-3 h-3" /></Button>}
                </div></td>
              </motion.tr>
            ))}
          </tbody></table>
        </div>
      </CardContent></Card>
    </div>
  );
}
function CardContent({ children, className }: { children: React.ReactNode; className?: string }) { return <div className={"p-5" + (className ? " " + className : "")}>{children}</div>; }

