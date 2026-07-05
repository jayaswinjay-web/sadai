"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, IndianRupee, Shield, Building2, Scale, Users, Gift, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, typeof IndianRupee> = {
  IndianRupee, Shield, Building2, Scale, Users, Gift,
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Everything you need to earn, grow, and succeed — all in one platform.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((service, i) => {
              const Icon = iconMap[service.icon] || Gift;
              return (
                <Link key={service.id} href={service.href}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="group h-full rounded-xl border bg-card p-8 transition-all hover:shadow-xl hover:-translate-y-1"
                  >
                    <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${service.color} shadow-lg`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold">{service.title}</h3>
                        <p className="mt-2 text-muted-foreground">{service.description}</p>
                      </div>
                      <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.features.map((f) => (
                        <Badge key={f} variant="info">{f}</Badge>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center gap-1 text-sm font-medium text-violet-600 dark:text-violet-400">
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl border bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 p-12 text-center text-white"
          >
            <h2 className="text-3xl font-bold tracking-tight">Need Help Choosing?</h2>
            <p className="mx-auto mt-3 max-w-lg text-violet-100">Our team will help you find the perfect service for your needs.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button variant="secondary" size="lg" className="bg-white text-indigo-600 hover:bg-zinc-100">
                  Contact Us
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                  Get Started
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
