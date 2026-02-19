import { Icountry } from "@/app/page";
import { IextendedTemplates, Itemplate } from "../route";
import { getPublicationDates } from "../utils";

export const reproductionTemplates = (
  templates: Itemplate[],
  selectedCountries: Icountry[],
  gap: string,
  language: string,
  startDateFromFrontend: string
): IextendedTemplates[] => {
  const newTemplates: IextendedTemplates[] = [];

  function parseDateFromDDMMYYYY(value: string): Date {
    const [day, month, year] = value.split(".").map(Number);
    return new Date(year, month - 1, day);
  }

  let startDate = parseDateFromDDMMYYYY(startDateFromFrontend);

  for (const template of templates) {
    for (const country of selectedCountries) {
      // with country name

      const publicationDate = getPublicationDates(startDate, gap);
      startDate = publicationDate;

      newTemplates.push({
        description: template.description.replace("{{city}}", country.country),
        metaDescription: template.metaDescription.replace(
          "{{city}}",
          country.country
        ),
        metaTitle: template.metaTitle.replace("{{city}}", country.country),
        publicationDate,
        slug: template.slug.replace(
          "{{city}}",
          country.country_en.toLowerCase()
        ),
        title: template.title.replace("{{city}}", country.country),
        location: country.country,
        language,
      });
      // with country name

      for (const region of country.cities) {
        const publicationDate = getPublicationDates(startDate, gap);
        startDate = publicationDate;

        newTemplates.push({
          description: template.description.replace(
            "{{city}}",
            region.name_local
          ),
          metaDescription: template.metaDescription.replace(
            "{{city}}",
            region.name_local
          ),
          metaTitle: template.metaTitle.replace("{{city}}", region.name_local),
          publicationDate,
          slug: template.slug.replace(
            "{{city}}",
            region.name_en.toLocaleLowerCase()
          ),
          title: template.title.replace("{{city}}", region.name_local),
          location: region.name_en,
          language,
        });
      }
      //regions generating end
    }
  }

  return newTemplates;
};
