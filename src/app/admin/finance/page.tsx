"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Banknote, Plus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_PRODUCTS, MOCK_LOANS } from "@/lib/store/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function FinancePage() {
  const [loans, setLoans] = useState(MOCK_LOANS);
  const updateStatus = (id: string, status: string) => { setLoans(prev => prev.map(l => l.id === id ? { ...l, status: status as any, approvedAt: status === "approved" ? new Date() : l.approvedAt, disbursedAt: status === "disbursed" ? new Date() : l.disbursedAt } : l)); toast.success(`Loan ${status}`); };

  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Finance Management</h1><p className="text-foreground/50 mt-1">Manage loan products and applications</p></div>
      <h3 className="font-semibold mb-4">Loan Products</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {MOCK_PRODUCTS.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card glass><div className="p-5"><h4 className="font-semibold">{p.name}</h4><p className="text-xs text-foreground/50 mt-1">{p.description}</p><div className="grid grid-cols-2 gap-3 mt-4 text-sm"><div><span className="text-foreground/50">Rate</span><p className="font-bold text-emerald-400">{p.interestRate}%</p></div><div><span className="text-foreground/50">Max</span><p className="font-bold">{formatCurrency(p.maxAmount)}</p></div><div><span className="text-foreground/50">Tenure</span><p className="font-bold">{p.maxTenure} mo</p></div><div><span className="text-foreground/50">Fee</span><p className="font-bold">{p.processingFee}%</p></div></div></div></Card>
          </motion.div>
        ))}
      </div>
      <h3 className="font-semibold mb-4">Loan Applications</h3>
      <Card glass><div className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm"><thead><tr className="border-b border-white/10 text-foreground/50 text-left"><th className="pb-3 font-medium">User</th><th className="pb-3 font-medium">Product</th><th className="pb-3 font-medium">Amount</th><th className="pb-3 font-medium">Tenure</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Date</th><th className="pb-3 font-medium">Actions</th></tr></thead><tbody>
            {loans.map((l, i) => (
              <motion.tr key={l.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-3">{l.userName}</td><td className="py-3 text-foreground/50">{l.productName}</td>
                <td className="py-3">{formatCurrency(l.amount)}</td><td className="py-3">{l.tenure}mo</td>
                <td className="py-3"><Badge variant={l.status === "approved" ? "success" : l.status === "rejected" ? "danger" : l.status === "disbursed" ? "info" : "warning"}>{l.status}</Badge></td>
                <td className="py-3 text-xs text-foreground/50">{formatDate(l.createdAt)}</td>
                <td className="py-3"><div className="flex gap-1">
                  {(l.status === "submitted" || l.status === "under_review") && <Button size="sm" variant="ghost" className="text-emerald-400" onClick={() => updateStatus(l.id, "approved")}><CheckCircle className="w-3 h-3" /></Button>}
                  {l.status === "approved" && <Button size="sm" variant="ghost" className="text-blue-400" onClick={() => updateStatus(l.id, "disbursed")}><Banknote className="w-3 h-3" /></Button>}
                  {(l.status === "submitted" || l.status === "under_review") && <Button size="sm" variant="ghost" className="text-red-400" onClick={() => updateStatus(l.id, "rejected")}><XCircle className="w-3 h-3" /></Button>}
                </div></td>
              </motion.tr>
            ))}
          </tbody></table>
        </div>
      </div></Card>
    </div>
  );
}
