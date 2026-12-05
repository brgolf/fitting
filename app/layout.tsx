import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { SiteMotion } from "@/components/SiteMotion";
import { primarySiteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(primarySiteUrl),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {children}
        <SiteMotion />
        <Script id="dongnae-visitor-counter" strategy="afterInteractive">
          {`(() => {
            if (location.origin !== ${JSON.stringify(primarySiteUrl)} || location.pathname !== "/") return;
            try {
              const key = "dongnae-visitor-id";
              const visitorId = localStorage.getItem(key) || crypto.randomUUID();
              localStorage.setItem(key, visitorId);
              fetch("https://my-hub-plum-delta.vercel.app/api/dongnae-visitors", {
                method: "POST",
                body: visitorId,
                keepalive: true,
                credentials: "omit",
              }).catch(() => {});
            } catch {
              // Keep the homepage usable when storage is unavailable.
            }
          })();`}
        </Script>
      </body>
    </html>
  );
}
