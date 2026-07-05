"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Scale, FileText, AlertCircle, Clock, CheckCircle2, XCircle, X, ChevronRight, ArrowUp, Plus } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { MOCK_LEGAL, MOCK_LEGAL_SERVICES } from "@/lib/store/data";
import { formatDate, formatCurrency, cn } from "@/lib/utils";
import { toast } from "sonner";

const STATUS_VARIANTS: Record<string, "success" | "warning" | "info" | "danger" | "default"> = {
  resolved: "success", closed: "default", in_progress: "info", assigned: "warning", open: "warning",
};

const PRIORITY_VARIANTS: Record<string, "danger" | "warning" | "info" | "default"> = {
  urgent: "danger", high: "warning", medium: "info", low: "default",
};

const SERVICE_ICONS: Record<string, string> = {
  corporate: "🏢", property: "🏠", family: "👨‍👩‍👧‍👦", tax: "📊", criminal: "⚖️",
};

export default function LegalPage() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ serviceId: "", title: "", description: "", priority: "medium" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!form.serviceId || !form.title) { toast.error("Service and title are required"); return; }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Legal request submitted!");
      setShowForm(false);
      setForm({ serviceId: "", title: "", description: "", priority: "medium" });
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Legal Services</h1>
          <p className="text-sm text-zinc-500">Manage your legal requests</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} icon={showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}>
          {showForm ? "Cancel" : "New Request"}
        </Button>
      </div>

      {/* New Request Form */}
      {showForm && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">New Legal Request</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select label="Service" value={form.serviceId} onChange={(e) => setForm({ ...form, serviceId: e.target.value })} placeholder="Select service" options={MOCK_LEGAL_SERVICES.filter((s) => s.active).map((s) => ({ value: s.id, label: `${s.name} - ${s.fee ? formatCurrency(s.fee) : "Free"}` }))} />
              <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Brief title for your request" />
              <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe your legal issue in detail" />
              <Select label="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} options={[{ value: "low", label: "Low" }, { value: "medium", label: "Medium" }, { value: "high", label: "High" }, { value: "urgent", label: "Urgent" }]} />
              <Button onClick={handleSubmit} loading={submitting} className="w-full" icon={<Scale className="h-4 w-4" />}>Submit Request</Button>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* My Requests */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">My Requests</h2>
          <p className="text-sm text-zinc-500">{MOCK_LEGAL.length} request{MOCK_LEGAL.length !== 1 ? "s" : ""}</p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {MOCK_LEGAL.map((r) => (
              <div key={r.id} className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                    <FileText className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{r.title}</p>
                    <p className="text-xs text-zinc-500">{r.serviceName} · {formatDate(r.createdAt)}</p>
                    {r.assignedTo && <p className="text-xs text-zinc-400">Assigned to: {r.assignedTo}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={PRIORITY_VARIANTS[r.priority] || "default"}>{r.priority}</Badge>
                  <Badge variant={STATUS_VARIANTS[r.status] || "default"}>{r.status.replace("_", " ")}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Service Catalog */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Service Catalog</h2>
          <p className="text-sm text-zinc-500">Explore our legal services</p>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_LEGAL_SERVICES.map((s) => (
            <div key={s.id} className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="text-xl">{SERVICE_ICONS[s.category] || "📋"}</span>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{s.name}</p>
                  <p className="text-[11px] capitalize text-zinc-500">{s.category}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-zinc-500">{s.description}</p>
              {s.fee && s.fee > 0 && <p className="mt-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">{formatCurrency(s.fee)}</p>}
            </div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}
