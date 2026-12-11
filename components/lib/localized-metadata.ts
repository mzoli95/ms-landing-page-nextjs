import type { Metadata } from "next";
import { getLangFromCookies } from "./i18n";
import { pageMetadata } from "./metadata";

const english: Record<string, [string, string]> = {
  "/services/ceges-it": [
    "Monthly business IT support",
    "Monthly plans with 4, 6 or 10 hours for scheduled remote support and maintenance of agreed systems.",
  ],
  "/services/ai-automatizalas": [
    "AI, automation and integrations",
    "Excel automation, document processing, integrations and source-grounded document assistants for businesses.",
  ],
  "/services/fejlesztes": [
    "Websites and custom software",
    "Websites, online shops and custom business applications in Ságvár and the Siófok area and remotely across Hungary.",
  ],
  "/gyik": [
    "Frequently asked questions",
    "Answers about pricing, on-site visits, software development and monthly IT support.",
  ],
  "/": [
    "IT support, web development and automation in Ságvár and Siófok",
    "PC repairs, software development and automation in Ságvár and the Siófok area. Visits from HUF 4,900 and nationwide remote support at HUF 5,000 for the first 30 minutes.",
  ],
  "/about": [
    "About me",
    "Meet Zoli, the developer behind Molnár Systems. Custom software, systems integration, automation and practical PC support for businesses and individuals.",
  ],
  "/contact": [
    "Contact",
    "Get in touch about custom software, websites, Excel automation, reports or PC support. For individuals and businesses in Ságvár and the Siófok area, with remote support across Hungary.",
  ],
  "/pricing": [
    "Prices",
    "Starting fees for custom development, websites, automation and PC services. Remote help and basic diagnostics from HUF 5,000, with the scope agreed in advance.",
  ],
  "/portfolio": [
    "Portfolio – ToyZumi and custom applications",
    "ToyZumi, Inventory, Documents, Menutivo and Mancs Műhely: independent projects with screenshots, technologies, development contributions and technical challenges.",
  ],
  "/portfolio/demok": [
    "Demo apps – bookings, documents and inventory",
    "Eight customisable demos: bookings, estimates, document approvals, roadside assistance and Windows inventory management. Problems, solutions and screenshots.",
  ],
  "/portfolio/toyzumi": [
    "ToyZumi – custom commerce and operations platform",
    "ToyZumi case study: a collector webshop with inventory, order processing, support, loyalty, CMS and marketing automation. Explore the staging demo and documented development snapshot.",
  ],
  "/services": [
    "Software development and PC services",
    "Custom software, websites, Excel automation, reports, PC builds, upgrades and diagnostics for individuals and businesses. Find the service that fits your needs.",
  ],
  "/services/pc-hardver": [
    "PC builds, upgrades and diagnostics in Ságvár and the Siófok area",
    "PC building, RAM and SSD upgrades, and diagnostics in Ságvár and the Siófok area. On-site within 60 km of Siófok by road. Remote support at HUF 5,000 for the first 30 minutes.",
  ],
  "/siofok-informatika": [
    "IT support and software development in Ságvár and the Siófok area",
    "Software development, automation and PC support in Ságvár and the Siófok area. On-site within 60 km of Siófok by road and remote support across Hungary.",
  ],
  "/usecases": [
    "Common problems and practical solutions",
    "Explore demand planning, restaurant ordering, computer troubleshooting and appointment booking, with practical steps and links to the projects behind them.",
  ],
};

/** Preserve the default Hungarian metadata; localise the selected English view. */
export async function localizedMetadata(
  original: Metadata,
  path: string,
): Promise<Metadata> {
  if ((await getLangFromCookies()) !== "en") return original;
  const entry = english[path];
  if (!entry) throw new Error(`Missing English metadata: ${path}`);
  const image =
    path === "/portfolio/toyzumi"
      ? "/portfolio/toyzumi/00-portfolio-cover.png"
      : undefined;
  return {
    ...original,
    ...pageMetadata(entry[0], entry[1], path, image, "en"),
    keywords: undefined,
  };
}
