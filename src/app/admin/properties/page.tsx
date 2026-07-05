"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Home } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_PROPERTIES } from "@/lib/store/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function PropertiesPage() {
  const [properties, setProperties] = useState(MOCK_PROPERTIES);
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? properties : properties.filter(p => p.status === filter);
  const updateStatus = (id: string, status: string) => { setProperties(prev => prev.map(p => p.id === id ? { ...p, status: status as any } : p)); toast.success(`Property ${status}`); };

  return (
    <div>
      <div className="flex items-center justify-between mb-8"><div><h1 className="text-3xl font-bold">Property Management</h1><p className="text-foreground/50 mt-1">Manage property listings</p></div></div>
      <div className="flex gap-2 mb-6">
        {["all", "active", "sold", "inactive"].map(s => <Button key={s} size="sm" variant={filter === s ? "primary" : "ghost"} onClick={() => setFilter(s)} className="capitalize">{s}</Button>)}
      </div>
      <Card glass><div className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm"><thead><tr className="border-b border-white/10 text-foreground/50 text-left"><th className="pb-3 font-medium">Title</th><th className="pb-3 font-medium">Type</th><th className="pb-3 font-medium">City</th><th className="pb-3 font-medium">Price</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Actions</th></tr></thead><tbody>
            {filtered.map((p, i) => (
              <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-3"><div className="flex items-center gap-2"><Home className="w-4 h-4 text-foreground/50" />{p.title.slice(0, 30)}...</div></td>
                <td className="py-3"><Badge>{p.type}</Badge></td><td className="py-3">{p.city}</td>
                <td className="py-3">{formatCurrency(p.price)}</td>
                <td className="py-3"><Badge variant={p.status === "active" ? "success" : p.status === "sold" ? "info" : "default"}>{p.status}</Badge></td>
                <td className="py-3"><div className="flex gap-1">
                  {p.status === "active" && <Button size="sm" variant="ghost" className="text-blue-400" onClick={() => updateStatus(p.id, "sold")}><CheckCircle className="w-3 h-3" /></Button>}
                  {p.status === "active" && <Button size="sm" variant="ghost" className="text-red-400" onClick={() => updateStatus(p.id, "inactive")}><XCircle className="w-3 h-3" /></Button>}
                  {(p.status === "inactive" || p.status === "draft") && <Button size="sm" variant="ghost" className="text-emerald-400" onClick={() => updateStatus(p.id, "active")}><CheckCircle className="w-3 h-3" /></Button>}
                </div></td>
              </motion.tr>
            ))}
          </tbody></table>
        </div>
      </div></Card>
    </div>
  );
}
