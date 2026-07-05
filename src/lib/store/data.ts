import type { Referral, WalletTransaction, Reward, RewardRedemption, LoanProduct, LoanApplication, InsuranceProduct, InsuranceApplication, Property, LegalService, LegalRequest, Notification, Document, Achievement, DailyReward, SpinWheelPrize, ReferralCampaign, Announcement, Banner, ActivityLog, PropertyEnquiry, DashboardStats, AdminStats } from "@/types";

export const MOCK_USER = { id: "u1", name: "Test User", email: "user@rrrnexus.com", phone: "+91 98765 43210", role: "user" as const, status: "active" as const, verified: true, referralCode: "RRRTEST01", referralId: "RF001", totalReferrals: 15, totalEarnings: 12500, walletBalance: 8450, rewardPoints: 3250, membership: "Gold" as const, twoFactorEnabled: false, createdAt: new Date("2024-06-15") };

export const MOCK_ADMIN = { id: "a1", name: "Super Admin", email: "admin@rrrnexus.com", role: "admin" as const, status: "active" as const, verified: true, referralCode: "RRRADMIN", referralId: "RF000", totalReferrals: 0, totalEarnings: 0, walletBalance: 100000, rewardPoints: 50000, membership: "Elite" as const, createdAt: new Date("2024-01-01") };

export const MOCK_REFERRALS: Referral[] = [
  { id: "r1", code: "RRRABC01", referrerId: "u1", referrerName: "Test User", refereeName: "Amit Kumar", refereeEmail: "amit@email.com", status: "rewarded", rewardAmount: 1000, createdAt: new Date("2025-06-01") },
  { id: "r2", code: "RRRABC02", referrerId: "u1", referrerName: "Test User", refereeName: "Neha Gupta", status: "approved", rewardAmount: 1000, createdAt: new Date("2025-06-05") },
  { id: "r3", code: "RRRABC03", referrerId: "u1", referrerName: "Test User", refereeName: "Rajesh Singh", refereeEmail: "rajesh@email.com", status: "verified", rewardAmount: 0, createdAt: new Date("2025-06-10") },
  { id: "r4", code: "RRRABC04", referrerId: "u1", referrerName: "Test User", refereeName: "Priya Sharma", status: "registered", rewardAmount: 0, createdAt: new Date("2025-06-12") },
  { id: "r5", code: "RRRABC05", referrerId: "u1", referrerName: "Test User", refereeName: "Vikram Patel", status: "pending", rewardAmount: 0, createdAt: new Date("2025-06-14") },
  { id: "r6", code: "RRRABC06", referrerId: "u1", referrerName: "Test User", refereeName: "Sneha Reddy", refereeEmail: "sneha@email.com", status: "rewarded", rewardAmount: 1000, createdAt: new Date("2025-05-20") },
  { id: "r7", code: "RRRABC07", referrerId: "u1", referrerName: "Test User", refereeName: "Arun Verma", status: "rejected", rewardAmount: 0, createdAt: new Date("2025-06-08") },
  { id: "r8", code: "RRRABC08", referrerId: "u1", referrerName: "Test User", refereeName: "Divya Joshi", status: "rewarded", rewardAmount: 1000, createdAt: new Date("2025-04-15") },
];

export const MOCK_TRANSACTIONS: WalletTransaction[] = [
  { id: "t1", userId: "u1", type: "credit", category: "referral_reward", amount: 1000, balance: 8450, description: "Referral reward - Amit Kumar", referenceId: "r1", createdAt: new Date("2025-06-01") },
  { id: "t2", userId: "u1", type: "credit", category: "signup_bonus", amount: 500, balance: 7450, description: "Welcome bonus", createdAt: new Date("2025-05-01") },
  { id: "t3", userId: "u1", type: "credit", category: "daily_reward", amount: 50, balance: 6950, description: "Daily login reward - Day 3", createdAt: new Date("2025-06-13") },
  { id: "t4", userId: "u1", type: "debit", category: "reward_redemption", amount: 2000, balance: 6900, description: "Redeemed Amazon Gift Card", referenceId: "rd1", createdAt: new Date("2025-05-28") },
  { id: "t5", userId: "u1", type: "credit", category: "commission", amount: 750, balance: 8900, description: "Tier commission - Gold level", createdAt: new Date("2025-05-25") },
  { id: "t6", userId: "u1", type: "credit", category: "referral_reward", amount: 1000, balance: 8150, description: "Referral reward - Sneha Reddy", referenceId: "r6", createdAt: new Date("2025-05-20") },
];

