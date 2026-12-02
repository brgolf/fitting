"use client";

import { useEffect } from "react";

export function SiteMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const photos = document.querySelectorAll(
      "main img:not(.equipment-brand img, .hero-storefront img, .philosophy-artwork img), .philosophy-artwork",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-photo-motion", "");
          observer.unobserve(target);
        }
      },
      { threshold: 0.15 },
    );

    photos.forEach((photo) => observer.observe(photo));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let pressed: Element | null = null;
    let pointerId: number | undefined;

    function release(event?: PointerEvent) {
      if (event && event.pointerId !== pointerId) return;
      pressed?.removeAttribute("data-touch-pressed");
      pressed = null;
      pointerId = undefined;
    }

    function press(event: PointerEvent) {
      if (event.pointerType !== "touch" || !event.isPrimary) return;
      release();
      if (!(event.target instanceof Element)) return;
      pressed = event.target.closest("button:enabled, summary, a[href]");
      pressed?.setAttribute("data-touch-pressed", "");
      pointerId = event.pointerId;
    }

    document.addEventListener("pointerdown", press, { passive: true });
    document.addEventListener("pointerup", release);
    document.addEventListener("pointercancel", release);
    return () => {
      release();
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("pointerup", release);
      document.removeEventListener("pointercancel", release);
    };
  }, []);

  return null;
}
