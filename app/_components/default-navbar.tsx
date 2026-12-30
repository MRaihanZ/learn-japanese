"use client";

import { usePathname } from "next/navigation";
import Navbar from "./navbar";

export default function DefaultNavbar() {
  const pathname = usePathname();
  const normalizedPath =
    pathname && pathname !== "/" ? pathname.replace(/\/+$/, "") : pathname;

  if (
    normalizedPath?.endsWith("/quiz") ||
    normalizedPath?.endsWith("/reading")
  ) {
    return null;
  }

  return <Navbar />;
}
