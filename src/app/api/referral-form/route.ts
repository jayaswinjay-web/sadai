import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { yourName, yourPhone, referralName, referralPhone, product } = await req.json();

    if (!yourName || !yourPhone || !referralName || !referralPhone || !product) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }
    if (!/^\d{10}$/.test(yourPhone) || !/^\d{10}$/.test(referralPhone)) {
      return NextResponse.json({ error: "Phone numbers must be 10 digits" }, { status: 400 });
    }

    const year = new Date().getFullYear();
    const seq = crypto.randomUUID().split("-")[0].toUpperCase();
    const referralId = `RRR-REF-${year}-${seq}`;

    await prisma.referralFormSubmission.create({
      data: { yourName, yourPhone, referralName, referralPhone, product, referralId },
    });

    return NextResponse.json({ success: true, referralId });
  } catch (err) {
    console.error("Referral form error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
