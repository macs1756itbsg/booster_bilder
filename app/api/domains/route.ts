import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const domains = await prisma.domain.findMany({
      include: { serviceSectors: true },
      orderBy: { createdAt: "asc" },
    });
    return NextResponse.json(domains);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
