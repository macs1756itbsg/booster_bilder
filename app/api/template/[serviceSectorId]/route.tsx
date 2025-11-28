import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ serviceSectorId: string }> }
) {
  const { serviceSectorId } = await params;

  const templates = await prisma.template.findMany({
    where: { serviceSectorId: Number(serviceSectorId) },
    orderBy: {
      publicationDate: "asc",
    },
  });

  return NextResponse.json(templates);
}
