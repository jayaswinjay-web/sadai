"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Users, CheckCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

const values = [
  { icon: Heart, text: "Put our community first in every decision" },
  { icon: CheckCircle, text: "Maintain absolute transparency in all operations" },
  { icon: Sparkles, text: "Innovate continuously to serve you better" },
  { icon: Users, text: "Foster a collaborative and inclusive ecosystem" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              About <span className="gradient-text">RRR Enterprises</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              We are on a mission to make earning accessible to every Indian through the power of referrals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              { icon: Target, title: "Our Mission", gradient: "from-violet-500 to-purple-600", desc: "To democratize earning opportunities for every Indian through an innovative referral ecosystem that rewards trust, builds communities, and drives financial growth." },
              { icon: Eye, title: "Our Vision", gradient: "from-indigo-500 to-blue-600", desc: "To become India's most trusted platform for referrals, rewards, and financial services — empowering millions to achieve financial independence." },
              { icon: Heart, title: "Our Values", gradient: "from-emerald-500 to-teal-600", desc: "Transparency, integrity, innovation, and community-first approach guide everything we do. Every feature is built with our users' best interests at heart." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group rounded-xl border bg-card p-8 transition-all hover:shadow-xl hover:-translate-y-1"
                >
                  <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} shadow-lg`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values List */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl rounded-2xl border bg-gradient-to-r from-violet-500/5 via-indigo-500/5 to-purple-500/5 p-10 text-center"
          >
            <h2 className="mb-8 text-2xl font-bold">What We Stand For</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.text} className="flex items-center gap-3 rounded-xl bg-card p-4 text-left">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-medium">{v.text}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl border bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 p-12 text-center text-white"
          >
            <h2 className="text-3xl font-bold tracking-tight">Join the RRR Enterprises Family</h2>
            <p className="mx-auto mt-3 max-w-lg text-violet-100">Start your journey today and be part of India's fastest growing referral community.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/auth/register">
                <Button variant="secondary" size="lg" className="bg-white text-indigo-600 hover:bg-zinc-100">
                  Get Started Free
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
