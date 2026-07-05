"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight, Users, IndianRupee, Link2, Building2, Landmark, CheckCircle,
  Shield, Gift, Star, ChevronRight, Mail, Send, Play, Scale,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { COMPANY, SERVICES, STATS, TESTIMONIALS } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const iconMap: Record<string, typeof IndianRupee> = {
  IndianRupee, Shield, Building2, Scale, Users, Gift, Link: Link2, Landmark, CheckCircle,
};

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        <span className="gradient-text">{title}</span>
      </h2>
      <p className="mt-3 text-muted-foreground">{subtitle}</p>
    </motion.div>
  );
}

function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const num = parseInt(value.replace(/[^0-9]/g, ""));
  const isPercentage = value.includes("%");

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const steps = 60;
    const increment = num / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= num) { setCount(num); clearInterval(timer); return; }
      setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, num]);

  return (
    <div ref={ref} className="text-3xl font-bold tracking-tight sm:text-4xl">
      {isPercentage ? (
        <span className="gradient-text">{count}%</span>
      ) : (
        <>
          <span className="gradient-text">{suffix}{count.toLocaleString("en-IN")}+</span>
        </>
      )}
    </div>
  );
}


function ServicesSection() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Our Services" subtitle="Comprehensive solutions under one roof" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || Gift;
            return (
              <Link key={service.id} href={service.href}>
                <Card className="group h-full cursor-pointer transition-all hover:shadow-xl hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${service.color} text-white shadow-lg`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <h3 className="mt-3 text-lg font-semibold">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((f) => (
                        <Badge key={f} variant="info">{f}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const items = [
    {
      title: "Our Mission", icon: "🎯",
      desc: "To democratize earning opportunities for every Indian through an innovative referral ecosystem that rewards trust, builds communities, and drives financial growth.",
      gradient: "from-violet-500 to-purple-600",
    },
    {
      title: "Our Vision", icon: "👁️",
      desc: "To become India's most trusted platform for referrals, rewards, and financial services — empowering millions to achieve financial independence.",
      gradient: "from-indigo-500 to-blue-600",
    },
    {
      title: "Our Values", icon: "💎",
      desc: "Transparency, integrity, innovation, and community-first approach guide everything we do. Every feature is built with our users' best interests at heart.",
      gradient: "from-emerald-500 to-teal-600",
    },
  ];

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Why RRR Enterprises?" subtitle="Built on trust, driven by innovation" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-xl border bg-card p-8 transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${item.gradient} text-2xl shadow-lg`}>
                {item.icon}
              </div>
              <h3 className="mb-3 text-xl font-semibold">{item.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-4xl rounded-xl border bg-gradient-to-r from-violet-500/5 via-indigo-500/5 to-purple-500/5 p-8 text-center"
        >
          <h3 className="mb-4 text-2xl font-bold">Why Choose RRR Enterprises?</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Zero Investment", desc: "Start earning with nothing upfront" },
              { label: "Instant Payouts", desc: "Withdraw earnings within 24 hours" },
              { label: "24/7 Support", desc: "Dedicated support team always ready" },
              { label: "Verified Platform", desc: "Trusted by 50,000+ active users" },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="font-semibold">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="What Our Users Say" subtitle="Real stories from real people" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col rounded-xl border bg-card p-6 transition-all hover:shadow-lg"
            >
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className={`h-4 w-4 ${s < t.rating ? "fill-amber-400 text-amber-400" : "text-zinc-300 dark:text-zinc-600"}`} />
                ))}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.content}&rdquo;</p>
              <div className="mt-4 flex items-center gap-3 border-t pt-4">
                <div className="h-10 w-10 overflow-hidden rounded-full bg-gradient-to-br from-violet-500 to-indigo-500">
                  <img src={t.avatar} alt={t.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReferralSection() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Refer & Earn Unlimited" subtitle="Turn your network into income" />
        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 rounded-xl border bg-card p-8"
          >
            <h3 className="text-2xl font-bold">Why Refer?</h3>
            <ul className="space-y-4">
              {[
                { icon: IndianRupee, text: "Earn up to ₹1,000 per successful referral" },
                { icon: Users, text: "No limit on number of referrals" },
                { icon: Gift, text: "Bonus rewards during special campaigns" },
                { icon: CheckCircle, text: "Track referrals in real-time from dashboard" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.text} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-muted-foreground">{item.text}</span>
                  </li>
                );
              })}
            </ul>
            <Link href="/referral">
              <Button size="lg" icon={<Play className="h-4 w-4" />}>
                Start Referring
              </Button>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center rounded-xl border bg-gradient-to-br from-violet-500/5 via-indigo-500/5 to-purple-500/5 p-8 text-center"
          >
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-3xl font-bold text-white shadow-xl">
              ₹10K
            </div>
            <h3 className="text-2xl font-bold">Earn ₹10,000+</h3>
            <p className="mt-2 text-muted-foreground">Just by referring 10 friends. Start today!</p>
            <Link href="/auth/register" className="mt-6">
              <Button variant="primary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
                Join Now - It&apos;s Free
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 p-12 text-center text-white"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_60%)]" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Start Earning?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-violet-100">
              Join 50,000+ users already earning rewards. Sign up in under 2 minutes.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/auth/register">
                <Button variant="secondary" size="lg" className="bg-white text-indigo-600 hover:bg-zinc-100">
                  Get Started Free
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                  Explore Services
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { toast.error("Please enter your email"); return; }
    toast.success("Subscribed! Check your inbox for updates.");
    setEmail("");
  };

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-xl text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400">
            <Mail className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Stay <span className="gradient-text">Updated</span>
          </h2>
          <p className="mt-2 text-muted-foreground">
            Get the latest on new features, rewards, and referral campaigns.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 flex gap-3">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" icon={<Send className="h-4 w-4" />}>
              Subscribe
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.1),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.92_0.004_286.32/0.3)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.92_0.004_286.32/0.3)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="info" className="mb-4">Trusted by 50,000+ Users</Badge>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                <span className="gradient-text">Refer • Reward • Repeat</span>
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">
                {COMPANY.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/auth/register">
                  <Button size="lg" icon={<ArrowRight className="h-4 w-4" />}>
                    Get Started Free
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" icon={<Play className="h-4 w-4" />}>
                    Learn More
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-emerald-500" /> No investment</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-emerald-500" /> Instant payout</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-emerald-500" /> Free to join</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <ReferralSection />
      <CTASection />
      <NewsletterSection />
    </>
  );
}
