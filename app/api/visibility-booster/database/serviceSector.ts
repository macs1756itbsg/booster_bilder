import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getServiceSector = async (
  domainId: number,
  serviceSector: string
) => {
  let domain = await prisma.serviceSector.findFirst({
    where: { name: { equals: serviceSector }, domainId: { equals: domainId } },
  });

  if (domain) return domain;

  domain = await prisma.serviceSector.create({
    data: { name: serviceSector, domainId },
  });

  return domain;
};
