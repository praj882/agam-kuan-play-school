
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { school } from "@/data/school";

type NavbarProps = {
  language: "en" | "hi";
  setLanguage: (language: "en" | "hi") => void;
};

export default function Navbar({
  language,
  setLanguage,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const hi = language === "hi";
  const isHomePage = pathname === "/";

  // Navigate to homepage sections from any page.
  const getHref = (section: string) =>
    isHomePage ? `#${section}` : `/#${section}`;

  const links = [
    { href: getHref("home"), label: hi ? "होम" : "Home" },
    { href: getHref("about"), label: hi ? "हमारे बारे में" : "About Us" },
    {
      href: getHref("programs"),
      label: hi ? "हमारे कार्यक्रम" : "Our Programs",
    },
    {
      href: getHref("approach"),
      label: hi ? "सीखने का तरीका" : "Our Approach",
    },
    { href: getHref("contact"), label: hi ? "संपर्क करें" : "Contact" },
  ];

  const admissionLabel = hi
    ? "प्रवेश के लिए पूछताछ करें"
    : "Enquire About Admission";

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E7DB] bg-[#FAF8F1]/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-5 lg:py-4">

        {/* School Branding */}
        <a
          href={getHref("home")}
          onClick={closeMenu}
          className="min-w-0"
          aria-label={`${school.name} - Home`}
        >
          <span className="block truncate text-base font-extrabold tracking-tight text-[#315A43] sm:text-xl">
            {school.name}
          </span>

          <span className="block truncate text-xs text-[#6B756B]">
            {school.locality}, {school.city}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {links.map((link) => (
            <a
              key={link.href.split("#")[1]}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-[#35483A] transition-colors hover:text-[#82944F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Language and Actions */}
        <div className="flex shrink-0 items-center gap-2">

          {/* Language Switch */}
          <button
            type="button"
            onClick={() => setLanguage(hi ? "en" : "hi")}
            className="rounded-full border border-[#D9DDCE] px-3 py-2 text-sm font-bold text-[#315A43] transition hover:bg-[#E9EDD9]"
            aria-label="Switch website language"
          >
            {hi ? "EN" : "हिंदी"}
          </button>

          {/* Admission CTA */}
          <a
            href={getHref("contact")}
            className="hidden rounded-full bg-[#315A43] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#244632] xl:inline-flex"
          >
            {admissionLabel}
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9DDCE] text-[#315A43] transition hover:bg-[#E9EDD9] lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 6l12 12M18 6L6 18"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E8E7DB] bg-[#FAF8F1] px-4 py-4 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">

            {links.map((link) => (
              <a
                key={link.href.split("#")[1]}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#35483A] transition hover:bg-[#E9EDD9] hover:text-[#315A43]"
              >
                {link.label}
              </a>
            ))}

            <a
              href={getHref("contact")}
              onClick={closeMenu}
              className="mt-2 rounded-full bg-[#315A43] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#244632]"
            >
              {admissionLabel}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