export const MOCK_REWARDS: Reward[] = [
  { id: "p1", name: "Amazon Gift Card ₹500", category: "Gift Cards", points: 5000, price: 500, stock: 100, active: true },
  { id: "p2", name: "Flipkart Gift Card ₹1000", category: "Gift Cards", points: 9500, price: 1000, stock: 80, active: true },
  { id: "p3", name: "Movie Ticket - PVR", category: "Movies", points: 3000, price: 300, stock: 200, active: true },
  { id: "p4", name: "Swiggy Food Voucher ₹200", category: "Food", points: 2000, price: 200, stock: 150, active: true },
  { id: "p5", name: "Zomato Dining Voucher ₹500", category: "Dining", points: 4500, price: 500, stock: 100, active: true },
  { id: "p6", name: "Myntra Fashion Voucher ₹1000", category: "Fashion", points: 9000, price: 1000, stock: 75, active: true },
  { id: "p7", name: "MakeMyTrip Travel Voucher ₹2000", category: "Travel", points: 18000, price: 2000, stock: 50, active: true },
  { id: "p8", name: "Amazon Echo Dot", category: "Electronics", points: 25000, price: 4499, stock: 30, active: true },
  { id: "p9", name: "Netflix 3-Month Subscription", category: "Movies", points: 8000, price: 599, stock: 100, active: true },
  { id: "p10", name: "Petrol Voucher ₹500", category: "Gift Cards", points: 4800, price: 500, stock: 150, active: true },
  { id: "p11", name: "iPhone 16 Pro Max", category: "Electronics", points: 85000, price: 159900, stock: 5, active: true },
  { id: "p12", name: "MacBook Air M4", category: "Electronics", points: 120000, price: 99999, stock: 3, active: true },
];

export const MOCK_REDEMPTIONS: RewardRedemption[] = [
  { id: "rd1", userId: "u1", userName: "Test User", productId: "p1", productName: "Amazon Gift Card ₹500", points: 5000, status: "approved", createdAt: new Date("2025-05-28") },
  { id: "rd2", userId: "u1", userName: "Test User", productId: "p3", productName: "Movie Ticket - PVR", points: 3000, status: "delivered", deliveredAt: new Date("2025-05-20"), createdAt: new Date("2025-05-18") },
  { id: "rd3", userId: "u2", userName: "Amit Kumar", productId: "p4", productName: "Swiggy Food Voucher", points: 2000, status: "pending", address: "Mumbai", createdAt: new Date("2025-06-15") },
];

export const MOCK_PRODUCTS = [
  { id: "lp1", name: "Personal Loan", description: "Flexible personal loan for any need", interestRate: 10.5, maxAmount: 500000, minAmount: 10000, maxTenure: 60, processingFee: 1.5, active: true },
  { id: "lp2", name: "Home Loan", description: "Dream home financing at low rates", interestRate: 6.5, maxAmount: 5000000, minAmount: 100000, maxTenure: 240, processingFee: 0.5, active: true },
  { id: "lp3", name: "Business Loan", description: "Grow your business with our support", interestRate: 12.0, maxAmount: 2000000, minAmount: 50000, maxTenure: 120, processingFee: 2.0, active: true },
  { id: "lp4", name: "Education Loan", description: "Invest in your future", interestRate: 8.5, maxAmount: 1000000, minAmount: 25000, maxTenure: 60, processingFee: 1.0, active: true },
  { id: "lp5", name: "Vehicle Loan", description: "Drive your dream car today", interestRate: 7.5, maxAmount: 2000000, minAmount: 50000, maxTenure: 84, processingFee: 1.0, active: true },
] as LoanProduct[];

export const MOCK_LOANS: LoanApplication[] = [
  { id: "la1", userId: "u1", userName: "Test User", productId: "lp1", productName: "Personal Loan", amount: 250000, tenure: 36, purpose: "Home renovation", status: "approved", approvedAt: new Date("2025-05-15"), disbursedAt: new Date("2025-05-18"), createdAt: new Date("2025-05-10") },
  { id: "la2", userId: "u1", userName: "Test User", productId: "lp3", productName: "Business Loan", amount: 500000, tenure: 60, purpose: "Business expansion", status: "under_review", createdAt: new Date("2025-06-10") },
];

