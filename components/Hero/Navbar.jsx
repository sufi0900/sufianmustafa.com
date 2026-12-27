"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import "./navbar.css";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Skills", href: "/skills" },
  { label: "Journey", href: "/success-journey" },
  { label: "Services", href: "/services" },
];

const secondaryLinks = [
  { label: "Timeline", href: "/timeline" },
  { label: "FAQ", href: "/faq" },
];

const ecosystemLinks = [
  {
    label: "LIONXE™",
    href: "https://lionxeframework.com",
    external: true,
  },
  {
    label: "DoItWithAI",
    href: "https://doitwithai.tools",
    external: true,
  },
];

export default function Navbar({ hideOnScroll = false, hideAfter = 90 }) {
  const pathname = usePathname();
  const [hiddenByScroll, setHiddenByScroll] = useState(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Desktop "More" dropdown state with hover-intent delay + click toggle
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);

  const openDropdown = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setDropdownOpen(false);
      closeTimerRef.current = null;
    }, 180);
  };

  const toggleDropdown = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDropdownOpen((prev) => !prev);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;

      setScrolled(y > 10);
      setHiddenByScroll(hideOnScroll && !open && y > hideAfter);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hideOnScroll, hideAfter, open]);

  useEffect(() => {
    setOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const handleLogoClick = (e) => {
    e.preventDefault();

    if (pathname === "/") {
      window.location.reload();
    } else {
      window.location.href = "/";
    }
  };

  const isDropdownActive = secondaryLinks.some((link) =>
    pathname?.startsWith(link.href)
  );

  return (
    <header
      className={[
        "pn-header",
        scrolled ? "pn-header--scrolled" : "pn-header--top",
        hiddenByScroll ? "pn-header--hidden" : "",
      ].join(" ")}
    >
      <div className="pn-inner">
        {/* LEFT BRAND */}
        <div className="pn-brand-wrap">
          <Link
            href="/"
            onClick={handleLogoClick}
            aria-label="Go to Sufian Mustafa homepage"
            className="pn-brand"
          >
            <span className="pn-brand-mark">SM</span>

            <span className="pn-brand-text">
              <span>Sufian {" "} </span>
              <strong> Mustafa</strong>
            </span>
          </Link>
        </div>

        {/* CENTER NAV */}
        <nav className="pn-nav" aria-label="Primary navigation">
          <div className="pn-nav-group">
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`pn-nav-link ${active ? "is-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <span className="pn-divider pn-divider--subtle" aria-hidden="true" />

          {/* STABLE CLICK + HOVER DROPDOWN WITH ZERO-GAP BRIDGE */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <button
              type="button"
              onClick={toggleDropdown}
              className={`pn-nav-link flex items-center gap-1.5 focus:outline-none transition-colors duration-200 ${
                isDropdownActive ? "is-active font-bold" : ""
              }`}
              style={{ background: "none", border: "none", cursor: "pointer" }}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
            >
              <span>More</span>
              <ChevronDown
                size={13}
                strokeWidth={2.5}
                className={`transition-transform duration-200 ease-out ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                style={{ color: isDropdownActive ? "var(--pn-gold)" : "inherit" }}
              />
            </button>

            {/* Zero-gap pt-2 hover bridge prevents accidental mouseleave */}
            <div
              role="menu"
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleCloseDropdown}
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 w-44 z-50 transition-all duration-200 ease-out ${
                dropdownOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-1 pointer-events-none"
              }`}
            >
              <div className="rounded-xl border border-amber-500/15 bg-white/95 p-1.5 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#080f22]/95">
                {secondaryLinks.map((item) => {
                  const active = pathname?.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className={`block rounded-lg px-3 py-2 text-[13px] font-semibold text-slate-600 transition-colors duration-150 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white ${
                        active
                          ? "bg-amber-500/10 !text-amber-600 dark:!text-amber-400"
                          : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <span className="pn-divider" aria-hidden="true" />

          <div className="pn-nav-group pn-eco-group">
            {ecosystemLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pn-eco-link"
              >
                <span className="pn-eco-dot" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </nav>

        {/* RIGHT CTA */}
        <div className="pn-cta-wrap">
          <Link href="/contact" className="pn-cta">
            <span>Work With Me</span>
            <ArrowUpRight size={14} strokeWidth={2.65} />
          </Link>
        </div>

        {/* MOBILE HAMBURGER */}
        <div className="pn-mobile-wrap">
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="pn-menu-button"
          >
            {open ? <X size={20} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* MOBILE PANEL */}
      <div className={`pn-mobile-panel ${open ? "is-open" : ""}`}>
        <div className="pn-mobile-inner">
          {[...navLinks, ...secondaryLinks, ...ecosystemLinks].map((item) => {
            const external = item.external || item.href.startsWith("http");

            const active =
              !external &&
              (item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href));

            const Comp = external ? "a" : Link;

            return (
              <Comp
                key={item.href}
                href={item.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={`pn-mobile-link ${active ? "is-active" : ""}`}
              >
                <span>
                  {external && <span className="pn-eco-dot" aria-hidden="true" />}
                  {item.label}
                </span>

                {external && <ArrowUpRight size={14} strokeWidth={2.65} />}
              </Comp>
            );
          })}

          <Link href="/contact" className="pn-mobile-cta">
            <span>Work With Me</span>
            <ArrowUpRight size={14} strokeWidth={2.65} />
          </Link>
        </div>
      </div>
    </header>
  );
}
