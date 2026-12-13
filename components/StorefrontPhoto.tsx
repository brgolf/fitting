"use client";

import type { PointerEvent } from "react";
import { sitePath } from "@/lib/site-path";

export function StorefrontPhoto() {
  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = event.currentTarget;
    const bounds = frame.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
    frame.style.setProperty("--storefront-x", `${x * 12}px`);
    frame.style.setProperty("--storefront-y", `${y * 8}px`);
  }

  function resetPointer(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--storefront-x");
    event.currentTarget.style.removeProperty("--storefront-y");
  }

  return (
    <div className="hero-storefront" onPointerMove={followPointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
      <img src={sitePath("assets/storefront-hero.webp")} alt="바른골프피팅센터 동래점 매장 입구" width={1280} height={960} fetchPriority="high" draggable={false} />
    </div>
  );
}
