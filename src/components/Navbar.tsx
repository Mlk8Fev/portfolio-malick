"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "À propos" },
  { href: "#skills", label: "Compétences" },
  { href: "#experience", label: "Expérience" },
  { href: "#projects", label: "Projets" },
  { href: "#vision", label: "Vision" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-colors"
      style={{
        backgroundColor: scrolled ? "var(--bg-soft)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="font-semibold tracking-tight" style={{ fontFamily: "var(--font-poppins)" }}>
          M<span className="gradient-text">F</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm md:flex" style={{ color: "var(--fg-muted)" }}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:[color:var(--fg)]">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border"
            style={{ borderColor: "var(--border)" }}
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            <span className="block h-px w-4" style={{ backgroundColor: "var(--fg)" }} />
          </button>
        </div>
      </nav>

      {open && (
        <ul
          className="flex flex-col gap-4 px-6 pb-6 text-sm md:hidden"
          style={{ color: "var(--fg-muted)" }}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
