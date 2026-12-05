import type { MetadataRoute } from "next";
import { getCases } from "@/components/lib/cases";
import { getProjects } from "@/components/lib/projects";
import { getServices } from "@/components/lib/services";
import { site } from "@/components/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `${site.url}`;

  const routes = [
    "",
    "/portfolio",
    "/portfolio/demok",
    ...getProjects("hu").map(({ slug }) => `/portfolio/${slug}`),
    "/usecases",
    ...getCases("hu").map(({ slug }) => `/usecases/${slug}`),
    "/services",
    "/services/ai-automatizalas",
    "/services/ceges-it",
    "/services/fejlesztes",
    "/services/pc-hardver",
    ...getServices("hu").map(({ slug }) => `/services/${slug}`),
    "/siofok-informatika",
    "/pricing",
    "/gyik",
    "/about",
    "/contact",
    "/impresszum",
    "/adatkezeles",
  ];

  return routes.map((path) => ({
    url: `${baseUrl}${path}`,
  }));
}
