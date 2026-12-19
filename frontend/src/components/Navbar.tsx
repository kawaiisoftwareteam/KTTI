"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import DoorButton from "@/components/DoorButton";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Lang } from "@/i18n/translations";
import { CONTACT_PHONES, WHATSAPP_URL } from "@/data/contact";

interface NavbarProps {
  onOpenApply: () => void;
}

type NavChild = { label: string; href: string; id?: string };

type NavLink = {
  label: string;
  href: string;
  id: string;
  children?: NavChild[];
};

const LangToggle = ({ variant }: { variant: "dark" | "light" }) => {
  const { lang, setLang } = useLanguage();
  const codes: Lang[] = ["en", "bn", "jp"];
  const isDark = variant === "dark";

  return (
    <div
      className={`flex items-center p-0.5 rounded-full border transition-colors ${
        isDark ? "bg-white/5 border-white/10" : "bg-neutral-100 border-neutral-200"
      }`}
      role="group"
      aria-label="Language"
    >
      {codes.map((code) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            className={`relative px-2 min-[400px]:px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-bold tracking-wider sm:tracking-widest uppercase !rounded-full transition-all duration-300 ${
              isActive
                ? isDark
                  ? "text-neutral-900 bg-white shadow-sm"
                  : "text-white bg-[#A71728] shadow-sm"
                : isDark
                  ? "text-white/60 hover:text-white hover:bg-white/10"
                  : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/50"
            }`}
            aria-pressed={isActive}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
};

export default function Navbar({ onOpenApply }: NavbarProps) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";

  const routeActiveId = (() => {
    if (!pathname || isHome) return null;
    if (pathname.startsWith("/about") || pathname.startsWith("/leadership"))
      return "about";
    if (
      pathname.startsWith("/careers") ||
      pathname.startsWith("/japan-job-placement")
    )
      return "jobs";
    if (pathname.startsWith("/courses/japanese-language-courses"))
      return "japanese-courses";
    if (pathname.startsWith("/courses")) return "programs";
    if (pathname.startsWith("/ssw")) return "ssw";
    if (pathname.startsWith("/japanese")) return "japanese";
    if (pathname.startsWith("/why-us")) return "why-us";
    if (pathname.startsWith("/cv")) return "cv";
    if (pathname.startsWith("/contact")) return "contact";
    return "";
  })();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState(routeActiveId ?? "home");

  const setMobileMenu = (open: boolean) => {
    setMobileMenuOpen(open);
    if (open) {
      setMobileAccordion(routeActiveId || null);
    } else {
      setMobileAccordion(null);
    }
  };

  useEffect(() => {
    if (!isHome) {
      setActiveSection(routeActiveId ?? "");
      return;
    }

    const handleScroll = () => {
      const sections = ["home", "about", "testimonials", "contact"];
      const scrollPos = window.scrollY + 160;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, routeActiveId]);

  useEffect(() => {
    if (!openMenu) return;
    const onDoc = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.("[data-nav-menu]")) return;
      setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileAccordion(null);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const navLinks: NavLink[] = [
    { label: t.nav.home, href: "/", id: "home" },
    {
      label: t.nav.aboutInstitute,
      href: "/about/",
      id: "about",
      children: [
        { label: t.nav.aboutInstitute, href: "/about/" },
        { label: t.nav.leadership, href: "/leadership/" },
      ],
    },
    {
      label: t.nav.coursesMenu,
      href: "/courses/",
      id: "programs",
      children: [
        { label: t.nav.coursesHub, href: "/courses/" },
        // { label: t.nav.japaneseCourse, href: "/courses/japanese-language-course/" }, // temporarily disabled
        // { label: t.nav.sswCourse, href: "/courses/ssw-preparation-course/" }, // temporarily disabled
        { label: t.nav.interviewCourse, href: "/courses/interview-preparation/" },
        { label: t.nav.studentVisaCourse, href: "/courses/student-visa-preparation/" },
        { label: t.nav.weeklyMock, href: "/courses/weekly-mock-test/" },
        { label: t.nav.onlineMock, href: "/courses/online-mock-interview/" },
      ],
    },
    {
      label: t.nav.japaneseCoursesMenu,
      href: "/courses/japanese-language-courses/",
      id: "japanese-courses",
      children: [
        {
          label: t.nav.japaneseCoursesAll,
          href: "/courses/japanese-language-courses/",
        },
        {
          label: t.nav.japaneseMorning,
          href: "/courses/japanese-language-courses/morning/",
        },
        {
          label: t.nav.japaneseAfternoon,
          href: "/courses/japanese-language-courses/afternoon/",
        },
        {
          label: t.nav.japaneseEvening,
          href: "/courses/japanese-language-courses/evening/",
        },
        {
          label: t.nav.japaneseOnline,
          href: "/courses/japanese-language-courses/online/",
        },
        {
          label: t.nav.japaneseIntensive,
          href: "/courses/japanese-language-courses/intensive/",
        },
      ],
    },
    {
      label: t.nav.facilities,
      href: "/residential-facility/",
      id: "facilities",
      children: [
        { label: t.nav.residential, href: "/residential-facility/" },
        { label: t.nav.nonResidential, href: "/non-residential-course/" },
      ],
    },
    { label: t.nav.teachers, href: "/our-teachers/", id: "teachers" },
    { label: t.nav.jobPlacement, href: "/japan-job-placement/", id: "jobs" },
    { label: t.nav.generateCv, href: "/cv/", id: "cv" },
    { label: t.nav.contact, href: "/contact/", id: "contact" },
  ];


  const renderLinks = (onNavigate?: () => void) =>
    navLinks.map((link) => {
      const isActive = activeSection === link.id;
      const isOpen = openMenu === link.id;
      if (link.children) {
        return (
          <div key={link.id} className="relative shrink-0" data-nav-menu>
            <button
              type="button"
              className={`inline-flex items-center gap-1 px-3 xl:px-3.5 py-2 text-sm xl:text-[15px] font-medium whitespace-nowrap ${
                isActive
                  ? "text-[#A71728]"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
              aria-expanded={isOpen}
              aria-haspopup="menu"
              onClick={() => setOpenMenu(isOpen ? null : link.id)}
              onMouseEnter={() => setOpenMenu(link.id)}
            >
              {link.label}
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-60 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <>
                <div
                  className="absolute left-0 right-0 top-full h-2 z-[60]"
                  onMouseEnter={() => setOpenMenu(link.id)}
                />
                <div
                  className="absolute top-full left-0 pt-1 min-w-[240px] z-[60]"
                  onMouseEnter={() => setOpenMenu(link.id)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <div
                    role="menu"
                    className="bg-white border border-neutral-200 shadow-[0_12px_40px_rgba(0,0,0,0.12)] py-1.5"
                  >
                    {link.children.map((child) => {
                      const childPath = child.href.split("?")[0].split("#")[0];
                      const normalizedPath = pathname?.replace(/\/$/, "") ?? "";
                      const normalizedChild = childPath.replace(/\/$/, "");
                      const isChildActive = normalizedPath === normalizedChild;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          role="menuitem"
                          className={`block px-4 py-2.5 text-sm ${
                            isChildActive
                              ? "text-[#A71728] font-bold bg-neutral-50"
                              : "text-neutral-700 hover:bg-neutral-50 hover:text-[#A71728]"
                          }`}
                          onClick={() => {
                            setOpenMenu(null);
                            onNavigate?.();
                          }}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        );
      }
      return (
        <Link
          key={link.id}
          href={link.href}
          className={`relative shrink-0 px-3 xl:px-3.5 py-2 text-sm xl:text-[15px] font-medium whitespace-nowrap ${
            isActive ? "text-[#A71728]" : "text-neutral-600 hover:text-neutral-950"
          }`}
          onMouseEnter={() => setOpenMenu(null)}
          onClick={onNavigate}
        >
          {link.label}
          {isActive && (
            <span className="absolute left-2.5 right-2.5 -bottom-px h-[2px] bg-[#A71728]" />
          )}
        </Link>
      );
    });

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      <div className="hidden lg:flex h-11 items-stretch justify-between bg-black/50 backdrop-blur-xl border-b border-white/10 text-sm">
        <div className="flex items-center gap-3 px-6 xl:px-8 text-white/70">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-white hover:text-white/80"
          >
            <Phone className="w-4 h-4 text-[#25D366]" />
            {CONTACT_PHONES[0]}
          </a>
          <span className="text-white/25">|</span>
          <span>{t.nav.dhakaTokyo}</span>
        </div>
        <div className="flex items-stretch">
          <div className="flex items-center px-4">
            <LangToggle variant="dark" />
          </div>
          <Link
            href="/admission"
            className="px-6 py-2.5 flex items-center justify-center bg-[#A71728]/90 backdrop-blur-sm text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#A71728]"
          >
            {t.nav.admission}
          </Link>
        </div>
      </div>

      <div className={`h-14 min-[400px]:h-16 sm:h-[4.25rem] flex items-center justify-between gap-2 min-[400px]:gap-3 sm:gap-4 px-3 min-[400px]:px-4 sm:px-6 xl:px-8 border-b border-white/40 ${mobileMenuOpen ? "bg-white" : "bg-white/65 backdrop-blur-2xl"}`}>
        <Link
          href="/"
          className="flex items-center select-none min-w-0 shrink"
          aria-label="KTTI — Kawaii Tredmig Training Institute"
          onClick={() => setMobileMenu(false)}
        >
          <Image
            src="/ktti-logo.svg"
            alt="KTTI"
            width={400}
            height={132}
            priority
            className="h-7 min-[400px]:h-9 sm:h-10 w-auto max-w-[46vw] min-[400px]:max-w-[40vw] sm:max-w-none object-contain object-left"
            style={{ width: "auto" }}
          />
        </Link>

        <nav className="hidden lg:flex flex-1 items-center justify-end min-w-0">
          {renderLinks()}
        </nav>

        <div className="flex lg:hidden items-center gap-1.5 min-[400px]:gap-2 shrink-0">
          <LangToggle variant="light" />
          <Link
            href="/admission"
            className="hidden sm:inline-flex px-3 py-2 text-xs font-bold uppercase tracking-wider bg-[#A71728] text-white"
          >
            {t.nav.admission}
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenu(!mobileMenuOpen)}
            className="p-2 text-neutral-900 border border-neutral-200"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-14 min-[400px]:top-16 sm:top-[4.25rem] bottom-0 z-40 overflow-y-auto bg-white">
          <div className="px-4 py-2 pb-8">
            <div className="flex flex-col">
              {navLinks.map((link) => {
                const hasChildren = Boolean(link.children?.length);
                const isExpanded = mobileAccordion === link.id;
                const isActive = activeSection === link.id;

                if (!hasChildren) {
                  return (
                    <Link
                      key={link.id}
                      href={link.href}
                      onClick={() => setMobileMenu(false)}
                      className={`block py-3 text-[15px] font-medium ${
                        isActive ? "text-[#A71728]" : "text-neutral-800"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                }

                return (
                  <div key={link.id} className="border-b border-neutral-100">
                    <div className="flex items-stretch">
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenu(false)}
                        className={`flex-1 py-3 text-[15px] font-medium min-w-0 ${
                          isActive ? "text-[#A71728]" : "text-neutral-800"
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        className="shrink-0 px-3 text-neutral-500 hover:text-[#A71728]"
                        aria-expanded={isExpanded}
                        aria-controls={`mobile-nav-${link.id}`}
                        aria-label={`${link.label} submenu`}
                        onClick={() =>
                          setMobileAccordion(isExpanded ? null : link.id)
                        }
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {isExpanded && (
                      <div
                        id={`mobile-nav-${link.id}`}
                        className="ml-3 mb-3 border-l border-neutral-200 pl-3"
                      >
                        {link.children!.map((child) => {
                          const childPath = child.href
                            .split("?")[0]
                            .split("#")[0];
                          const normalizedPath =
                            pathname?.replace(/\/$/, "") ?? "";
                          const normalizedChild = childPath.replace(/\/$/, "");
                          const isChildActive =
                            normalizedPath === normalizedChild;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setMobileMenu(false)}
                              className={`block py-2 text-sm ${
                                isChildActive
                                  ? "text-[#A71728] font-bold"
                                  : "text-neutral-600"
                              }`}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 py-3 border-t border-neutral-100 text-sm font-medium text-neutral-800 flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#25D366]" />
                {t.nav.hotline} · {CONTACT_PHONES[0]}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
