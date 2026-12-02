"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

/* ----------------------------- data ----------------------------- */

const courses = [
  {
    title: "Laravel & PHP",
    desc: "Build robust back-ends and APIs",
    href: "/courses/laravel",
    icon: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
  },
  {
    title: "React & Next.js",
    desc: "Modern, fast, SEO-ready front-ends",
    href: "/courses/react-nextjs",
    icon: (
      <>
        <path d="m12 2 10 5-10 5L2 7l10-5Z" />
        <path d="m2 12 10 5 10-5M2 17l10 5 10-5" />
      </>
    ),
  },
  {
    title: "UI / UX Design",
    desc: "Design interfaces people love",
    href: "/courses/ui-ux",
    icon: (
      <>
        <circle cx="13.5" cy="6.5" r="1" />
        <circle cx="17.5" cy="10.5" r="1" />
        <circle cx="8.5" cy="7.5" r="1" />
        <circle cx="6.5" cy="12.5" r="1" />
        <path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.4c3 0 5.6-2.4 5.6-5.4C23 6.1 18 2 12 2Z" />
      </>
    ),
  },
  {
    title: "DevOps & Cloud",
    desc: "Ship and scale with confidence",
    href: "/courses/devops",
    icon: (
      <>
        <rect x="2" y="3" width="20" height="8" rx="2" />
        <rect x="2" y="13" width="20" height="8" rx="2" />
        <path d="M6 7h.01M6 17h.01" />
      </>
    ),
  },
];

