"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Truck, Search } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_REDEMPTIONS } from "@/lib/store/data";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function RedemptionsPage() {
  const [redemptions, setRedemptions] = useState(MOCK_REDEMPTIONS);
  const [search, setSearch] = useState("");

  const updateStatus = (id: string, status: string) => {
    setRedemptions(prev => prev.map(r => r.id === id ? { ...r, status: status as any, deliveredAt: status === "delivered" ? new Date() : r.deliveredAt } : r));
    toast.success(`Redemption ${status}`);
  };

  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Redemption Requests</h1><p className="text-foreground/50 mt-1">Approve and manage reward redemptions</p></div>
      <Card glass><CardContent>
        <Input placeholder="Search..." iconLeft={<Search className="w-4 h-4" />} value={search} onChange={e => setSearch(e.target.value)} className="mb-4" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm"><thead><tr className="border-b border-white/10 text-foreground/50 text-left"><th className="pb-3 font-medium">User</th><th className="pb-3 font-medium">Product</th><th className="pb-3 font-medium">Points</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Date</th><th className="pb-3 font-medium">Actions</th></tr></thead><tbody>
            {redemptions.map((r, i) => (
              <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-3">{r.userName}</td>
                <td className="py-3">{r.productName}</td>
                <td className="py-3">{r.points.toLocaleString()}</td>
                <td className="py-3"><Badge variant={r.status === "delivered" ? "success" : r.status === "approved" ? "info" : r.status === "rejected" ? "danger" : "warning"}>{r.status}</Badge></td>
                <td className="py-3 text-xs text-foreground/50">{formatDate(r.createdAt)}</td>
                <td className="py-3"><div className="flex gap-1">
                  {r.status === "pending" && <Button size="sm" variant="ghost" className="text-emerald-400" onClick={() => updateStatus(r.id, "approved")}><CheckCircle className="w-3 h-3" /></Button>}
                  {r.status === "approved" && <Button size="sm" variant="ghost" className="text-blue-400" onClick={() => updateStatus(r.id, "delivered")}><Truck className="w-3 h-3" /></Button>}
                  {(r.status === "pending" || r.status === "approved") && <Button size="sm" variant="ghost" className="text-red-400" onClick={() => updateStatus(r.id, "rejected")}><XCircle className="w-3 h-3" /></Button>}
                </div></td>
              </motion.tr>
            ))}
          </tbody></table>
        </div>
      </CardContent></Card>
    </div>
  );
}
function CardContent({ children }: { children: React.ReactNode }) { return <div className="p-5">{children}</div>; }

