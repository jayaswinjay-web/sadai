"use client";

import { motion } from "framer-motion";
import { Scale } from "lucide-react";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: "By accessing or using RRR Enterprises, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, you must not use our platform. We reserve the right to update these terms at any time, and continued use constitutes acceptance of changes.",
  },
  {
    title: "2. Eligibility",
    content: "You must be at least 18 years old and a resident of India to use our services. By registering, you represent that all information provided is accurate and complete. You are responsible for maintaining the confidentiality of your account credentials.",
  },
  {
    title: "3. Account Registration",
    content: "You agree to provide accurate, current, and complete information during registration. You are responsible for all activities under your account. Notify us immediately of any unauthorized use. We reserve the right to suspend or terminate accounts that violate these terms.",
  },
  {
    title: "4. Referral Program",
    content: "Referral rewards are credited upon successful verification of the referred user. Fraudulent referrals, self-referrals, or any attempt to game the system will result in disqualification and forfeiture of rewards. We reserve the right to modify referral terms at any time with prior notice.",
  },
  {
    title: "5. Rewards & Redemption",
    content: "Reward points have no cash value and are non-transferable. Redemption is subject to product availability. Points may expire if your account remains inactive for 12 months. We reserve the right to modify the rewards catalog, point values, and redemption terms.",
  },
  {
    title: "6. Financial Services",
    content: "Loan products are offered in partnership with RBI-registered NBFCs and banks. All loan applications are subject to credit evaluation and approval. Interest rates, processing fees, and terms are disclosed at the time of application. Late payments may attract additional charges.",
  },
  {
    title: "7. User Conduct",
    content: "You agree not to use the platform for any unlawful purpose, to violate any laws, to infringe upon intellectual property rights, to transmit harmful code, or to engage in any activity that disrupts or interferes with our services. Violation may result in immediate account termination.",
  },
  {
    title: "8. Limitation of Liability",
    content: "RRR Enterprises shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the platform. Our total liability shall not exceed the total rewards earned by you in the 12 months preceding the claim.",
  },
  {
    title: "9. Governing Law",
    content: "These terms are governed by the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra. We encourage you to reach out to us first before initiating any legal proceedings.",
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="relative pt-32 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400">
              <Scale className="h-7 w-7" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Terms & <span className="gradient-text">Conditions</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Last updated: January 1, 2026
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8 text-sm leading-relaxed text-muted-foreground"
          >
            Please read these Terms & Conditions carefully before using the RRR Enterprises platform. These terms govern your use of our services, including our referral program, rewards catalog, financial products, and all other offerings.
          </motion.p>

          <div className="space-y-8">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border bg-card p-6"
              >
                <h2 className="mb-3 text-lg font-bold">{section.title}</h2>
                <p className="leading-relaxed text-muted-foreground">{section.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
