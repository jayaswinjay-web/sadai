"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, IndianRupee, Calendar, CheckCircle2, AlertCircle, ChevronRight, Sparkles } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Select } from "@/components/ui/Select";
import { MOCK_INSURANCE, MOCK_INSURANCE_PRODUCTS } from "@/lib/store/data";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import { toast } from "sonner";

const APP_STATUS_VARIANTS: Record<string, "success" | "warning" | "info" | "danger" | "default"> = {
  active: "success", approved: "success", disbursed: "success", under_review: "warning", submitted: "info", draft: "default", rejected: "danger", closed: "default",
};

const POLICY_ICONS: Record<string, string> = {
  health: "🏥", life: "❤️", vehicle: "🚗", travel: "✈️", property: "🏠", business: "🏢",
};

export default function InsurancePage() {
  const [form, setForm] = useState({ productId: "" });

  const handleApply = () => {
    if (!form.productId) { toast.error("Please select a policy"); return; }
    toast.success("Insurance application submitted successfully!");
    setForm({ productId: "" });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Insurance</h1>
        <p className="text-sm text-zinc-500">Manage your insurance policies</p>
      </div>

      {/* Active Policies */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Active Policies</h2>
          <p className="text-sm text-zinc-500">{MOCK_INSURANCE.length} policy{MOCK_INSURANCE.length !== 1 ? "ies" : ""}</p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {MOCK_INSURANCE.map((p) => (
              <div key={p.id} className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-lg dark:bg-blue-900/30">
                    {POLICY_ICONS[p.productName.toLowerCase().includes("health") ? "health" : p.productName.toLowerCase().includes("life") ? "life" : p.productName.toLowerCase().includes("vehicle") ? "vehicle" : "property"] || "📋"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{p.productName}</p>
                    <p className="text-xs text-zinc-500">
                      Premium: {formatCurrency(p.premium)}/yr · Coverage: {formatCurrency(p.coverage)}
                      {p.startDate && ` · ${formatDate(p.startDate)} - ${formatDate(p.endDate || "")}`}
                    </p>
                  </div>
                </div>
                <Badge variant={APP_STATUS_VARIANTS[p.status] || "default"}>{p.status}</Badge>
              </div>
            ))}
            {MOCK_INSURANCE.length === 0 && (
              <div className="flex flex-col items-center gap-2 px-6 py-12 text-zinc-400">
                <Shield className="h-10 w-10" />
                <p className="text-sm">No policies yet</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Apply for Policy */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Apply for New Policy</h2>
            <p className="text-sm text-zinc-500">Choose a policy to apply</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select label="Policy Type" value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })} placeholder="Select policy" options={MOCK_INSURANCE_PRODUCTS.filter((p) => p.active).map((p) => ({ value: p.id, label: `${p.name} - ${formatCurrency(p.premium)}/yr` }))} />
            {form.productId && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
                {(() => {
                  const prod = MOCK_INSURANCE_PRODUCTS.find((p) => p.id === form.productId);
                  if (!prod) return null;
                  return (
                    <div className="space-y-2 text-sm">
                      <p className="font-semibold text-zinc-900 dark:text-zinc-100">{prod.name}</p>
                      <p className="text-zinc-500">{prod.description}</p>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
                          <p className="text-xs text-zinc-500">Premium</p>
                          <p className="font-semibold text-zinc-900 dark:text-zinc-100">{formatCurrency(prod.premium)}/yr</p>
                        </div>
                        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
                          <p className="text-xs text-zinc-500">Coverage</p>
                          <p className="font-semibold text-emerald-600 dark:text-emerald-400">{formatCurrency(prod.coverage)}</p>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            )}
            <Button onClick={handleApply} className="w-full" icon={<Shield className="h-4 w-4" />}>Submit Application</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Policy Comparison</h2>
            <p className="text-sm text-zinc-500">Compare our insurance products</p>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {MOCK_INSURANCE_PRODUCTS.map((p) => (
                <div key={p.id} className="flex items-center justify-between px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{POLICY_ICONS[p.category] || "📋"}</span>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{p.name}</p>
                      <p className="text-xs text-zinc-500 capitalize">{p.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{formatCurrency(p.premium)}/yr</p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400">Cover: {formatCurrency(p.coverage)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
