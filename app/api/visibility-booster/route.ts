import { Icountry, Igap, Ilanguage } from "@/app/page";
import { NextRequest, NextResponse } from "next/server";
import { getTemplatesByAi } from "./ai";
import { butchGettingTemplates } from "./batching";
import { reproductionTemplates } from "./reproduction";
import { getDomain } from "./database/domains";
import { getServiceSector } from "./database/serviceSector";
import { createTemplate } from "./database/template";

export interface Ibody {
  language: Ilanguage[];
  gap: Igap[];
  countries: Icountry[];
  domain: string;
  serviceSector: string;
  countTemplates: number;
  startDate: string;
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
  location: string;
  language: string;
}

// POST /api/visibility-booster
export async function POST(req: NextRequest) {
  try {
    const body: Ibody = await req.json();

    const {
      countTemplates,
      countries,
      gap,
      domain,
      serviceSector,
      language,
      startDate,
    } = body;

    let templates: Itemplate[] = [];

    if (Number(countTemplates) > 10) {
      templates = await butchGettingTemplates(body);
    } else {
      templates = await getTemplatesByAi(body);
    }

    const extendedTemplates = reproductionTemplates(
      templates,
      countries,
      gap[0].value,
      language[0].name,
      startDate
    );

    const databaseDomain = await getDomain(domain);

    const serviceSectorDataBase = await getServiceSector(
      databaseDomain.id,
      serviceSector
    );

    const createdTemplates = await createTemplate(
      extendedTemplates,
      serviceSectorDataBase.id
    );

    return NextResponse.json({ success: true, data: createdTemplates });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
