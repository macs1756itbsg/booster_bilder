import { getTemplatesByAi } from "../ai";
import { Ibody, Itemplate } from "../route";

export const butchGettingTemplates = async (
  body: Ibody
): Promise<Itemplate[]> => {
  const { countTemplates } = body;
  const batchSize = 10;

  const batches = Math.ceil(countTemplates / batchSize);
  let remaining = countTemplates;

  const templates = [];

  for (let i = 0; i < batches; i++) {
    const countOfTemplateInButch = Math.min(batchSize, remaining);

    const batchTemplates = await getTemplatesByAi({
      ...body,
      countTemplates: countOfTemplateInButch,
    });
    templates.push(...batchTemplates);
    remaining -= batchSize;
  }

  return templates;
};
