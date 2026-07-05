"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const sections = [
  {
    title: "1. Information We Collect",
    content: "We collect information you provide directly such as name, email address, phone number, and payment details when you register, use our services, or contact us. We also automatically collect certain information when you visit our platform including IP address, browser type, device information, and usage patterns through cookies and similar technologies.",
  },
  {
    title: "2. How We Use Your Information",
    content: "We use your information to provide, maintain, and improve our services; process transactions and send related information; send you marketing communications and promotional offers; respond to your comments and questions; detect, investigate, and prevent fraudulent transactions and abuse; and comply with legal obligations.",
  },
  {
    title: "3. Information Sharing",
    content: "We do not sell your personal information to third parties. We may share your information with service providers who perform services on our behalf, when required by law, or with your consent. All third-party partners are contractually bound to protect your data and use it solely for the purposes we specify.",
  },
  {
    title: "4. Data Security",
    content: "We implement industry-standard security measures including 256-bit SSL encryption, regular security audits, and strict access controls to protect your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.",
  },
  {
    title: "5. Your Rights",
    content: "You have the right to access, update, or delete your personal information at any time. You can opt out of marketing communications, request a copy of your data, and withdraw consent for data processing where applicable. To exercise these rights, contact us at support@rrrnexus.com.",
  },
  {
    title: "6. Cookies",
    content: "We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand where our audience comes from. You can control cookie preferences through your browser settings. Disabling cookies may affect certain features of our platform.",
  },
  {
    title: "7. Third-Party Links",
    content: "Our platform may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party services you interact with through our platform.",
  },
  {
    title: "8. Contact Us",
    content: "If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us at support@rrrnexus.com or call +91 1800-123-4567. We are committed to addressing your concerns and protecting your privacy.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="relative pt-32 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400">
              <Shield className="h-7 w-7" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Privacy <span className="gradient-text">Policy</span>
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
            At RRR Enterprises, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform. Please read this policy carefully. By using RRR Enterprises, you consent to the practices described in this policy.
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
