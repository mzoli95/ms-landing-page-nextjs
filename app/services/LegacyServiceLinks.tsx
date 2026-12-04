"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function LegacyServiceLinks() {
  const router = useRouter();

  useEffect(() => {
    if (window.location.hash === "#hardware")
      router.replace("/services/pc-hardver");
    if (window.location.hash === "#digital")
      router.replace("/services/fejlesztes");
  }, [router]);

  return null;
}
