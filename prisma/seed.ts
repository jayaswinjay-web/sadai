import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Admin user
  const admin = await prisma.user.upsert({
    where: { email: "admin@rrrnexus.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@rrrnexus.com",
      password: "admin123",
      role: "super_admin",
      status: "active",
      verified: true,
      referralCode: "RRRADMIN",
      referralId: "RF10001",
      walletBalance: 100000,
      rewardPoints: 50000,
      membership: "Elite",
    },
  });

  // Test users
  const users = [
    { name: "Priya Sharma", email: "priya@example.com", password: "pass123", referralCode: "RRRPRIYA", referralId: "RF10002" },
    { name: "Rahul Verma", email: "rahul@example.com", password: "pass123", referralCode: "RRRRAHUL", referralId: "RF10003" },
    { name: "Ananya Patel", email: "ananya@example.com", password: "pass123", referralCode: "RRRANANYA", referralId: "RF10004" },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: { ...u, role: "user", status: "active", verified: true, membership: "Silver", walletBalance: 500, rewardPoints: 250 },
    });
  }

  // Services
  const services = [
    { title: "Financial Services", description: "Personal loans, home loans, business financing with lowest interest rates.", icon: "IndianRupee", href: "/finance", color: "from-emerald-500 to-teal-600", features: JSON.stringify(["Personal Loan", "Home Loan", "Business Loan", "Education Loan"]), sortOrder: 1 },
    { title: "Insurance", description: "Comprehensive insurance plans for health, life, vehicle, travel.", icon: "Shield", href: "/insurance", color: "from-blue-500 to-indigo-600", features: JSON.stringify(["Health Insurance", "Life Insurance", "Vehicle Insurance", "Travel Insurance"]), sortOrder: 2 },
    { title: "Real Estate", description: "Premium properties for sale and rent across prime locations.", icon: "Building2", href: "/properties", color: "from-rose-500 to-pink-600", features: JSON.stringify(["Apartments", "Villas", "Plots", "Commercial"]), sortOrder: 3 },
    { title: "Legal Services", description: "Expert legal consultation and documentation services.", icon: "Scale", href: "/legal", color: "from-amber-500 to-orange-600", features: JSON.stringify(["Corporate Legal", "Property Documentation", "Family Law", "Tax Planning"]), sortOrder: 4 },
    { title: "Referral Program", description: "Earn unlimited rewards by referring friends and family.", icon: "Users", href: "/referral", color: "from-violet-500 to-purple-600", features: JSON.stringify(["Earn ₹1,000/Referral", "Multiplier Campaigns", "Instant Payout", "Lifetime Tracking"]), sortOrder: 5 },
    { title: "Rewards Catalog", description: "Redeem your points for gift cards, electronics, travel vouchers.", icon: "Gift", href: "/rewards", color: "from-cyan-500 to-sky-600", features: JSON.stringify(["Movie Tickets", "Shopping Vouchers", "Travel Deals", "Electronics"]), sortOrder: 6 },
  ];

  for (const s of services) {
    await prisma.service.upsert({ where: { id: s.title }, update: {}, create: { id: s.title, ...s } });
  }

  // FAQs
  const faqs = [
    { question: "How does the referral program work?", answer: "Share your unique referral code with friends. When they sign up and complete verification, you earn rewards.", category: "Referral" },
    { question: "How do I redeem rewards?", answer: "Browse the Rewards catalog, choose a product, and click Redeem. Processing takes 24-48 hours.", category: "Rewards" },
    { question: "What is the minimum withdrawal?", answer: "The minimum withdrawal amount is ₹500. Withdrawals are processed within 3-5 business days.", category: "Wallet" },
    { question: "How to apply for a loan?", answer: "Navigate to Finance section, choose a loan product, fill the application, and submit.", category: "Finance" },
    { question: "Is my data secure?", answer: "Yes, we use 256-bit encryption, secure servers, and never share your data without consent.", category: "Security" },
  ];

  for (const f of faqs) {
    await prisma.fAQ.create({ data: f });
  }

  // Settings
  const settings = [
    { key: "site_name", value: "RRR Nexus", group: "general" },
    { key: "site_tagline", value: "Refer • Reward • Repeat", group: "general" },
    { key: "site_email", value: "support@rrrnexus.com", group: "contact" },
    { key: "site_phone", value: "+91 1800-123-4567", group: "contact" },
    { key: "referral_reward", value: "1000", group: "rewards" },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({ where: { key: s.key }, update: {}, create: s });
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
