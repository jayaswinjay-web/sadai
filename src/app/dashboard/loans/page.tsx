"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Landmark, IndianRupee, Calendar, Clock, Calculator, CheckCircle, XCircle, AlertCircle, ChevronRight, Percent, BadgeIndianRupee } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { MOCK_LOANS, MOCK_PRODUCTS } from "@/lib/store/data";
import { formatCurrency, formatDate, calculateEMI } from "@/lib/utils";
import { toast } from "sonner";

const APP_STATUS_VARIANTS: Record<string, "success" | "warning" | "info" | "danger" | "default"> = {
  approved: "success", disbursed: "success", under_review: "warning", submitted: "info", draft: "default", rejected: "danger", closed: "default",
};

export default function LoansPage() {
  const [form, setForm] = useState({ productId: "", amount: "", tenure: "", purpose: "" });
  const [showEmi, setShowEmi] = useState(false);
  const [emiAmount, setEmiAmount] = useState(0);
  const [emiDetails, setEmiDetails] = useState({ principal: 0, rate: 0, tenure: 0, totalInterest: 0, totalPayment: 0 });

  const selectedProduct = MOCK_PRODUCTS.find((p) => p.id === form.productId);

  const handleApply = () => {
    if (!form.productId || !form.amount || !form.tenure) { toast.error("Please fill required fields"); return; }
    toast.success("Loan application submitted successfully!");
    setForm({ productId: "", amount: "", tenure: "", purpose: "" });
  };

  const handleCalculateEmi = () => {
    const principal = Number(form.amount);
    const tenure = Number(form.tenure);
    if (!selectedProduct || !principal || !tenure) { toast.error("Please select product, amount, and tenure"); return; }
    const emi = calculateEMI(principal, selectedProduct.interestRate, tenure);
    setEmiAmount(emi);
    setEmiDetails({
      principal,
      rate: selectedProduct.interestRate,
      tenure,
      totalInterest: emi * tenure - principal,
      totalPayment: emi * tenure,
    });
    setShowEmi(true);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Loans</h1>
        <p className="text-sm text-zinc-500">Manage loans and apply for new ones</p>
      </div>

      {/* Active Loans */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Active Loans</h2>
              <p className="text-sm text-zinc-500">{MOCK_LOANS.length} application{MOCK_LOANS.length !== 1 ? "s" : ""}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {MOCK_LOANS.map((loan) => (
              <div key={loan.id} className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                    <Landmark className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{loan.productName}</p>
                    <p className="text-xs text-zinc-500">{formatCurrency(loan.amount)} · {loan.tenure} months · {formatDate(loan.createdAt)}</p>
                    {loan.purpose && <p className="text-xs text-zinc-400">Purpose: {loan.purpose}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right text-sm">
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">{formatCurrency(loan.amount)}</p>
                    <p className="text-xs text-zinc-500">{loan.tenure}mo</p>
                  </div>
                  <Badge variant={APP_STATUS_VARIANTS[loan.status] || "default"}>{loan.status.replace("_", " ")}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Apply for Loan + EMI Calculator */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Apply for New Loan</h2>
            <p className="text-sm text-zinc-500">Fill in your details</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select label="Loan Product" value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })} placeholder="Select product" options={MOCK_PRODUCTS.filter((p) => p.active).map((p) => ({ value: p.id, label: `${p.name} (${p.interestRate}% p.a.)` }))} />
            <Input label="Loan Amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="Enter amount" iconLeft={<IndianRupee className="h-4 w-4" />} />
            <Input label="Tenure (months)" type="number" value={form.tenure} onChange={(e) => setForm({ ...form, tenure: e.target.value })} placeholder="Enter tenure" iconLeft={<Calendar className="h-4 w-4" />} />
            <Textarea label="Purpose" value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} placeholder="Why do you need this loan?" />
            <Button onClick={handleApply} className="w-full" icon={<BadgeIndianRupee className="h-4 w-4" />}>Submit Application</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">EMI Calculator</h2>
            <p className="text-sm text-zinc-500">Estimate your monthly payments</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-indigo-50 p-4 dark:bg-indigo-950/30">
              <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400">
                <Calculator className="h-5 w-5" />
                <span className="text-sm font-semibold">Calculate EMI</span>
              </div>
              <p className="mt-1 text-xs text-indigo-600/70 dark:text-indigo-400/70">Select a product, enter amount and tenure above, then calculate</p>
            </div>
            <Button variant="outline" onClick={handleCalculateEmi} className="w-full" icon={<Calculator className="h-4 w-4" />}>Calculate EMI</Button>
            {showEmi && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
                <div className="text-center">
                  <p className="text-xs text-zinc-500">Monthly EMI</p>
                  <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{formatCurrency(emiAmount)}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-900">
                    <p className="text-xs text-zinc-500">Principal</p>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">{formatCurrency(emiDetails.principal)}</p>
                  </div>
                  <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-900">
                    <p className="text-xs text-zinc-500">Interest Rate</p>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">{emiDetails.rate}% p.a.</p>
                  </div>
                  <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-900">
                    <p className="text-xs text-zinc-500">Total Interest</p>
                    <p className="font-semibold text-amber-600 dark:text-amber-400">{formatCurrency(emiDetails.totalInterest)}</p>
                  </div>
                  <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-900">
                    <p className="text-xs text-zinc-500">Total Payment</p>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">{formatCurrency(emiDetails.totalPayment)}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Loan Products Comparison */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Loan Products</h2>
          <p className="text-sm text-zinc-500">Compare our loan offerings</p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  <th className="px-6 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Product</th>
                  <th className="px-6 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Interest Rate</th>
                  <th className="px-6 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Min Amount</th>
                  <th className="px-6 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Max Amount</th>
                  <th className="px-6 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Max Tenure</th>
                  <th className="px-6 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Processing Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {MOCK_PRODUCTS.map((p) => (
                  <tr key={p.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">{p.name}</p>
                      <p className="text-xs text-zinc-500">{p.description}</p>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="info" className="gap-1"><Percent className="h-3 w-3" />{p.interestRate}%</Badge>
                    </td>
                    <td className="px-6 py-4 font-medium text-zinc-900 dark:text-zinc-100">{formatCurrency(p.minAmount)}</td>
                    <td className="px-6 py-4 font-medium text-zinc-900 dark:text-zinc-100">{formatCurrency(p.maxAmount)}</td>
                    <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">{p.maxTenure} months</td>
                    <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">{p.processingFee}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
