"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { cn } from "@/utils/cn";

const LINKS = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "News", href: "/news" },
  { label: "Posts", href: "/social-media-posts" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Donate", href: "/donate" },
  { label: "Ask Davis", href: "/ask" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const isHome = pathname === "/";

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    if (open) document.documentElement.style.overflow = "hidden";
    else document.documentElement.style.overflow = "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled || !isHome
            ? "bg-bg/85 backdrop-blur-md border-b border-border-soft"
            : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Davis for Idaho — home"
          >
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-evergreen text-bg font-display text-base font-semibold ring-1 ring-evergreen/30 transition-transform duration-500 group-hover:scale-105">
              MD
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-lg tracking-tight text-ink">
                Davis<span className="text-rust">.</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                for Idaho
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "group relative inline-flex items-center px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors",
                      active ? "text-evergreen" : "text-ink-soft hover:text-evergreen",
                    )}
                  >
                    <span className="relative">
                      {link.label}
                      <span
                        className={cn(
                          "absolute -bottom-0.5 left-0 h-px bg-evergreen transition-all duration-500 ease-out",
                          active ? "w-full" : "w-0 group-hover:w-full",
                        )}
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right cluster: CTA (md+) + hamburger (<lg) */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button as={Link} href="/volunteer" variant="primary">
                <span className="hidden lg:inline">Join the Campaign</span>
                <span className="lg:hidden">Get Involved</span>
              </Button>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden relative flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-ink"
            >
            <span className="sr-only">Toggle menu</span>
            <span className="relative block h-3 w-5">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-5 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open && "translate-y-[6px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 bottom-0 h-px w-5 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open && "-translate-y-[6px] -rotate-45",
                )}
              />
            </span>
          </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 lg:hidden bg-bg-deep"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0 }}
              transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
              style={{ transformOrigin: "0% 50%" }}
              className="absolute top-[72px] left-0 right-0 h-px bg-border"
            />
            <motion.ul
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                visible: {
                  transition: { delayChildren: 0.35, staggerChildren: 0.06 },
                },
              }}
              className="relative mx-auto flex max-w-7xl flex-col px-5 pt-24 sm:px-8"
            >
              {LINKS.map((link) => (
                <motion.li
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className="border-b border-border-soft"
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between py-5 font-display text-3xl text-ink hover:text-evergreen transition-colors duration-300"
                  >
                    <span>{link.label}</span>
                    <ArrowIcon
                      dir="right"
                      strokeWidth={1.4}
                      className="h-4 w-4 text-ink-faint transition-all duration-500 group-hover:translate-x-1 group-hover:text-rust"
                    />
                  </Link>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="pt-8"
              >
                <Button
                  as={Link}
                  href="/volunteer"
                  variant="primary"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Join the Campaign
                </Button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
