import type { ReactNode } from "react";
import { SiteMotion } from "@/components/SiteMotion";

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
