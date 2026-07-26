"use client";

import React, { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { CgGitFork } from "react-icons/cg";
import { AiFillStar, AiOutlineHome, AiOutlineFundProjectionScreen, AiOutlineUser } from "react-icons/ai";
import { MdWorkOutline } from "react-icons/md";
import { BsStars } from "react-icons/bs";

const NavBar: React.FC = () => {
  const [expand, setExpand] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("Navbar");
  const closeNav = () => setExpand(false);

  const navItems = [
    { href: "/", label: t("home"), icon: AiOutlineHome, end: true },
    { href: "/about", label: t("about"), icon: AiOutlineUser, end: false },
    { href: "/project", label: t("projects"), icon: AiOutlineFundProjectionScreen, end: false },
    { href: "/experience", label: t("experience"), icon: MdWorkOutline, end: false },
  ];

  const isActive = (href: string, end: boolean) =>
    end ? pathname === href : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 backdrop-blur-md bg-[#0d0b1e]/60 border-b border-white/10">
      <nav className="max-w-6xl mx-auto flex items-center justify-between gap-4">

        {/* Brand */}
        <Link href="/" onClick={closeNav} className="flex items-center gap-1.5 text-sm font-semibold no-underline">
          <BsStars className="text-accent text-base" />
          <span className="text-gradient font-semibold">Pelezi</span>
        </Link>

        {/* Desktop pill nav */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1.5 backdrop-blur-md">
          {navItems.map(({ href, label, icon: Icon, end }) => (
            <Link
              key={href}
              href={href}
              onClick={closeNav}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs no-underline transition-all duration-100 ${
                isActive(href, end)
                  ? "text-white bg-accent shadow-[0_0_20px_-4px_rgba(99,102,241,0.6)]"
                  : "text-white/70 hover:text-white hover:bg-accent/10"
              }`}
            >
              <Icon className="text-sm" />
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          {/* Language switcher (desktop) */}
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-1 py-1" aria-label={t("language")}>
            {(["pt-BR", "en"] as const).map((loc) => (
              <Link
                key={loc}
                href={pathname}
                locale={loc}
                className={`px-2.5 py-1 rounded-full text-[11px] uppercase no-underline transition-all ${
                  locale === loc
                    ? "text-white bg-accent"
                    : "text-white/60 hover:text-white hover:bg-accent/10"
                }`}
              >
                {loc === "pt-BR" ? "PT" : "EN"}
              </Link>
            ))}
          </div>

          {/* GitHub star button (desktop) */}
          <a
            href="https://github.com/Pelezi"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-accent/40 bg-accent/10 text-accent hover:bg-accent/20 transition-colors no-underline"
          >
            <CgGitFork className="text-sm" />
            <AiFillStar className="text-sm" />
          </a>
        </div>

        {/* Hamburger (mobile) */}
        <button
          className="md:hidden relative bg-transparent border-transparent p-2 focus:outline-none"
          onClick={() => setExpand(!expand)}
          aria-label={t("toggleNav")}
        >
          <span className={`block bg-accent h-0.5 w-7 transition-all duration-300 ${expand ? "absolute left-3 top-2.5 rotate-[135deg]" : "mb-1.5"}`} />
          <span className={`block bg-accent h-0.5 w-7 transition-all duration-300 ${expand ? "invisible" : "mb-1.5"}`} />
          <span className={`block bg-accent h-0.5 w-7 transition-all duration-300 ${expand ? "absolute left-3 top-2.5 -rotate-[135deg]" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {expand && (
        <div className="md:hidden mt-2 pb-3 border-t border-white/10 pt-3">
          <ul className="flex flex-col gap-1 list-none p-0 m-0">
            {navItems.map(({ href, label, icon: Icon, end }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeNav}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm no-underline transition-all ${
                    isActive(href, end)
                      ? "text-white bg-accent/20 text-accent"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="text-base" />
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-1 px-4 flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-1 py-1" aria-label={t("language")}>
                {(["pt-BR", "en"] as const).map((loc) => (
                  <Link
                    key={loc}
                    href={pathname}
                    locale={loc}
                    onClick={closeNav}
                    className={`px-2.5 py-1 rounded-full text-[11px] uppercase no-underline transition-all ${
                      locale === loc
                        ? "text-white bg-accent"
                        : "text-white/60 hover:text-white hover:bg-accent/10"
                    }`}
                  >
                    {loc === "pt-BR" ? "PT" : "EN"}
                  </Link>
                ))}
              </div>
              <a
                href="https://github.com/Pelezi"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-accent/40 bg-accent/10 text-accent hover:bg-accent/20 transition-colors no-underline"
              >
                <CgGitFork className="text-sm" />
                <AiFillStar className="text-sm" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default NavBar;
