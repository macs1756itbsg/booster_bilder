import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(
  request: NextRequest,
  { params }: { params: { serviceSectorId: string } }
) {
  const { serviceSectorId } = await params;

  const templates = await prisma.template.findMany({
    where: { serviceSectorId: Number(serviceSectorId) },
  });

  return NextResponse.json(templates);
}
