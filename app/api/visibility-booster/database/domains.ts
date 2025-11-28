import { PrismaClient } from "@prisma/client";
import { normalizeDomain } from "../utils";
const prisma = new PrismaClient();

export const getDomain = async (inputDomain: string) => {
  const cleanDomain = normalizeDomain(inputDomain);

  if (!cleanDomain) {
    throw new Error("Invalid domain");
  }

  // Перевірити чи існує
  let domain = await prisma.domain.findFirst({
    where: { name: { equals: cleanDomain } },
  });

  // Якщо існує → повертаємо
  if (domain) return domain;

  // Якщо ні → створюємо
  domain = await prisma.domain.create({
    data: { name: cleanDomain },
  });

  return domain;
};
