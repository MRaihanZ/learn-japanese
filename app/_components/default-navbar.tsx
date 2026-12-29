"use client";

import { usePathname } from "next/navigation";
import Navbar from "./navbar";

export default function DefaultNavbar() {
  const pathname = usePathname();

  if (pathname?.endsWith("/quiz") || pathname?.endsWith("/reading")) {
    return null;
  }

  return <Navbar />;
}
