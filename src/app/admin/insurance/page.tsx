"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_INSURANCE_PRODUCTS, MOCK_INSURANCE } from "@/lib/store/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function InsurancePage() {
  const [applications, setApplications] = useState(MOCK_INSURANCE);
  const updateStatus = (id: string, status: string) => { setApplications(prev => prev.map(a => a.id === id ? { ...a, status: status as any, startDate: status === "active" ? new Date() : a.startDate } : a)); toast.success(`Insurance ${status}`); };

  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Insurance Management</h1><p className="text-foreground/50 mt-1">Manage insurance products and applications</p></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {MOCK_INSURANCE_PRODUCTS.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card glass><div className="p-5"><h4 className="font-semibold">{p.name}</h4><Badge>{p.category}</Badge><div className="grid grid-cols-2 gap-3 mt-4 text-sm"><div><span className="text-foreground/50">Premium</span><p className="font-bold">{formatCurrency(p.premium)}/yr</p></div><div><span className="text-foreground/50">Coverage</span><p className="font-bold">{formatCurrency(p.coverage)}</p></div></div></div></Card>
          </motion.div>
        ))}
      </div>
      <Card glass><div className="p-5">
        <h3 className="font-semibold mb-4">Applications</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm"><thead><tr className="border-b border-white/10 text-foreground/50 text-left"><th className="pb-3 font-medium">User</th><th className="pb-3 font-medium">Product</th><th className="pb-3 font-medium">Premium</th><th className="pb-3 font-medium">Coverage</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Date</th><th className="pb-3 font-medium">Actions</th></tr></thead><tbody>
            {applications.map((a, i) => (
              <motion.tr key={a.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-3">{a.userName}</td><td className="py-3 text-foreground/50">{a.productName}</td>
                <td className="py-3">{formatCurrency(a.premium)}</td><td className="py-3">{formatCurrency(a.coverage)}</td>
                <td className="py-3"><Badge variant={a.status === "active" ? "success" : a.status === "rejected" ? "danger" : "warning"}>{a.status}</Badge></td>
                <td className="py-3 text-xs text-foreground/50">{formatDate(a.createdAt)}</td>
                <td className="py-3"><div className="flex gap-1">
                  {(a.status === "submitted" || a.status === "under_review") && <Button size="sm" variant="ghost" className="text-emerald-400" onClick={() => updateStatus(a.id, "active")}><CheckCircle className="w-3 h-3" /></Button>}
                  {(a.status === "submitted" || a.status === "under_review") && <Button size="sm" variant="ghost" className="text-red-400" onClick={() => updateStatus(a.id, "rejected")}><XCircle className="w-3 h-3" /></Button>}
                </div></td>
              </motion.tr>
            ))}
          </tbody></table>
        </div>
      </div></Card>
    </div>
  );
}
