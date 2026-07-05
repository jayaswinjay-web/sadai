import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

export function formatDate(date: Date | string, options?: Intl.DateTimeFormatOptions): string {
  return new Date(date).toLocaleDateString("en-IN", options || { year: "numeric", month: "short", day: "numeric" });
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleString("en-IN", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function calculateEMI(P: number, R: number, N: number): number {
  const r = R / 12 / 100;
  return Math.round((P * r * Math.pow(1 + r, N)) / (Math.pow(1 + r, N) - 1));
}

export function getInitials(name: string): string {
  return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function getDaysRemaining(date: Date | string): number {
  const diff = new Date(date).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function timeAgo(date: Date | string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60); if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60); if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24); if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30); return `${months}mo ago`;
}

export function getMembershipBenefits(level: string): string[] {
  const benefits: Record<string, string[]> = {
    Silver: ["₹100 signup bonus", "1x referral rewards", "Basic support"],
    Gold: ["₹500 signup bonus", "1.5x referral rewards", "Priority support", "5% reward discount"],
    Diamond: ["₹2,000 signup bonus", "2x referral rewards", "VIP support", "10% reward discount", "Quarterly bonus"],
    Elite: ["₹5,000 signup bonus", "3x referral rewards", "24/7 dedicated support", "15% reward discount", "Monthly bonus", "Exclusive events"],
  };
  return benefits[level] || benefits.Silver;
}
