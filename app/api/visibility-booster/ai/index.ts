import { ChatOpenAI } from "@langchain/openai";
import { Ibody, Itemplate } from "../route";
import { HumanMessage } from "@langchain/core/messages";

function parseLLMJson(content?: string) {
  if (!content) return [];

  const cleaned = content
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (eror) {
    console.error("LLM JSON parse failed");
    console.error("RAW:", content);
    console.error("CLEANED:", cleaned);
    return [];
  }
}

export const getTemplatesByAi = async (props: Ibody): Promise<Itemplate[]> => {
  const { countTemplates, domain, language, serviceSector } = props;

  const prompt = `
Generate {{count}} visibility-booster templates in {{language}}.

Each template must be returned strictly in the following JSON array format:

[{
  "title": "",
  "description": "",
  "metaTitle": "",
  "metaDescription": "",
  "slug": ""
}]

Requirements:
- Ensure that each template reflects its specific domain, including writing style, structure, benefits, and terminology: {{specificity}}.
- Tailor all texts to match the thematic and linguistic characteristics of the provided domain: {{domain}}.
- The slug must be SEO-friendly, lowercase, hyphen-separated, and must include the city placeholder (-{{city}}).
- metaTitle must be around **65 characters**.
- metaDescription must be **70–155 characters**.
- All text must be unique, professional, and aligned with high-performance visibility strategies.
- Keep the placeholder {{city}} exactly as-is everywhere it appears, without replacing it.

Each generated item must follow this structure conceptually. The following is an example:

{
  "title": "Search Engine Advertising (SEA) - Google Ads & Bing Ads in {{city}}",
  "description": "Maximum visibility through professional search engine advertising in {{city}}. We optimize your Google Ads and Bing campaigns for best performance.",
  "metaTitle": "Search Engine Advertising | ad agents - Google Ads Agency in {{city}}",
  "metaDescription": "Professional SEA agency for Google Ads & Bing in {{city}}. Maximum performance through data-driven campaigns. Mission: best performance.",
  "slug": "search-engine-advertising-{{city}}"
}

Do NOT include any text outside the resulting JSON.
`;

  const filledPrompt = prompt
    .replace("{{count}}", countTemplates.toString())
    .replace("{{language}}", language[0].name)
    .replace("{{specificity}}", serviceSector)
    .replace("{{domain}}", domain);

  const model = new ChatOpenAI({
    model: "gpt-4o-mini",
    temperature: 1,
    apiKey: process.env.OPEN_AI_KEY,
  });

  const response = await model.invoke([new HumanMessage(filledPrompt)]);

  console.log("resp", response);

  return parseLLMJson(response?.content as string) ?? [];
};
