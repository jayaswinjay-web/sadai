"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, LogIn, Chrome, Github, Sparkles, Shield } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginUser, setSession, storeReferralRef } from "@/lib/auth";
import { COMPANY } from "@/lib/constants";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

function FloatingOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-32 -top-32 h-[600px] w-[600px] animate-[spin_40s_linear_infinite] rounded-full bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-transparent blur-[120px]" />
      <div className="absolute -bottom-32 -right-32 h-[600px] w-[600px] animate-[spin_30s_linear_infinite_reverse] rounded-full bg-gradient-to-br from-indigo-500/15 via-blue-500/10 to-transparent blur-[120px]" />
      <div className="absolute left-1/3 top-1/3 h-[300px] w-[300px] animate-[spin_25s_linear_infinite] rounded-full bg-gradient-to-br from-amber-500/5 via-orange-500/5 to-transparent blur-[80px]" />
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shake, setShake] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    emailRef.current?.focus();
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) storeReferralRef(ref);
  }, []);

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email";
    if (!form.password) errs.password = "Password is required";
    else if (form.password.length < 6) errs.password = "Must be at least 6 characters";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const result = await loginUser(form.email, form.password);
    if (result.success && result.user) {
      setSession(result.user);
      toast.success("Welcome back!", {
        description: `Signed in as ${result.user.name}`,
        duration: 4000,
      });
      router.push("/dashboard");
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      toast.error("Login failed", {
        description: result.error || "Invalid email or password. Please try again.",
        duration: 4000,
      });
    }
    setLoading(false);
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4 sm:p-6 lg:p-8">
      <FloatingOrbs />

      {/* Gradient border glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.08),transparent_60%),radial-gradient(ellipse_at_bottom,rgba(99,102,241,0.06),transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full max-w-md"
      >
        <div className="relative">
          {/* Gradient border ring */}
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-violet-500/40 via-indigo-500/40 to-purple-500/40 opacity-80 blur-[2px]" />

          <div className="relative rounded-2xl bg-white/90 shadow-2xl shadow-violet-500/10 backdrop-blur-2xl dark:bg-zinc-950/90">
            {/* Top accent bar */}
            <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-violet-500 via-indigo-500 to-purple-500" />

            <div className="p-8 sm:p-10">
              <motion.div variants={container} initial="hidden" animate="show">
                {/* Logo */}
                <motion.div variants={item} className="mb-8 flex flex-col items-center gap-4">
                  <Link href="/" className="group relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/30 transition-all duration-300 group-hover:scale-110 group-hover:shadow-violet-500/40">
                      <span className="text-2xl font-bold text-white">R</span>
                    </div>
                    <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
                  </Link>
                  <div className="text-center">
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                      {COMPANY.name}
                    </h1>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                      Sign in to your account
                    </p>
                  </div>
                </motion.div>

                {/* Form */}
                <motion.form
                  variants={item}
                  onSubmit={handleSubmit}
                  className={shake ? "animate-[shake_0.5s_ease-in-out]" : ""}
                >
                  <div className="space-y-4">
                    <Input
                      ref={emailRef}
                      label="Email address"
                      type="email"
                      placeholder="you@example.com"
                      iconLeft={<Mail className="h-4 w-4" />}
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      error={errors.email}
                      autoComplete="email"
                    />

                    <div className="relative">
                      <Input
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        iconLeft={<Lock className="h-4 w-4" />}
                        value={form.password}
                        onChange={(e) => {
                          setForm({ ...form, password: e.target.value });
                          if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
                        }}
                        error={errors.password}
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-[38px] text-zinc-400 transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
                        tabIndex={-1}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <label className="flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          checked={remember}
                          onChange={(e) => setRemember(e.target.checked)}
                          className="h-4 w-4 rounded border-zinc-300 text-violet-600 focus:ring-violet-500 dark:border-zinc-600"
                        />
                        <span className="text-sm text-zinc-600 dark:text-zinc-400">Remember me</span>
                      </label>
                      <Link
                        href="/auth/forgot-password"
                        className="text-sm font-medium text-violet-600 transition-colors hover:text-violet-500 dark:text-violet-400"
                      >
                        Forgot password?
                      </Link>
                    </div>

                    <Button type="submit" loading={loading} className="relative w-full overflow-hidden" size="lg">
                      <span className={loading ? "opacity-0" : "flex items-center gap-2"}>
                        <LogIn className="h-4 w-4" />
                        Sign In
                      </span>
                    </Button>
                  </div>
                </motion.form>

                {/* Divider */}
                <motion.div variants={item} className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-zinc-200 dark:border-zinc-800" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-3 text-zinc-400 dark:bg-zinc-950 dark:text-zinc-500">
                      Or continue with
                    </span>
                  </div>
                </motion.div>

                {/* Social buttons */}
                <motion.div variants={item} className="flex gap-3">
                  <button
                    type="button"
                    className="group relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-all duration-200 hover:border-zinc-400 hover:bg-zinc-50 active:scale-[0.97] dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/50"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 to-indigo-500/0 opacity-0 transition-opacity duration-200 group-hover:from-violet-500/5 group-hover:to-indigo-500/5 group-hover:opacity-100" />
                    <Chrome className="relative h-5 w-5" />
                    <span className="relative">Google</span>
                  </button>
                  <button
                    type="button"
                    className="group relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-all duration-200 hover:border-zinc-400 hover:bg-zinc-50 active:scale-[0.97] dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/50"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 to-indigo-500/0 opacity-0 transition-opacity duration-200 group-hover:from-violet-500/5 group-hover:to-indigo-500/5 group-hover:opacity-100" />
                    <Github className="relative h-5 w-5" />
                    <span className="relative">GitHub</span>
                  </button>
                </motion.div>

                {/* Sign up link */}
                <motion.div variants={item} className="mt-8 text-center">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Don&apos;t have an account?{" "}
                    <Link
                      href="/auth/register"
                      className="inline-flex items-center gap-1 font-semibold text-violet-600 transition-colors hover:text-violet-500 dark:text-violet-400"
                    >
                      Create one
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </p>
                </motion.div>

                {/* Trust badge */}
                <motion.div variants={item} className="mt-6 flex items-center justify-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500">
                  <Shield className="h-3 w-3" />
                  <span>Protected by 256-bit encryption</span>
                  <Sparkles className="h-3 w-3" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
