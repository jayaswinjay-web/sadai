"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, MessageSquare, ChevronDown, Mail, Phone, Clock, Plus, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { MOCK_TICKETS } from "@/lib/store/data";
import { formatDate, timeAgo, cn } from "@/lib/utils";
import { toast } from "sonner";
import { COMPANY, FAQS } from "@/lib/constants";

const STATUS_VARIANTS: Record<string, "success" | "warning" | "info" | "danger" | "default"> = {
  resolved: "success", closed: "default", in_progress: "info", open: "warning",
};

const PRIORITY_VARIANTS: Record<string, "danger" | "warning" | "info" | "default"> = {
  urgent: "danger", high: "warning", medium: "info", low: "default",
};

export default function SupportPage() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ subject: "", message: "", priority: "medium" });
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!form.subject || !form.message) { toast.error("Subject and message are required"); return; }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Support ticket created!");
      setShowForm(false);
      setForm({ subject: "", message: "", priority: "medium" });
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Support</h1>
          <p className="text-sm text-zinc-500">Get help and create tickets</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} icon={showForm ? <ChevronDown className="h-4 w-4" /> : <Plus className="h-4 w-4" />}>
          {showForm ? "Cancel" : "New Ticket"}
        </Button>
      </div>

      {/* New Ticket Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Create Support Ticket</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input label="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Brief subject" />
                <Textarea label="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe your issue in detail" className="min-h-[120px]" />
                <Select label="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} options={[{ value: "low", label: "Low" }, { value: "medium", label: "Medium" }, { value: "high", label: "High" }, { value: "urgent", label: "Urgent" }]} />
                <Button onClick={handleSubmit} loading={submitting} className="w-full" icon={<MessageSquare className="h-4 w-4" />}>Submit Ticket</Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* My Tickets */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">My Tickets</h2>
          <p className="text-sm text-zinc-500">{MOCK_TICKETS.length} ticket{MOCK_TICKETS.length !== 1 ? "s" : ""}</p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {MOCK_TICKETS.map((t) => (
              <div key={t.id} className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                    <HelpCircle className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{t.subject}</p>
                    <p className="text-xs text-zinc-500">{formatDate(t.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={PRIORITY_VARIANTS[t.priority] || "default"}>{t.priority}</Badge>
                  <Badge variant={STATUS_VARIANTS[t.status] || "default"}>{t.status.replace("_", " ")}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* FAQ Accordion */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Frequently Asked Questions</h2>
          <p className="text-sm text-zinc-500">Quick answers to common questions</p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {FAQS.map((faq) => (
              <div key={faq.id}>
                <button
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                >
                  <div className="min-w-0 flex-1 pr-4">
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{faq.question}</p>
                    <p className="text-xs text-zinc-500">{faq.category}</p>
                  </div>
                  <ChevronDown className={cn("h-4 w-4 shrink-0 text-zinc-400 transition-transform", openFaq === faq.id && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {openFaq === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-zinc-100 px-6 py-4 dark:border-zinc-800">
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Contact Us</h2>
          <p className="text-sm text-zinc-500">Reach out directly</p>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 rounded-lg border border-zinc-200 p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
              <Mail className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Email</p>
              <p className="text-xs text-zinc-500">{COMPANY.email}</p>
            </div>
          </a>
          <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-3 rounded-lg border border-zinc-200 p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
              <Phone className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Phone</p>
              <p className="text-xs text-zinc-500">{COMPANY.phone}</p>
            </div>
          </a>
        </CardContent>
      </Card>
    </motion.div>
  );
}
