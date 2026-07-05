"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, UserCheck, PlayCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MOCK_LEGAL } from "@/lib/store/data";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function LegalPage() {
  const [requests, setRequests] = useState(MOCK_LEGAL);
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? requests : requests.filter(r => r.status === filter);
  const updateStatus = (id: string, status: string, assignedTo?: string) => { setRequests(prev => prev.map(r => r.id === id ? { ...r, status: status as any, assignedTo: assignedTo || r.assignedTo, resolvedAt: status === "resolved" ? new Date() : r.resolvedAt } : r)); toast.success(`Request ${status}`); };

  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Legal Management</h1><p className="text-foreground/50 mt-1">Manage legal service requests</p></div>
      <div className="flex gap-2 mb-6">{[["all","All"],["open","Open"],["in_progress","In Progress"],["resolved","Resolved"],["closed","Closed"]].map(([k,v]) => <Button key={k} size="sm" variant={filter === k ? "primary" : "ghost"} onClick={() => setFilter(k)}>{v}</Button>)}</div>
      <Card glass><div className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm"><thead><tr className="border-b border-white/10 text-foreground/50 text-left"><th className="pb-3 font-medium">Title</th><th className="pb-3 font-medium">User</th><th className="pb-3 font-medium">Service</th><th className="pb-3 font-medium">Priority</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Date</th><th className="pb-3 font-medium">Actions</th></tr></thead><tbody>
            {filtered.map((r, i) => (
              <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-3">{r.title}</td><td className="py-3">{r.userName}</td><td className="py-3 text-foreground/50">{r.serviceName || "-"}</td>
                <td className="py-3"><Badge variant={r.priority === "urgent" ? "danger" : r.priority === "high" ? "warning" : "info"}>{r.priority}</Badge></td>
                <td className="py-3"><Badge variant={r.status === "resolved" ? "success" : r.status === "in_progress" ? "info" : "default"}>{r.status.replace("_"," ")}</Badge></td>
                <td className="py-3 text-xs text-foreground/50">{formatDate(r.createdAt)}</td>
                <td className="py-3"><div className="flex gap-1">
                  {r.status === "open" && <Button size="sm" variant="ghost" className="text-blue-400" onClick={() => updateStatus(r.id, "assigned", "Adv. Kumar")}><UserCheck className="w-3 h-3" /></Button>}
                  {r.status === "assigned" && <Button size="sm" variant="ghost" className="text-amber-400" onClick={() => updateStatus(r.id, "in_progress")}><PlayCircle className="w-3 h-3" /></Button>}
                  {(r.status === "in_progress" || r.status === "assigned") && <Button size="sm" variant="ghost" className="text-emerald-400" onClick={() => updateStatus(r.id, "resolved")}><CheckCircle className="w-3 h-3" /></Button>}
                </div></td>
              </motion.tr>
            ))}
          </tbody></table>
        </div>
      </div></Card>
    </div>
  );
}
