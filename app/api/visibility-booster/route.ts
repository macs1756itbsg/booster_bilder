import { Icountry, Igap, Ilanguage } from "@/app/page";
import { NextRequest, NextResponse } from "next/server";
import { getTemplatesByAi } from "./ai";
import { butchGettingTemplates } from "./batching";
import { reproductionTemplates } from "./reproduction";

export interface Ibody {
  language: Ilanguage[];
  gap: Igap[];
  countries: Icountry[];
  domain: string;
  serviceSector: string;
  countTemplates: number;
}

export interface Itemplate {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  slug: string;
}

export interface IextendedTemplates extends Itemplate {
  publicationDate: Date;
}

// POST /api/visibility-booster
export async function POST(req: NextRequest) {
  try {
    const body: Ibody = await req.json();

    const { countTemplates, countries, gap } = body;

    let templates: Itemplate[] = [];

    if (Number(countTemplates) > 10) {
      templates = await butchGettingTemplates(body);
    } else {
      templates = await getTemplatesByAi(body);
    }

    const extendedTemplates = reproductionTemplates(
      templates,
      countries,
      gap[0].value
    );

    return NextResponse.json({ success: true, data: extendedTemplates });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
