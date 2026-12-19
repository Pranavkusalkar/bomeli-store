"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const META_PIXEL_ID = "1575038537793702";

export function MetaPixel() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!window.fbq) {
      const fbq = function (...args: unknown[]) {
        const fn = fbq as typeof window.fbq;
        if (fn?.callMethod) fn.callMethod(...args);
        else fn?.queue?.push(args);
      } as NonNullable<typeof window.fbq>;

      fbq.queue = [];
      fbq.loaded = true;
      fbq.version = "2.0";
      window.fbq = fbq;
      window._fbq = fbq;

      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    }

    window.fbq("init", META_PIXEL_ID);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "PageView");
    }
  }, [pathname]);

  return null;
}
