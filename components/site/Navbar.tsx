"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  CircleHelp,
  FolderOpen,
  Layers3,
  Lightbulb,
  Menu,
  Phone,
  ReceiptText,
  UserRound,
  X,
} from "lucide-react";
import styles from "./NavbarControls.module.css";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import type { Lang } from "@/components/lib/i18n";
import type { Theme } from "@/components/lib/theme.shared";
import { flags, site } from "@/components/lib/site";

export function Navbar({
  lang,
  initialTheme,
}: {
  lang: Lang;
  initialTheme: Theme;
}) {
  const en = lang === "en";
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);
  const links = [
    {
      href: "/services",
      label: en ? "Services" : "Szolgáltatások",
      Icon: Layers3,
    },
    {
      href: "/portfolio",
      label: en ? "Projects" : "Projektek",
      Icon: FolderOpen,
    },
    {
      href: "/usecases",
      label: en ? "Solutions" : "Megoldások",
      Icon: Lightbulb,
    },

    { href: "/pricing", label: en ? "Pricing" : "Árak", Icon: ReceiptText },
    { href: "/gyik", label: en ? "FAQ" : "GYIK", Icon: CircleHelp },
    { href: "/about", label: en ? "About" : "Rólam", Icon: UserRound },
  ];
  const projectLinks = [
    { href: "/portfolio/toyzumi", label: "ToyZumi" },
    { href: "/portfolio/menutivo", label: "Menutivo" },
    { href: "/portfolio/molnar-diagnostic", label: "Molnár Diagnostic" },
  ];
  function navLink(
    item: { href: string; label: string; Icon?: typeof Layers3 },
    mobile = false,
  ) {
    const active =
      pathname === item.href ||
      (item.href !== "/" && pathname.startsWith(item.href + "/"));
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setOpen(false)}
        aria-current={active ? "page" : undefined}
        className={
          mobile
            ? styles.mobileLink +
              " flex min-h-11 items-center gap-2 rounded-xl px-2.5 py-2 text-sm font-semibold sm:px-3"
            : styles.desktopLink +
              " rounded-lg px-3 py-3 text-sm font-semibold transition-colors"
        }
      >
        {mobile && item.Icon && (
          <item.Icon className="size-4 shrink-0" aria-hidden="true" />
        )}
        {item.label}
      </Link>
    );
  }
  return (
    <header
      ref={header}
      className={styles.shell + " sticky top-0 z-50 border-b backdrop-blur-xl"}
    >
      <Container
        className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 xl:grid-cols-[auto_minmax(0,1fr)_auto_auto] xl:gap-x-3 ${pathname === "/" ? "xl:max-w-7xl 2xl:max-w-[84rem]" : ""}`}
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="col-start-1 row-start-1 flex min-h-16 min-w-0 items-center gap-1.5 sm:min-h-20 sm:gap-2"
          aria-label={en ? "Molnár Systems home" : "Molnár Systems főoldal"}
        >
          <Image
            src="/ms_logo.png"
            alt=""
            width={46}
            height={46}
            loading="eager"
            className="h-8 w-8 shrink-0 object-contain sm:h-10 sm:w-10"
          />
          <span
            className={
              styles.brand +
              " text-[13px] leading-tight font-bold tracking-tight sm:text-sm"
            }
          >
            Molnár Systems
            <span
              className={
                styles.muted +
                " mt-0.5 hidden text-[10px] font-medium tracking-wider sm:block"
              }
            >
              DESIGN · CODE · SYSTEMS
            </span>
          </span>
        </Link>
        {!flags.comingSoon && (
          <nav
            aria-label={en ? "Main navigation" : "Fő navigáció"}
            className="col-start-2 row-start-1 hidden items-center justify-center xl:flex"
          >
            {links.map((item) => navLink(item))}
          </nav>
        )}
        <div className="col-start-2 row-start-1 flex items-center gap-2 xl:col-start-4">
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className={
              styles.contact +
              " inline-flex items-center px-3 text-sm font-semibold transition-colors sm:px-4"
            }
          >
            {en ? "Contact" : "Kapcsolat"}
          </Link>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={en ? "Toggle navigation" : "Menü nyitása vagy bezárása"}
            onClick={() => setOpen((value) => !value)}
            className={
              styles.control +
              " flex w-11 shrink-0 items-center justify-center transition-colors xl:hidden"
            }
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
        <div
          id="mobile-menu"
          className={
            (open ? "grid" : "hidden") +
            " " +
            styles.panelDivider +
            " col-span-2 row-start-2 max-h-[calc(100dvh-5rem)] gap-4 overflow-y-auto border-t pt-3 pb-4 xl:col-span-1 xl:col-start-3 xl:row-start-1 xl:flex xl:max-h-none xl:items-center xl:overflow-visible xl:border-0 xl:p-0"
          }
        >
          {!flags.comingSoon && (
            <nav
              aria-label={en ? "Mobile navigation" : "Mobil navigáció"}
              className="grid gap-3 xl:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {links.map((item) => navLink(item, true))}
              </div>
              {flags.showPhone && (
                <a
                  href={`tel:${site.phone}`}
                  className={styles.mobileLink + " flex min-h-11 items-center gap-2 rounded-xl px-2.5 text-sm font-semibold sm:px-3"}
                >
                  <Phone className="size-4 shrink-0" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              )}
              <div>
                <p
                  className={
                    styles.muted + " mb-1.5 text-xs font-semibold tracking-wide"
                  }
                >
                  {en ? "Project shortcuts" : "Közvetlenül a projektekhez"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {projectLinks.map((item) => navLink(item, true))}
                </div>
              </div>
            </nav>
          )}
          <div
            className={
              styles.panelDivider +
              " flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t pt-3 xl:border-0 xl:pt-0"
            }
          >
            <span className={styles.muted + " text-sm font-semibold xl:hidden"}>
              {en ? "Language & appearance" : "Nyelv és megjelenés"}
            </span>
            <div className="flex items-center gap-2">
              <LanguageSwitcher lang={lang} />
              <ThemeToggle lang={lang} initialTheme={initialTheme} />
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
