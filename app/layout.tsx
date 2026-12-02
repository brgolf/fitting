import type { Metadata } from "next";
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
      </body>
    </html>
  );
}
