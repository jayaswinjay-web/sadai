"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, User, Phone, Gift, ArrowRight, Sparkles, Shield } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

const PRODUCTS = [
  { value: "home-loan", label: "Home Loan" },
  { value: "personal-loan", label: "Personal Loan" },
  { value: "business-loan", label: "Business Loan" },
  { value: "gold-loan", label: "Gold Loan" },
  { value: "vehicle-loan", label: "Vehicle Loan" },
  { value: "life-insurance", label: "Life Insurance" },
  { value: "health-insurance", label: "Health Insurance" },
  { value: "car-insurance", label: "Car Insurance" },
  { value: "property-purchase", label: "Property Purchase" },
  { value: "selling-land", label: "Selling Land / Flat" },
  { value: "commercial-property", label: "Commercial Property" },
  { value: "rental-property", label: "Rental Property" },
  { value: "legal-advice", label: "Legal Advice" },
  { value: "property-verification", label: "Property Verification" },
  { value: "other", label: "Other" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function FloatingOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[600px] w-[600px] animate-[spin_40s_linear_infinite] rounded-full bg-gradient-to-br from-violet-500/10 via-fuchsia-500/5 to-transparent blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] animate-[spin_30s_linear_infinite_reverse] rounded-full bg-gradient-to-br from-indigo-500/10 via-blue-500/5 to-transparent blur-[120px]" />
    </div>
  );
}

