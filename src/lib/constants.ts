export const COMPANY = {
  name: "RRR Enterprises",
  tagline: "Refer • Reward • Repeat",
  description: "India's premier referral and rewards platform. Connect, earn, and grow with our comprehensive ecosystem of financial, insurance, property, and legal services.",
  email: "support@rrrnexus.com",
  phone: "+91 1800-123-4567",
  address: "703, RRR Enterprises Tower, BKC, Mumbai - 400051, Maharashtra, India",
  social: {
    facebook: "https://facebook.com/rrrnexus", twitter: "https://twitter.com/rrrnexus", instagram: "https://instagram.com/rrrnexus", linkedin: "https://linkedin.com/company/rrrnexus", youtube: "https://youtube.com/@rrrnexus",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/", icon: "Home", color: "from-violet-500 to-indigo-500" },
  { label: "Services", href: "/services", icon: "Briefcase", color: "from-blue-500 to-cyan-500" },
  { label: "Legal", href: "/legal", icon: "Scale", color: "from-amber-500 to-orange-500" },
  { label: "Rewards", href: "/rewards", icon: "Gift", color: "from-emerald-500 to-teal-500" },
  { label: "About", href: "/about", icon: "Info", color: "from-pink-500 to-rose-500" },
  { label: "Contact", href: "/contact", icon: "Mail", color: "from-purple-500 to-violet-500" },
];

export const SERVICES = [
  { id: "finance", title: "Financial Services", description: "Personal loans, home loans, business financing with lowest interest rates and quick approval.", icon: "IndianRupee", href: "/contact?service=finance", color: "from-emerald-500 to-teal-600", features: ["Personal Loan", "Home Loan", "Business Loan", "Education Loan"] },
  { id: "insurance", title: "Insurance", description: "Comprehensive insurance plans for health, life, vehicle, travel, and property.", icon: "Shield", href: "/contact?service=insurance", color: "from-blue-500 to-indigo-600", features: ["Health Insurance", "Life Insurance", "Vehicle Insurance", "Travel Insurance"] },
  { id: "property", title: "Real Estate", description: "Premium properties for sale and rent across prime locations in India.", icon: "Building2", href: "/contact?service=property", color: "from-rose-500 to-pink-600", features: ["Apartments", "Villas", "Plots", "Commercial"] },
  { id: "legal", title: "Legal Services", description: "Expert legal consultation and documentation services for all your needs.", icon: "Scale", href: "/legal", color: "from-amber-500 to-orange-600", features: ["Corporate Legal", "Property Documentation", "Family Law", "Tax Planning"] },
  { id: "referral", title: "Referral Program", description: "Earn unlimited rewards by referring friends and family to RRR Enterprises.", icon: "Users", href: "/referral", color: "from-violet-500 to-purple-600", features: ["Earn ₹1,000/Referral", "Multiplier Campaigns", "Instant Payout", "Lifetime Tracking"] },
  { id: "rewards", title: "Rewards Catalog", description: "Redeem your points for gift cards, electronics, travel vouchers and more.", icon: "Gift", href: "/rewards", color: "from-cyan-500 to-sky-600", features: ["Movie Tickets", "Shopping Vouchers", "Travel Deals", "Electronics"] },
];

export const STATS = [
  { value: "50,000+", label: "Active Users", icon: "Users" }, { value: "₹2 Cr+", label: "Rewards Distributed", icon: "IndianRupee" },
  { value: "1,00,000+", label: "Referrals Made", icon: "Link" }, { value: "5,000+", label: "Properties Listed", icon: "Building2" },
  { value: "10,000+", label: "Loans Approved", icon: "Landmark" }, { value: "99.9%", label: "Uptime", icon: "CheckCircle" },
];

export const TESTIMONIALS = [
  { id: "1", name: "Priya Sharma", role: "Business Owner", content: "RRR Enterprises transformed how I manage referrals. The dashboard is incredible and the rewards are real!", rating: 5, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
  { id: "2", name: "Rahul Verma", role: "Software Engineer", content: "Earned over ₹15,000 through referrals in just two months. Highly recommended platform!", rating: 5, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
  { id: "3", name: "Ananya Patel", role: "Freelancer", content: "The loan process was seamless. Got approval within 24 hours. Fantastic service!", rating: 5, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" },
  { id: "4", name: "Vikram Singh", role: "Real Estate Agent", content: "The property listing helped me close 3 deals in the first week. Excellent platform for agents.", rating: 5, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" },
];

export const FAQS = [
  { id: "1", question: "How does the referral program work?", answer: "Share your unique referral code with friends. When they sign up and complete verification, you earn rewards. Track everything from your dashboard.", category: "Referral" },
  { id: "2", question: "How do I redeem rewards?", answer: "Browse the Rewards catalog, choose a product, and click 'Redeem'. Your points will be deducted and the redemption processed within 24-48 hours.", category: "Rewards" },
  { id: "3", question: "What is the minimum withdrawal?", answer: "The minimum withdrawal amount is ₹500. Withdrawals are processed within 3-5 business days to your linked bank account.", category: "Wallet" },
  { id: "4", question: "How to apply for a loan?", answer: "Navigate to Finance section, choose a loan product, fill the application, and submit. Our team reviews and gets back within 24 hours.", category: "Finance" },
  { id: "5", question: "How to contact support?", answer: "Create a support ticket from the Support section, email support@rrrnexus.com, or call 1800-123-4567.", category: "Support" },
  { id: "6", question: "Is my data secure?", answer: "Yes, we use 256-bit encryption, secure servers, and never share your data with third parties without consent.", category: "Security" },
  { id: "7", question: "Can I track my referrals?", answer: "Your dashboard shows real-time status of every referral - from pending to rewarded. You'll also get email notifications.", category: "Referral" },
  { id: "8", question: "What are membership levels?", answer: "Silver (₹0), Gold (₹10K), Diamond (₹50K), Elite (₹2L). Higher levels unlock better rewards, multipliers, and exclusive benefits.", category: "Membership" },
];
