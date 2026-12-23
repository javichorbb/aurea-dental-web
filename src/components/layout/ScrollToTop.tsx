"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Resets scroll synchronously before paint on route changes so the browser
 * never flashes the new page at the previous scroll position.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
