export interface User {
  id: string; name: string; email: string; phone?: string; avatar?: string;
  role: "user" | "admin" | "super_admin" | "agent";
  status: "active" | "inactive" | "suspended";
  verified: boolean; referralCode: string; referralId: string;
  totalReferrals: number; totalEarnings: number; walletBalance: number;
  rewardPoints: number; membership: MembershipLevel; createdAt: Date;
  twoFactorEnabled?: boolean; lastLoginAt?: Date; gender?: string; dob?: Date;
}

export type MembershipLevel = "Silver" | "Gold" | "Diamond" | "Elite";
export type ReferralStatus = "pending" | "registered" | "verified" | "approved" | "rewarded" | "rejected";
export type TransactionType = "credit" | "debit";
export type TransactionCategory = "referral_reward" | "signup_bonus" | "daily_reward" | "reward_redemption" | "withdrawal" | "deposit" | "commission" | "bonus" | "refund";
export type RedemptionStatus = "pending" | "approved" | "rejected" | "delivered" | "cancelled";
export type ApplicationStatus = "draft" | "submitted" | "under_review" | "approved" | "rejected" | "disbursed" | "closed" | "active";
export type PropertyStatus = "draft" | "active" | "sold" | "rented" | "inactive";
export type LegalStatus = "open" | "assigned" | "in_progress" | "resolved" | "closed";

export interface Service { id: string; title: string; description: string; icon: string; href: string; color: string; features: string[]; }
export interface Referral { id: string; code: string; referrerId: string; referrerName: string; refereeName?: string; refereeEmail?: string; refereePhone?: string; status: ReferralStatus; rewardAmount: number; campaignId?: string; createdAt: Date; }
export interface Reward { id: string; name: string; description?: string; category: string; points: number; price?: number; image?: string; stock: number; active: boolean; }
export interface RewardRedemption { id: string; userId: string; userName: string; productId: string; productName: string; points: number; status: RedemptionStatus; address?: string; notes?: string; deliveredAt?: Date; createdAt: Date; }
export interface WalletTransaction { id: string; userId: string; type: TransactionType; category: TransactionCategory; amount: number; balance: number; description?: string; referenceId?: string; createdAt: Date; }

export interface LoanProduct { id: string; name: string; description?: string; interestRate: number; maxAmount: number; minAmount: number; maxTenure: number; processingFee: number; active: boolean; }
export interface LoanApplication { id: string; userId: string; userName: string; productId: string; productName: string; amount: number; tenure: number; purpose?: string; status: ApplicationStatus; remarks?: string; approvedAt?: Date; disbursedAt?: Date; createdAt: Date; }
export interface InsuranceProduct { id: string; name: string; description?: string; category: string; premium: number; coverage: number; tenure: number; active: boolean; }
export interface InsuranceApplication { id: string; userId: string; userName: string; productId: string; productName: string; premium: number; coverage: number; status: ApplicationStatus; startDate?: Date; endDate?: Date; createdAt: Date; }

export interface Property { id: string; title: string; description?: string; category: string; type: string; status: PropertyStatus; price: number; area: number; bedrooms?: number; bathrooms?: number; location: string; city: string; state: string; images: string[]; amenities?: string[]; features?: string[]; createdAt: Date; }
export interface PropertyEnquiry { id: string; propertyId: string; name: string; email: string; phone?: string; message?: string; createdAt: Date; }
export interface LegalService { id: string; name: string; description?: string; category: string; fee?: number; active: boolean; }
export interface LegalRequest { id: string; userId: string; userName: string; serviceName?: string; title: string; description?: string; status: LegalStatus; priority: "low" | "medium" | "high" | "urgent"; remarks?: string; assignedTo?: string; resolvedAt?: Date; createdAt: Date; }

export interface Notification { id: string; userId: string; title: string; message: string; type: "info" | "success" | "warning" | "error"; read: boolean; link?: string; createdAt: Date; }
export interface Document { id: string; userId: string; name: string; type: string; fileUrl: string; verified: boolean; verifiedAt?: Date; createdAt: Date; }
export interface SupportTicket { id: string; userId: string; subject: string; message: string; status: "open" | "in_progress" | "resolved" | "closed"; priority: "low" | "medium" | "high" | "urgent"; createdAt: Date; }
export interface Appointment { id: string; userId: string; title: string; date: Date; duration: number; status: "scheduled" | "confirmed" | "cancelled" | "completed"; type: "phone" | "video" | "in_person"; meetingLink?: string; }

export interface Achievement { id: string; name: string; description?: string; icon: string; category: string; points: number; requirement: number; }
export interface UserAchievement { userId: string; achievement: Achievement; progress: number; unlocked: boolean; unlockedAt?: Date; }
export interface DailyReward { day: number; points: number; bonus: boolean; claimed: boolean; }
export interface SpinWheelPrize { label: string; points: number; color: string; probability: number; }
export interface ReferralCampaign { id: string; name: string; description?: string; rewardMultiplier: number; startDate: Date; endDate: Date; target: number; achieved: number; active: boolean; }
export interface Announcement { id: string; title: string; message: string; type: string; active: boolean; expiresAt?: Date; createdAt: Date; }
export interface Banner { id: string; title?: string; subtitle?: string; image: string; link?: string; position: string; active: boolean; sortOrder: number; }

export interface DashboardStats { totalReferrals: number; pendingReferrals: number; approvedReferrals: number; rewardedReferrals: number; totalEarnings: number; walletBalance: number; rewardPoints: number; membership: MembershipLevel; }
export interface AdminStats { totalUsers: number; activeUsers: number; totalAgents: number; totalAdmins: number; totalReferrals: number; totalRedemptions: number; totalLoans: number; totalInsurance: number; totalProperties: number; totalRevenue: number; newUsersThisMonth: number; monthlyRevenue: number; }

export interface ActivityLog { id: string; userId: string; userName: string; userAvatar?: string; action: string; entity?: string; createdAt: Date; }
export interface Setting { id: string; key: string; value: string; group: string; }
export interface LeaderboardEntry { userId: string; userName: string; referrals: number; points: number; rank: number; }

export interface FAQ { id: string; question: string; answer: string; category: string; }
export interface Testimonial { id: string; name: string; role?: string; company?: string; content: string; avatar?: string; rating: number; }
export interface Offer { id: string; title: string; description?: string; code?: string; discount?: number; active: boolean; endDate: Date; }
export interface Blog { id: string; title: string; slug: string; excerpt?: string; content: string; image?: string; author?: string; tags: string[]; published: boolean; featured: boolean; createdAt: Date; }
