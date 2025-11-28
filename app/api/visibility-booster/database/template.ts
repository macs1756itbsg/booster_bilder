import { PrismaClient } from "@prisma/client";
import { IextendedTemplates } from "../route";

const prisma = new PrismaClient();

export const createTemplate = async (
  extendedTemplates: IextendedTemplates[],
  serviceSectorId: number
) => {
  const promises = extendedTemplates.map((template) =>
    prisma.template.create({
      data: { ...template, serviceSectorId },
    })
  );

  const templates = await Promise.all(promises);

  return templates;
};
