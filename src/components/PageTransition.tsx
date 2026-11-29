"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (pathname?.startsWith("/admin") || !wrapperRef.current) return;

    // Subtle opacity-only fade without transform (preserves position: sticky and avoids flash)
    const el = wrapperRef.current;
    el.animate(
      [{ opacity: 0.85 }, { opacity: 1 }],
      { duration: 150, easing: "ease-out" }
    );
  }, [pathname]);

  return <div ref={wrapperRef}>{children}</div>;
}
