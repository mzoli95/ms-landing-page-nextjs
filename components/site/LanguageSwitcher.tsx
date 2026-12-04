"use client";

import { useRouter } from "next/navigation";
import type { Lang } from "@/components/lib/i18n";
import { getDictionary } from "@/components/lib/dictionary";
import styles from "./NavbarControls.module.css";

export function LanguageSwitcher({ lang }: { lang: Lang }) {
  const router = useRouter();
  const t = getDictionary(lang);

  function setLang(nextLang: Lang) {
    if (nextLang === lang) return;
    document.cookie = `site_lang=${nextLang}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <div
      className={styles.languages + " inline-flex items-stretch gap-0.5 p-0.5"}
    >
      <button
        type="button"
        onClick={() => setLang("hu")}
        aria-pressed={lang === "hu"}
        lang="hu"
        className={
          styles.language +
          " min-w-9 rounded-[0.55rem] text-xs font-semibold transition-colors"
        }
        aria-label={t.nav.languageSwitcher.hu}
      >
        HU
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        lang="en"
        className={
          styles.language +
          " min-w-9 rounded-[0.55rem] text-xs font-semibold transition-colors"
        }
        aria-label={t.nav.languageSwitcher.en}
      >
        EN
      </button>
    </div>
  );
}