export default function ReferralPage() {
  const [form, setForm] = useState({
    yourName: "",
    yourPhone: "",
    referralName: "",
    referralPhone: "",
    product: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referralId, setReferralId] = useState("");
  const [shake, setShake] = useState(false);
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const rippleId = useRef(0);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const update = useCallback((field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
  }, []);

  function validate(): boolean {
    const errs: Record<string, string> = {};

    if (!form.yourName.trim()) errs.yourName = "Your name is required";
    if (!form.yourPhone.trim()) errs.yourPhone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.yourPhone)) errs.yourPhone = "Enter a valid 10-digit number";

    if (!form.referralName.trim()) errs.referralName = "Referral's name is required";
    if (!form.referralPhone.trim()) errs.referralPhone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.referralPhone)) errs.referralPhone = "Enter a valid 10-digit number";

    if (!form.product) errs.product = "Please select a product";

    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
    return Object.keys(errs).length === 0;
  }

  function handleRipple(e: React.MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = ++rippleId.current;
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/referral-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setReferralId(data.referralId);
      setSubmitted(true);
    } catch {
      toast.error("Failed to submit. Please try again.");
    }
    setLoading(false);
  }

  function handleReset() {
    setForm({ yourName: "", yourPhone: "", referralName: "", referralPhone: "", product: "" });
    setErrors({});
    setSubmitted(false);
    setReferralId("");
  }

  if (submitted) {
    return (
      <div className="relative flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-8">
        <FloatingOrbs />
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.06),transparent_60%)]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="w-full max-w-lg"
        >
          <div className="relative">
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-emerald-500/40 via-teal-500/40 to-green-500/40 opacity-80 blur-[2px]" />
            <div className="relative rounded-2xl bg-white/90 shadow-2xl shadow-emerald-500/10 backdrop-blur-2xl dark:bg-zinc-950/90">
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500" />
              <div className="p-8 sm:p-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                  className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/25"
                >
                  <CheckCircle className="h-8 w-8 text-white" />
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
                >
                  Referral Submitted Successfully
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 dark:border-emerald-900 dark:bg-emerald-950/50"
                >
                  <Gift className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                    {referralId}
                  </span>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-4 text-sm text-zinc-500 dark:text-zinc-400"
                >
                  We have received your referral successfully. Our team will contact the customer shortly.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8"
                >
                  <Button onClick={handleReset} variant="outline" size="lg" className="w-full sm:w-auto">
                    Submit Another Referral
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen py-20 sm:py-24 lg:py-28">
      <FloatingOrbs />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.06),transparent_60%),radial-gradient(ellipse_at_bottom,rgba(99,102,241,0.04),transparent_60%)]" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="mb-10 text-center sm:mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/25"
          >
            <Send className="h-6 w-6 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Refer a <span className="gradient-text">Customer</span>
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground sm:text-base">
            Help your friends and family connect with RRR Enterprises. Submit a referral and become eligible for exciting referral rewards.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
        >
          <div className="relative">
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-violet-500/30 via-indigo-500/30 to-purple-500/30 opacity-70 blur-[2px]" />
            <div className="relative rounded-2xl bg-white/90 shadow-2xl shadow-violet-500/10 backdrop-blur-2xl dark:bg-zinc-950/90">
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-violet-500 via-indigo-500 to-purple-500" />
              <div className="p-6 sm:p-8 lg:p-10">
                <motion.form
                  variants={container}
                  initial="hidden"
                  animate="show"
                  onSubmit={handleSubmit}
                  className={shake ? "animate-[shake_0.5s_ease-in-out]" : ""}
                >
                  <div className="space-y-5 sm:space-y-6">
                    {/* Section: Your Details */}
                    <motion.div variants={item}>
                      <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        <User className="h-4 w-4" />
                        Your Details
                      </h2>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                          label="Your Name"
                          placeholder="Your full name"
                          iconLeft={<User className="h-4 w-4" />}
                          value={form.yourName}
                          onChange={(e) => update("yourName", e.target.value)}
                          error={errors.yourName}
                          autoComplete="name"
                        />
                        <Input
                          label="Your Phone Number"
                          type="tel"
                          placeholder="Your contact number"
                          iconLeft={<Phone className="h-4 w-4" />}
                          value={form.yourPhone}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                            update("yourPhone", val);
                          }}
                          error={errors.yourPhone}
                          autoComplete="tel"
                          maxLength={10}
                        />
                      </div>
                    </motion.div>

                    {/* Section: Referral Details */}
                    <motion.div variants={item}>
                      <div className="border-t border-zinc-200 pt-5 dark:border-zinc-800 sm:pt-6" />
                      <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        <Gift className="h-4 w-4" />
                        Referral Details
                      </h2>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                          label="Referral's Name"
                          placeholder="Who are you referring?"
                          iconLeft={<User className="h-4 w-4" />}
                          value={form.referralName}
                          onChange={(e) => update("referralName", e.target.value)}
                          error={errors.referralName}
                          autoComplete="off"
                        />
                        <Input
                          label="Referral's Phone Number"
                          type="tel"
                          placeholder="Their contact number"
                          iconLeft={<Phone className="h-4 w-4" />}
                          value={form.referralPhone}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                            update("referralPhone", val);
                          }}
                          error={errors.referralPhone}
                          autoComplete="off"
                          maxLength={10}
                        />
                      </div>
                    </motion.div>

                    {/* Section: Product */}
                    <motion.div variants={item}>
                      <div className="border-t border-zinc-200 pt-5 dark:border-zinc-800 sm:pt-6" />
                      <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        <Sparkles className="h-4 w-4" />
                        Product Interest
                      </h2>
                      <Select
                        label="Product They're Interested In"
                        placeholder="Choose a product"
                        options={PRODUCTS}
                        value={form.product}
                        onChange={(e) => update("product", e.target.value)}
                        error={errors.product}
                      />
                    </motion.div>

                    {/* Submit */}
                    <motion.div variants={item} className="pt-2">
                      <div className="relative overflow-hidden rounded-xl">
                        <button
                          ref={buttonRef}
                          type="submit"
                          disabled={loading}
                          onClick={handleRipple}
                          className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/30 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                        >
                          {ripples.map((r) => (
                            <span
                              key={r.id}
                              className="pointer-events-none absolute rounded-full bg-white/30"
                              style={{
                                left: r.x - 8,
                                top: r.y - 8,
                                width: 16,
                                height: 16,
                                animation: "ripple 0.6s ease-out forwards",
                              }}
                            />
                          ))}
                          {loading ? (
                            <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                          ) : (
                            <Send className="h-4 w-4" />
                          )}
                          <span>{loading ? "Submitting..." : "Submit Referral"}</span>
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </motion.form>

                {/* Trust badge */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-6 flex items-center justify-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500"
                >
                  <Shield className="h-3 w-3" />
                  <span>Your information is secure and confidential</span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
