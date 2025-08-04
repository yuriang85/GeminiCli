import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { walletAddress } = await request.json();

    if (!walletAddress) {
      return NextResponse.json(
        { error: "Wallet address is required" },
        { status: 400 }
      );
    }

    // Find user by wallet address, or create if it doesn't exist
    const user = await prisma.user.upsert({
      where: { walletAddress },
      update: {}, // No updates needed if user exists
      create: { walletAddress },
    });

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.error("Error in user upsert:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