const links = [
  { label: "Services", href: "/services" },
  { label: "Courses", href: "/courses", dropdown: true },
  { label: "Studio", href: "/studio" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact", cta: true },
];

/* --------------------------- small bits --------------------------- */

function Icon({
  children,
  className = "h-5 w-5",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <Icon
      className={`h-4 w-4 transition-transform duration-300 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="m6 9 6 6 6-6" />
    </Icon>
  );
}

/* ---------------------------- component --------------------------- */

export default function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [open, setOpen] = useState(false); // mobile menu
  const [scrolled, setScrolled] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false); // desktop mega menu
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);

  const closeAll = useCallback(() => {
    setOpen(false);
    setCoursesOpen(false);
    setMobileCoursesOpen(false);
  }, []);

  // scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close on outside click / Escape
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setCoursesOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCoursesOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  // hover-intent helpers (small delay so the cursor can travel to the panel)
  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setCoursesOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setCoursesOpen(false), 150);
  };

  return (
    <nav
      ref={navRef}
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled || open || coursesOpen
          ? "border-black/5 bg-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.05)] backdrop-blur-xl"
          : "border-transparent bg-white/60 backdrop-blur-md"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "h-16" : "h-[76px]"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={closeAll}
          className="group flex items-center gap-2"
          aria-label="Home"
        >
          {/* Replace with <Image src="/logo.svg" ... /> */}
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-ink transition-transform duration-300 group-hover:rotate-6">
            S
          </span>
          <span className="text-lg font-bold tracking-tight text-zinc-900">
            Story<span className="text-primary">IT</span>
          </span>
        </Link>

        {/* <Link
          href="/"
          onClick={closeAll}
          className="flex items-center"
          aria-label="Home"
        >
          <Image
            src="/logo.svg"
            alt="Decocode"
            width={160}
            height={40}
            priority
            className={`w-auto transition-all duration-300 ${
              scrolled ? "h-8" : "h-9"
            }`}
          />
        </Link> */}

        {/* Desktop menu */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map(({ label, href, cta, dropdown }) => {
            /* CTA */
            if (cta) {
              return (
                <li key={href} className="ml-3">
                  <Link
                    href={href}
                    onClick={closeAll}
                    className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-ink shadow-sm shadow-primary/30 transition-all hover:-translate-y-0.5 hover:bg-primary-dark hover:text-white hover:shadow-md hover:shadow-primary/40"
                  >
                    {label}
                  </Link>
                </li>
              );
            }

            /* Courses mega menu */
            if (dropdown) {
              return (
                <li
                  key={href}
                  onMouseEnter={openMenu}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    onClick={() => setCoursesOpen((v) => !v)}
                    aria-haspopup="true"
                    aria-expanded={coursesOpen}
                    className={`group relative flex items-center gap-1 px-4 py-2 text-sm font-semibold transition-colors ${
                      coursesOpen || isActive(href)
                        ? "text-zinc-900"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {label}
                    <Chevron open={coursesOpen} />
                    <span
                      className={`absolute inset-x-4 bottom-0.5 h-0.5 origin-left rounded-full bg-primary transition-transform duration-300 ${
                        coursesOpen || isActive(href)
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </button>

                  {/* Panel (positioned relative to the sticky <nav>) */}
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-full flex justify-center px-4 pt-3 ${
                      coursesOpen ? "" : "invisible"
                    }`}
                  >
                    <div
                      className={`grid w-full max-w-4xl origin-top overflow-hidden rounded-3xl border border-black/5 bg-white/95 p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] backdrop-blur-2xl transition-all duration-300 md:grid-cols-[1fr_17rem] ${
                        coursesOpen
                          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                          : "-translate-y-2 scale-[0.98] opacity-0"
                      }`}
                    >
                      {/* Course cards */}
                      <ul className="grid gap-1 p-1 sm:grid-cols-2">
                        {courses.map((c, i) => (
                          <li
                            key={c.href}
                            className={`transition-all duration-300 ${
                              coursesOpen
                                ? "translate-y-0 opacity-100"
                                : "translate-y-2 opacity-0"
                            }`}
                            style={{
                              transitionDelay: coursesOpen
                                ? `${60 + i * 50}ms`
                                : "0ms",
                            }}
                          >
                            <Link
                              href={c.href}
                              onClick={closeAll}
                              className="group/card flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-primary/10"
                            >
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-dark transition-all duration-300 group-hover/card:scale-110 group-hover/card:bg-primary group-hover/card:text-primary-ink">
                                <Icon>{c.icon}</Icon>
                              </span>
                              <span className="min-w-0">
                                <span className="flex items-center gap-1 text-sm font-bold text-zinc-900">
                                  {c.title}
                                  <Icon className="h-3.5 w-3.5 -translate-x-1 text-primary-dark opacity-0 transition-all duration-300 group-hover/card:translate-x-0 group-hover/card:opacity-100">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                  </Icon>
                                </span>
                                <span className="mt-0.5 block text-[13px] leading-snug text-zinc-500">
                                  {c.desc}
                                </span>
                              </span>
                            </Link>
                          </li>
                        ))}

                        <li className="sm:col-span-2">
                          <Link
                            href="/courses"
                            onClick={closeAll}
                            className="mt-1 flex items-center justify-between rounded-2xl border border-dashed border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:border-primary hover:text-zinc-900"
                          >
                            Browse all courses
                            <Icon className="h-4 w-4">
                              <path d="M5 12h14M13 6l6 6-6 6" />
                            </Icon>
                          </Link>
                        </li>
                      </ul>

                      {/* Featured card */}
                      <Link
                        href="/courses"
                        onClick={closeAll}
                        className="group/feat relative mt-2 flex min-h-[220px] flex-col justify-end overflow-hidden rounded-2xl bg-zinc-950 p-5 text-white md:mt-0"
                      >
                        <span className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-primary/40 blur-3xl transition-transform duration-700 group-hover/feat:scale-125" />
                        <span className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />

                        <span className="relative mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          New cohort
                        </span>
                        <span className="relative text-lg font-bold leading-snug">
                          Full-stack Laravel + React Bootcamp
                        </span>
                        <span className="relative mt-1 text-[13px] text-zinc-400">
                          Live sessions, real projects, mentor feedback.
                        </span>
                        <span className="relative mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary">
                          Start learning
                          <Icon className="h-4 w-4 transition-transform duration-300 group-hover/feat:translate-x-1">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </Icon>
                        </span>
                      </Link>
                    </div>
                  </div>
                </li>
              );
            }

            /* Regular link */
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeAll}
                  className={`group relative block px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive(href)
                      ? "text-zinc-900"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute inset-x-4 bottom-0.5 h-0.5 origin-left rounded-full bg-primary transition-transform duration-300 ${
                      isActive(href)
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v);
            setCoursesOpen(false);
          }}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-black/5 md:hidden"
        >
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-zinc-900 transition-all duration-300 ${
              open ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-zinc-900 transition-all duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded-full bg-zinc-900 transition-all duration-300 ${
              open ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="max-h-[75dvh] overflow-y-auto">
          <ul className="flex flex-col gap-1 px-4 pb-4 pt-1 sm:px-6">
            {links.map(({ label, href, cta, dropdown }) => {
              if (dropdown) {
                return (
                  <li key={href}>
                    <button
                      type="button"
                      onClick={() => setMobileCoursesOpen((v) => !v)}
                      aria-expanded={mobileCoursesOpen}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                        mobileCoursesOpen || isActive(href)
                          ? "bg-primary/10 text-zinc-900"
                          : "text-zinc-700 hover:bg-black/5"
                      }`}
                    >
                      {label}
                      <Chevron open={mobileCoursesOpen} />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        mobileCoursesOpen
                          ? "grid-rows-[1fr]"
                          : "grid-rows-[0fr]"
                      }`}
                    >
                      <ul className="overflow-hidden">
                        {courses.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              onClick={closeAll}
                              className="flex items-center gap-3 rounded-xl px-4 py-2.5 transition-colors hover:bg-black/5"
                            >
                              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary-dark">
                                <Icon className="h-4 w-4">{c.icon}</Icon>
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-zinc-900">
                                  {c.title}
                                </span>
                                <span className="block text-xs text-zinc-500">
                                  {c.desc}
                                </span>
                              </span>
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href="/courses"
                            onClick={closeAll}
                            className="block px-4 py-2.5 text-sm font-semibold text-primary-dark"
                          >
                            Browse all courses →
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                );
              }

              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeAll}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      cta
                        ? "mt-2 justify-center bg-primary text-primary-ink hover:bg-primary-dark hover:text-white"
                        : isActive(href)
                          ? "bg-primary/10 text-zinc-900"
                          : "text-zinc-700 hover:bg-black/5"
                    }`}
                  >
                    {label}
                    {!cta && isActive(href) && (
                      <span className="h-2 w-2 rounded-full bg-primary" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
