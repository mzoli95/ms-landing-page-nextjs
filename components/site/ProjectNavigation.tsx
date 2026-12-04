"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { Lang } from "@/components/lib/i18n";

export function ProjectNavigation({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const en = lang === "en";
  const projects = [
    { href: "/portfolio", name: en ? "All projects" : "Összes projekt" },
    { href: "/portfolio/toyzumi", name: "ToyZumi" },
    { href: "/portfolio#sagvar-project-title", name: "Ságvárért" },
    { href: "/portfolio/menutivo", name: "Menutivo" },
    { href: "/portfolio#featured-pet-grooming", name: "Mancs Műhely" },
    {
      href: "/portfolio/demok",
      name: en ? "Demo apps" : "Demóalkalmazások",
    },
  ];
  return (
    <div className="bg-(--page-wash-cool)">
      <Container className="flex min-w-0 items-center justify-between gap-3">
        <nav
          aria-label={en ? "Project pages" : "Projektoldalak"}
          className="flex min-w-0 items-center gap-1 overflow-x-auto overscroll-x-contain py-1.5 sm:gap-2"
        >
          {projects.map((project) => (
            <Link
              key={project.href}
              href={project.href}
              aria-current={pathname === project.href ? "page" : undefined}
              className={`flex min-h-11 shrink-0 items-center rounded-lg px-2.5 text-xs font-semibold ${pathname === project.href ? "bg-white text-slate-900" : "text-slate-600 hover:bg-white hover:text-slate-900"}`}
            >
              {project.name}
            </Link>
          ))}
          <a
            href="https://sagvarert.hu/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-600 hover:bg-white hover:text-slate-900"
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
            {en ? "Ságvárért website" : "Ságvárért élő oldal"}
          </a>
        </nav>
        <a
          href="https://staging.toyzumi.hu/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-11 shrink-0 items-center gap-2 rounded-lg px-2.5 text-xs font-semibold text-slate-600 hover:bg-white hover:text-slate-900 lg:inline-flex"
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          {en ? "ToyZumi demo · new tab" : "ToyZumi demó · új fül"}
        </a>
      </Container>
    </div>
  );
}
