import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { name, email, password, phone, referredBy } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email, and password are required" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const referralCode = "RRR" + Math.random().toString(36).substring(2, 8).toUpperCase();
    const referralId = "RF" + Date.now();

    const user = await prisma.user.create({
      data: { name, email, password, phone, referralCode, referralId },
    });

    // Reward referrer
    if (referredBy) {
      const referrer = await prisma.user.findFirst({
        where: { OR: [{ referralId: referredBy }, { id: referredBy }] },
      });
      if (referrer && referrer.email !== email) {
        await prisma.user.update({
          where: { id: referrer.id },
          data: {
            totalReferrals: { increment: 1 },
            totalEarnings: { increment: 1000 },
            walletBalance: { increment: 1000 },
            rewardPoints: { increment: 250 },
          },
        });
        await prisma.referralReward.create({
          data: { refId: referredBy, amount: 1000 },
        });
        await prisma.referral.create({
          data: {
            code: referralCode,
            referrerId: referrer.id,
            referrerName: referrer.name,
            refereeName: name,
            refereeEmail: email,
            status: "rewarded",
            rewardAmount: 1000,
          },
        });
      }
    }

    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role, referralCode: user.referralCode, referralId: user.referralId } });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
