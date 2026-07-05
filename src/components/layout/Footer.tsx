"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, IndianRupee, Shield, Building2, Scale, Users, Gift, HelpCircle, AlertTriangle, MessageSquare, FileText, Monitor, CheckCircle, User, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";
import { COMPANY } from "@/lib/constants";

interface FooterLink {
  label: string;
  href: string;
  icon: React.ElementType;
  color: string;
}

const services: FooterLink[] = [
  { label: "Financial Services", href: "/contact?service=finance", icon: IndianRupee, color: "from-emerald-500 to-teal-500" },
  { label: "Insurance", href: "/contact?service=insurance", icon: Shield, color: "from-blue-500 to-indigo-500" },
  { label: "Real Estate", href: "/contact?service=property", icon: Building2, color: "from-rose-500 to-pink-500" },
  { label: "Legal Services", href: "/legal", icon: Scale, color: "from-amber-500 to-orange-500" },
  { label: "Referral Program", href: "/referral", icon: Users, color: "from-violet-500 to-purple-500" },
  { label: "Rewards Catalog", href: "/rewards", icon: Gift, color: "from-cyan-500 to-sky-500" },
];

const company: FooterLink[] = [
  { label: "About Us", href: "/about", icon: User, color: "from-pink-500 to-rose-500" },
  { label: "Contact", href: "/contact", icon: Mail, color: "from-purple-500 to-violet-500" },
  { label: "Careers", href: "/careers", icon: Briefcase, color: "from-blue-500 to-cyan-500" },
  { label: "Blog", href: "/blog", icon: FileText, color: "from-emerald-500 to-teal-500" },
  { label: "Press Kit", href: "/press", icon: FileText, color: "from-amber-500 to-orange-500" },
  { label: "Terms & Conditions", href: "/terms", icon: CheckCircle, color: "from-slate-500 to-gray-500" },
  { label: "Privacy Policy", href: "/privacy", icon: Shield, color: "from-indigo-500 to-purple-500" },
];

const support: FooterLink[] = [
  { label: "Help Center", href: "/help", icon: HelpCircle, color: "from-teal-500 to-emerald-500" },
  { label: "FAQs", href: "/faqs", icon: HelpCircle, color: "from-cyan-500 to-blue-500" },
  { label: "Report Issue", href: "/report", icon: AlertTriangle, color: "from-red-500 to-orange-500" },
  { label: "Feedback", href: "/feedback", icon: MessageSquare, color: "from-violet-500 to-purple-500" },
  { label: "Community", href: "/community", icon: Users, color: "from-green-500 to-emerald-500" },
  { label: "Developers", href: "/developers", icon: Monitor, color: "from-gray-500 to-slate-500" },
];

const socialLinks = [
  { key: "facebook", href: COMPANY.social.facebook, initial: "F" },
  { key: "twitter", href: COMPANY.social.twitter, initial: "X" },
  { key: "instagram", href: COMPANY.social.instagram, initial: "I" },
  { key: "linkedin", href: COMPANY.social.linkedin, initial: "L" },
  { key: "youtube", href: COMPANY.social.youtube, initial: "Y" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-transparent">
      {/* Gradient top border */}
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <motion.div variants={item} className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/25">
                <span className="text-lg font-bold text-white">R</span>
              </div>
              <span className="text-xl font-bold tracking-tight">
                {COMPANY.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {COMPANY.description}
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 transition-colors hover:text-foreground">
                <Mail className="h-4 w-4 text-violet-500" />
                {COMPANY.email}
              </a>
              <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-2 transition-colors hover:text-foreground">
                <Phone className="h-4 w-4 text-violet-500" />
                {COMPANY.phone}
              </a>
              <span className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                <span>{COMPANY.address}</span>
              </span>
            </div>
            {/* Social icons */}
            <div className="flex items-center gap-2 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border bg-card text-sm font-semibold text-muted-foreground transition-all hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-500"
                  aria-label={`Visit ${social.key}`}
                >
                  {social.initial}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div variants={item} className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gradient-to-br ${s.color}`}>
                        <Icon className="h-3 w-3 text-white" />
                      </div>
                      {s.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div variants={item} className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Company
            </h3>
            <ul className="space-y-2.5">
              {company.map((c) => {
                const Icon = c.icon;
                return (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gradient-to-br ${c.color}`}>
                        <Icon className="h-3 w-3 text-white" />
                      </div>
                      {c.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div variants={item} className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Support
            </h3>
            <ul className="space-y-2.5">
              {support.map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gradient-to-br ${s.color}`}>
                        <Icon className="h-3 w-3 text-white" />
                      </div>
                      {s.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          variants={item}
          className="mt-12 border-t pt-6 text-center text-sm text-muted-foreground"
        >
          &copy; {year} {COMPANY.name}. All rights reserved.
        </motion.div>
      </motion.div>
    </footer>
  );
}
