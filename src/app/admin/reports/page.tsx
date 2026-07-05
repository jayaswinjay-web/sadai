"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Calendar, Filter } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";

const reportTypes = [
  { id: "daily", label: "Daily Report", icon: Calendar, color: "from-blue-500 to-indigo-600" },
  { id: "weekly", label: "Weekly Report", icon: FileText, color: "from-emerald-500 to-teal-600" },
  { id: "monthly", label: "Monthly Report", icon: FileText, color: "from-violet-500 to-purple-600" },
  { id: "yearly", label: "Yearly Report", icon: FileText, color: "from-rose-500 to-pink-600" },
];

const categories = ["Referral", "Reward", "Finance", "Insurance", "Property", "Revenue", "Commission"];

export default function ReportsPage() {
  const [category, setCategory] = useState("Referral");
  const [history] = useState<{ id: string; name: string; type: string; category: string; format: string; date: Date }[]>([]);

  const generate = (type: string) => {
    toast.success(`${type} report generated for ${category}`);
  };

  return (
    <div>
      <div className="mb-8"><h1 className="text-3xl font-bold">Reports</h1><p className="text-foreground/50 mt-1">Generate and download reports</p></div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {categories.map(c => <Button key={c} size="sm" variant={category === c ? "primary" : "ghost"} onClick={() => setCategory(c)}>{c}</Button>)}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {reportTypes.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card glass><div className="p-5 text-center">
              <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${r.color} flex items-center justify-center mb-3`}><r.icon className="w-7 h-7 text-white" /></div>
              <h4 className="font-semibold">{r.label}</h4>
              <p className="text-xs text-foreground/50 mt-1">{category}</p>
              <div className="flex gap-2 mt-4">
                <Button size="sm" className="flex-1" onClick={() => generate(r.label)}><Download className="w-3 h-3" /> PDF</Button>
                <Button size="sm" variant="outline" className="flex-1" onClick={() => { toast.success("Excel exported"); }}><Download className="w-3 h-3" /> Excel</Button>
              </div>
            </div></Card>
          </motion.div>
        ))}
      </div>

      <Card glass><div className="p-5">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><FileText className="w-4 h-4" /> Report History</h3>
        {history.length === 0 ? <p className="text-foreground/50 text-sm">No reports generated yet</p> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm"><thead><tr className="border-b border-white/10 text-foreground/50"><th className="pb-3 text-left">Name</th><th className="pb-3 text-left">Type</th><th className="pb-3 text-left">Category</th><th className="pb-3 text-left">Format</th><th className="pb-3 text-left">Date</th><th className="pb-3 text-left">Actions</th></tr></thead><tbody>
              {history.map(h => (
                <tr key={h.id} className="border-b border-white/5"><td>{h.name}</td><td><Badge>{h.type}</Badge></td><td>{h.category}</td><td>{h.format}</td><td>{formatDate(h.date)}</td><td><Button size="sm" variant="ghost"><Download className="w-3 h-3" /></Button></td></tr>
              ))}
            </tbody></table>
          </div>
        )}
      </div></Card>
    </div>
  );
}
