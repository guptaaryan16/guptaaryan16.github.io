"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

const measurementId = "G-4RVTZ5FQQF";

declare global {
  interface Window {
    dataLayer: unknown[][];
    gtag: (...args: unknown[]) => void;
  }
}

export function GoogleAnalytics() {
  const pathname = usePathname();
  const isFirstPath = useRef(true);

  useEffect(() => {
    if (isFirstPath.current) {
      isFirstPath.current = false;
      return;
    }
    if (process.env.NODE_ENV === "production" && window.gtag) {
      window.gtag("config", measurementId, { page_path: pathname });
    }
  }, [pathname]);

  if (process.env.NODE_ENV !== "production") return null;

  return <>
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
    />
    <Script id="google-analytics-init" strategy="afterInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        window.gtag = function(){window.dataLayer.push(arguments);};
        window.gtag('js', new Date());
        window.gtag('config', '${measurementId}');
      `}
    </Script>
  </>;
}