export const MOCK_INSURANCE_PRODUCTS: InsuranceProduct[] = [
  { id: "ip1", name: "Health Insurance Gold", description: "Comprehensive health coverage", category: "health", premium: 15000, coverage: 500000, tenure: 12, active: true },
  { id: "ip2", name: "Life Insurance Secure", description: "Secure your family's future", category: "life", premium: 25000, coverage: 1000000, tenure: 12, active: true },
  { id: "ip3", name: "Vehicle Insurance", description: "Protect your vehicle", category: "vehicle", premium: 8000, coverage: 200000, tenure: 12, active: true },
  { id: "ip4", name: "Travel Insurance", description: "Worry-free travel", category: "travel", premium: 3000, coverage: 500000, tenure: 1, active: true },
  { id: "ip5", name: "Property Insurance", description: "Safeguard your property", category: "property", premium: 12000, coverage: 1000000, tenure: 12, active: true },
  { id: "ip6", name: "Business Insurance", description: "Comprehensive business protection", category: "business", premium: 50000, coverage: 5000000, tenure: 12, active: true },
];

export const MOCK_INSURANCE: InsuranceApplication[] = [
  { id: "ia1", userId: "u1", userName: "Test User", productId: "ip1", productName: "Health Insurance Gold", premium: 15000, coverage: 500000, status: "active", startDate: new Date("2025-01-01"), endDate: new Date("2026-01-01"), createdAt: new Date("2024-12-15") },
  { id: "ia2", userId: "u1", userName: "Test User", productId: "ip3", productName: "Vehicle Insurance", premium: 8000, coverage: 200000, status: "under_review", createdAt: new Date("2025-06-12") },
];

