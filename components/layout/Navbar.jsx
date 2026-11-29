"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";
import s from "./Navbar.module.css";

export default function Navbar({ siteName }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const solid = pathname !== "/";

  return (
    <nav className={`${s.nav} ${solid ? s.solid : ""}`}>
      <Link href="/" className={s.logo} onClick={() => setOpen(false)}>
        {siteName}
      </Link>
      <button
        className={s.burger}
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        &#9776;
      </button>
      <ul className={`${s.links} ${open ? s.open : ""}`}>
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`${s.link} ${pathname === link.href ? s.active : ""}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
