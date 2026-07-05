"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Scale, Building2, FileText, Landmark, Shield, PenTool, CheckCircle, ArrowRight, Clock, Users, IndianRupee, Gavel } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MOCK_LEGAL_SERVICES } from "@/lib/store/data";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const categoryConfig: Record<string, { icon: typeof Scale; gradient: string }> = {
  corporate: { icon: Building2, gradient: "from-blue-500 to-indigo-600" },
  property: { icon: Landmark, gradient: "from-emerald-500 to-teal-600" },
  family: { icon: Users, gradient: "from-rose-500 to-pink-600" },
  tax: { icon: FileText, gradient: "from-amber-500 to-orange-600" },
  criminal: { icon: Shield, gradient: "from-red-500 to-rose-600" },
};

export default function LegalPage() {
  const handleConsult = (name: string) => {
    toast.success(`Consultation request submitted for ${name}. We'll contact you within 24 hours.`);
  };

  return (
    <>
      <section className="relative pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400">
              <Gavel className="h-7 w-7" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Legal <span className="gradient-text">Services</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Expert legal consultation and documentation for all your needs.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MOCK_LEGAL_SERVICES.map((service, i) => {
              const config = categoryConfig[service.category] || { icon: Scale, gradient: "from-zinc-500 to-zinc-600" };
              const Icon = config.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Card className="group h-full transition-all hover:shadow-xl hover:-translate-y-1">
                    <CardHeader>
                      <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${config.gradient} shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold">{service.name}</h3>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Consultation Fee</span>
                        <span className="text-lg font-bold gradient-text">
                          {service.fee ? formatCurrency(service.fee) : "Free"}
                        </span>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        className="w-full"
                        onClick={() => handleConsult(service.name)}
                        icon={<ArrowRight className="h-4 w-4" />}
                      >
                        Book Consultation
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border bg-gradient-to-r from-violet-500/5 via-indigo-500/5 to-purple-500/5 p-10"
          >
            <h2 className="mb-8 text-center text-2xl font-bold">Why Choose Our Legal Services?</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Scale, label: "Expert Lawyers", desc: "Vetted legal professionals" },
                { icon: Clock, label: "Quick Response", desc: "Within 24 hours" },
                { icon: IndianRupee, label: "Affordable", desc: "Transparent pricing" },
                { icon: Shield, label: "Confidential", desc: "100% secure & private" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold">{item.label}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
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
            <h2 className="text-3xl font-bold tracking-tight">Need Legal Assistance?</h2>
            <p className="mx-auto mt-3 max-w-lg text-violet-100">Our expert lawyers are just a click away.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button variant="secondary" size="lg" className="bg-white text-indigo-600 hover:bg-zinc-100">
                  Consult Now
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                  Create Account
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