export const MOCK_PROPERTIES: Property[] = [
  { id: "pr1", title: "Luxury 3BHK Apartment in Bandra", description: "Premium sea-facing apartment with modern amenities in the heart of Bandra.", category: "Apartment", type: "apartment", status: "active", price: 25000000, area: 1500, bedrooms: 3, bathrooms: 2, location: "Bandra West, Mumbai", city: "Mumbai", state: "Maharashtra", images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"], amenities: ["Swimming Pool", "Gym", "Parking", "Security", "Power Backup"], createdAt: new Date("2025-01-15") },
  { id: "pr2", title: "4BHK Villa in Whitefield", description: "Spacious villa with garden and pool in Bangalore's tech hub.", category: "Villa", type: "villa", status: "active", price: 45000000, area: 3500, bedrooms: 4, bathrooms: 4, location: "Whitefield, Bangalore", city: "Bangalore", state: "Karnataka", images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"], amenities: ["Private Pool", "Garden", "Home Theatre", "Parking"], createdAt: new Date("2025-02-20") },
  { id: "pr3", title: "Commercial Office in MG Road", description: "Prime office space in Bangalore's commercial hub.", category: "Office", type: "office", status: "active", price: 80000000, area: 2500, bedrooms: 0, bathrooms: 3, location: "MG Road, Bangalore", city: "Bangalore", state: "Karnataka", images: ["https://images.unsplash.com/photo-1497366216548-37526070297c?w=800"], amenities: ["24/7 Security", "Power Backup", "Parking", "Cafeteria"], createdAt: new Date("2025-03-10") },
  { id: "pr4", title: "Residential Plot in Hinjewadi", description: "Corner plot in Pune's IT hub, perfect for building your dream home.", category: "Plot", type: "plot", status: "active", price: 7500000, area: 1200, location: "Hinjewadi, Pune", city: "Pune", state: "Maharashtra", images: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"], amenities: ["Water Connection", "Electricity", "Road Access"], createdAt: new Date("2025-04-05") },
  { id: "pr5", title: "2BHK Apartment in Electronic City", description: "Affordable apartment near IT parks with excellent connectivity.", category: "Apartment", type: "apartment", status: "sold", price: 8500000, area: 1000, bedrooms: 2, bathrooms: 2, location: "Electronic City, Bangalore", city: "Bangalore", state: "Karnataka", images: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"], amenities: ["Gym", "Children's Play Area", "Parking"], createdAt: new Date("2025-01-20") },
  { id: "pr6", title: "Retail Shop in Phoenix Marketcity", description: "High-footfall retail space in one of Bangalore's largest malls.", category: "Shop", type: "shop", status: "active", price: 12000000, area: 500, location: "Phoenix Marketcity, Bangalore", city: "Bangalore", state: "Karnataka", images: ["https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"], amenities: ["AC", "Security", "Parking"], createdAt: new Date("2025-05-01") },
];

export const MOCK_ENQUIRIES: PropertyEnquiry[] = [
  { id: "e1", propertyId: "pr1", name: "Rahul Mehta", email: "rahul@email.com", phone: "+91 98765 43210", message: "Interested in visiting the property this weekend.", createdAt: new Date("2025-06-10") },
  { id: "e2", propertyId: "pr2", name: "Priya Nair", email: "priya@email.com", message: "Is the villa available for immediate possession?", createdAt: new Date("2025-06-12") },
];

export const MOCK_LEGAL_SERVICES: LegalService[] = [
  { id: "ls1", name: "Corporate Legal Advisory", description: "Legal advice for businesses", category: "corporate", fee: 5000, active: true },
  { id: "ls2", name: "Property Documentation", description: "Property registration and verification", category: "property", fee: 3000, active: true },
  { id: "ls3", name: "Family Law Consultation", description: "Legal support for family matters", category: "family", fee: 2000, active: true },
  { id: "ls4", name: "Tax Planning & Compliance", description: "Tax advisory and filing", category: "tax", fee: 4000, active: true },
  { id: "ls5", name: "Criminal Defense", description: "Legal defense in criminal cases", category: "criminal", fee: 10000, active: true },
  { id: "ls6", name: "Contract Drafting", description: "Legal contract preparation", category: "corporate", fee: 3500, active: true },
];

export const MOCK_LEGAL: LegalRequest[] = [
  { id: "lr1", userId: "u1", userName: "Test User", serviceName: "Property Documentation", title: "Property registration for new flat", description: "Need assistance with registration of new flat in Bangalore.", status: "in_progress", priority: "high", assignedTo: "Adv. Sharma", createdAt: new Date("2025-06-05") },
  { id: "lr2", userId: "u1", userName: "Test User", serviceName: "Tax Planning", title: "Income tax filing for FY 2025-26", status: "open", priority: "medium", createdAt: new Date("2025-06-15") },
];

export const MOCK_DASHBOARD: DashboardStats = {
  totalReferrals: 15, pendingReferrals: 1, approvedReferrals: 3, rewardedReferrals: 3, totalEarnings: 12500, walletBalance: 8450, rewardPoints: 3250, membership: "Gold",
};

export const MOCK_ADMIN_STATS: AdminStats = {
  totalUsers: 15423, activeUsers: 12890, totalAgents: 234, totalAdmins: 12, totalReferrals: 89234, totalRedemptions: 12345, totalLoans: 4567, totalInsurance: 6789, totalProperties: 3456, totalRevenue: 56789000, newUsersThisMonth: 1234, monthlyRevenue: 2890000,
};

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  { id: "a1", name: "First Referral", description: "Refer your first friend", icon: "🎯", category: "referral", points: 100, requirement: 1 },
  { id: "a2", name: "Bronze Referrer", description: "Refer 5 friends", icon: "🥉", category: "referral", points: 500, requirement: 5 },
  { id: "a3", name: "Silver Referrer", description: "Refer 10 friends", icon: "🥈", category: "referral", points: 1000, requirement: 10 },
  { id: "a4", name: "Gold Referrer", description: "Refer 25 friends", icon: "🥇", category: "referral", points: 2500, requirement: 25 },
  { id: "a5", name: "Diamond Referrer", description: "Refer 50 friends", icon: "💎", category: "referral", points: 5000, requirement: 50 },
  { id: "a6", name: "Elite Referrer", description: "Refer 100 friends", icon: "👑", category: "referral", points: 10000, requirement: 100 },
  { id: "a7", name: "Early Adopter", description: "Join within first month", icon: "🌅", category: "milestone", points: 200, requirement: 1 },
  { id: "a8", name: "Reward Collector", description: "Redeem 5 rewards", icon: "🎁", category: "reward", points: 1000, requirement: 5 },
];

export const MOCK_USER_ACHIEVEMENTS = [
  { achievement: MOCK_ACHIEVEMENTS[0], progress: 1, unlocked: true, unlockedAt: new Date("2025-05-01") },
  { achievement: MOCK_ACHIEVEMENTS[1], progress: 5, unlocked: true, unlockedAt: new Date("2025-05-15") },
  { achievement: MOCK_ACHIEVEMENTS[2], progress: 10, unlocked: true, unlockedAt: new Date("2025-06-01") },
  { achievement: MOCK_ACHIEVEMENTS[3], progress: 15, unlocked: false },
  { achievement: MOCK_ACHIEVEMENTS[6], progress: 1, unlocked: true, unlockedAt: new Date("2025-05-01") },
  { achievement: MOCK_ACHIEVEMENTS[7], progress: 2, unlocked: false },
];

export const MOCK_DAILY_REWARDS: DailyReward[] = [
  { day: 1, points: 10, bonus: false, claimed: true },
  { day: 2, points: 20, bonus: false, claimed: true },
  { day: 3, points: 30, bonus: false, claimed: true },
  { day: 4, points: 40, bonus: false, claimed: false },
  { day: 5, points: 50, bonus: false, claimed: false },
  { day: 6, points: 60, bonus: false, claimed: false },
  { day: 7, points: 100, bonus: true, claimed: false },
];

export const MOCK_SPIN_PRIZES: SpinWheelPrize[] = [
  { label: "50 Points", points: 50, color: "#10B981", probability: 0.25 },
  { label: "100 Points", points: 100, color: "#3B82F6", probability: 0.2 },
  { label: "200 Points", points: 200, color: "#8B5CF6", probability: 0.15 },
  { label: "500 Points", points: 500, color: "#F59E0B", probability: 0.1 },
  { label: "1000 Points", points: 1000, color: "#EF4444", probability: 0.05 },
  { label: "Try Again", points: 0, color: "#6B7280", probability: 0.25 },
];

export const MOCK_CAMPAIGNS: ReferralCampaign[] = [
  { id: "c1", name: "Summer Bonanza", description: "Double rewards on all referrals this summer!", rewardMultiplier: 2, startDate: new Date("2025-06-01"), endDate: new Date("2025-08-31"), target: 5000, achieved: 2341, active: true },
  { id: "c2", name: "Monsoon Madness", description: "Triple points on every successful referral!", rewardMultiplier: 3, startDate: new Date("2025-09-01"), endDate: new Date("2025-11-30"), target: 3000, achieved: 0, active: false },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", userId: "u1", title: "Referral Reward Earned!", message: "You earned ₹1,000 for referring Amit Kumar", type: "success", read: false, createdAt: new Date("2025-06-01") },
  { id: "n2", userId: "u1", title: "Welcome to RRR Enterprises", message: "Thank you for joining! Start referring to earn rewards.", type: "info", read: true, createdAt: new Date("2025-05-01") },
  { id: "n3", userId: "u1", title: "Level Up!", message: "Congratulations! You've reached Gold membership.", type: "success", read: false, createdAt: new Date("2025-06-05") },
  { id: "n4", userId: "u1", title: "Daily Reward Available", message: "Claim your daily login reward now!", type: "info", read: false, createdAt: new Date("2025-06-14") },
  { id: "n5", userId: "u1", title: "Referral Status Update", message: "Neha Gupta's referral has been approved.", type: "info", read: true, createdAt: new Date("2025-06-10") },
];

export const MOCK_ACTIVITIES: ActivityLog[] = [
  { id: "ac1", userId: "u1", userName: "Test User", action: "Logged in", createdAt: new Date("2025-06-14T10:30:00") },
  { id: "ac2", userId: "u2", userName: "Amit Kumar", action: "Signed up via referral", createdAt: new Date("2025-06-14T09:15:00") },
  { id: "ac3", userId: "u1", userName: "Test User", action: "Redeemed Amazon Gift Card", createdAt: new Date("2025-06-13T14:00:00") },
  { id: "ac4", userId: "u3", userName: "Priya Sharma", action: "Applied for Personal Loan", createdAt: new Date("2025-06-13T11:30:00") },
  { id: "ac5", userId: "u4", userName: "Rajesh Singh", action: "Registered as new agent", createdAt: new Date("2025-06-12T16:45:00") },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: "an1", title: "Summer Bonanza Campaign Live!", message: "Get 2x rewards on all referrals until August 31st.", type: "success", active: true, createdAt: new Date("2025-06-01") },
  { id: "an2", title: "New Loan Products Added", message: "Check out our new education and business loan products with lowest rates.", type: "info", active: true, createdAt: new Date("2025-06-10") },
  { id: "an3", title: "Scheduled Maintenance", message: "Platform will be down on June 20th from 2-4 AM IST for upgrades.", type: "warning", active: true, expiresAt: new Date("2025-06-20"), createdAt: new Date("2025-06-15") },
];

export const MOCK_BANNERS: Banner[] = [
  { id: "b1", title: "Summer Bonanza", subtitle: "2x Rewards on All Referrals", image: "/banners/summer.jpg", link: "/referral", position: "hero", active: true, sortOrder: 1 },
  { id: "b2", title: "New Loan Products", subtitle: "Education & Business Loans at 8.5%", image: "/banners/loans.jpg", link: "/finance", position: "hero", active: true, sortOrder: 2 },
  { id: "b3", title: "Gold Membership", subtitle: "Unlock 1.5x rewards", image: "/banners/gold.jpg", link: "/dashboard", position: "sidebar", active: true, sortOrder: 1 },
];

export const TOP_REFERRERS = [
  { rank: 1, name: "Ananya Sharma", referrals: 45, earnings: 45000 }, { rank: 2, name: "Rahul Kumar", referrals: 38, earnings: 38000 },
  { rank: 3, name: "Priya Patel", referrals: 32, earnings: 32000 }, { rank: 4, name: "Amit Singh", referrals: 28, earnings: 28000 },
  { rank: 5, name: "Sneha Reddy", referrals: 25, earnings: 25000 }, { rank: 6, name: "Vikram Verma", referrals: 22, earnings: 22000 },
  { rank: 7, name: "Neha Gupta", referrals: 20, earnings: 20000 }, { rank: 8, name: "Arun Joshi", referrals: 18, earnings: 18000 },
  { rank: 9, name: "Divya Nair", referrals: 15, earnings: 15000 }, { rank: 10, name: "Karan Mehta", referrals: 12, earnings: 12000 },
];

export const LEADERBOARD_MONTHLY = [
  { userId: "u10", userName: "Ananya Sharma", referrals: 12, points: 12000, rank: 1 },
  { userId: "u11", userName: "Rahul Kumar", referrals: 10, points: 10000, rank: 2 },
  { userId: "u12", userName: "Priya Patel", referrals: 8, points: 8000, rank: 3 },
  { userId: "u1", userName: "Test User", referrals: 6, points: 6000, rank: 4 },
  { userId: "u13", userName: "Amit Singh", referrals: 5, points: 5000, rank: 5 },
];

export const MOCK_DOCUMENTS: Document[] = [
  { id: "d1", userId: "u1", name: "Aadhar Card", type: "aadhar", fileUrl: "#", verified: true, verifiedAt: new Date("2025-05-10"), createdAt: new Date("2025-05-01") },
  { id: "d2", userId: "u1", name: "PAN Card", type: "pan", fileUrl: "#", verified: true, verifiedAt: new Date("2025-05-10"), createdAt: new Date("2025-05-01") },
  { id: "d3", userId: "u1", name: "Bank Statement", type: "bank_statement", fileUrl: "#", verified: false, createdAt: new Date("2025-06-01") },
];

export const MOCK_TICKETS = [
  { id: "st1", userId: "u1", subject: "Unable to redeem reward", message: "I'm getting an error when trying to redeem my points.", status: "in_progress" as const, priority: "high" as const, createdAt: new Date("2025-06-10") },
  { id: "st2", userId: "u1", subject: "Referral not tracking", message: "My friend signed up but it's not showing in my referrals.", status: "open" as const, priority: "medium" as const, createdAt: new Date("2025-06-14") },
];

export const MOCK_APPOINTMENTS = [
  { id: "ap1", userId: "u1", title: "Loan Consultation", date: new Date("2025-06-20T10:00:00"), duration: 30, status: "scheduled" as const, type: "video" as const, meetingLink: "https://meet.rrrnexus.com/loan-consult" },
];
