"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/animations/gsap";
import { Button } from "@/components/ui/Button";
import { HeroBackdrop } from "@/components/ui/HeroBackdrop";

export function Hero() {
  // Parallax for the radial backdrop
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 160]);
  const bgOpacity = useTransform(scrollY, [0, 600], [1, 0.35]);

  const scopeRef = useGsap((scope) => {
    const tl = gsap.timeline({ delay: 0.2 });

    // 1. Hairlines & vertical accent rail
    tl.fromTo(
      scope.querySelectorAll("[data-line]"),
      {
        scaleX: (i, el) => (el.dataset.dir === "y" ? 1 : 0),
        scaleY: (i, el) => (el.dataset.dir === "y" ? 0 : 1),
      },
      {
        scaleX: 1,
        scaleY: 1,
        duration: 0.95,
        ease: "expo.out",
        stagger: 0.08,
      },
    );

    // 2. Eyebrow + meta
    tl.from(
      scope.querySelectorAll("[data-fade]"),
      { y: 14, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.07 },
      "-=0.55",
    );

    // 3. Hero name letter rise (physics-like overshoot)
    tl.from(
      scope.querySelectorAll("[data-hero-char]"),
      {
        yPercent: 115,
        duration: 1.15,
        ease: "expo.out",
        stagger: 0.035,
      },
      "-=0.5",
    );

    // 4. Tagline + CTAs with inertia/spring feel
    tl.from(
      scope.querySelectorAll("[data-after]"),
      {
        y: 26,
        opacity: 0,
        duration: 0.85,
        ease: "back.out(1.1)",
        stagger: 0.14,
      },
      "-=0.6",
    );

  }, []);

  const splitWord = (word) =>
    word.split("").map((ch, i) => (
      <span
        key={`${word}-${i}`}
        className="reveal-clip"
        style={{ lineHeight: 0.95 }}
      >
        <span data-hero-char className="inline-block">
          {ch}
        </span>
      </span>
    ));

  return (
    <section
      id="top"
      ref={scopeRef}
      className="relative overflow-hidden bg-parchment"
    >
      {/* Parallax cinematic backdrop */}
      <motion.div
        style={{ y: bgY, opacity: bgOpacity }}
        className="pointer-events-none absolute inset-0"
      >
        <HeroBackdrop />
      </motion.div>

      {/* Vertical accent rail on the right (desktop) */}
      <span
        data-line
        data-dir="y"
        style={{ transformOrigin: "50% 0%" }}
        className="pointer-events-none absolute right-8 top-24 bottom-10 hidden w-px bg-border md:block"
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-5 pt-32 pb-12 sm:px-8 sm:pt-40 lg:pt-44">
        {/* Eyebrow row */}
        <div className="relative">
          <span
            data-line
            style={{ transformOrigin: "0% 50%" }}
            className="absolute left-0 right-0 top-0 h-px bg-border"
          />
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <div
              data-fade
              className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-ink-muted"
            >
              <span
                data-line
                style={{ transformOrigin: "0% 50%" }}
                className="inline-block h-px w-7 bg-rust"
              />
              <span>Fourth Judicial District · Idaho</span>
            </div>
            <div
              data-fade
              className="hidden sm:inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-ink-faint"
            >
              <span>Election</span>
              <span className="text-evergreen">May 19, 2026</span>
            </div>
          </div>
        </div>

        {/* Main name — large display serif */}
        <div className="my-16 sm:my-20 lg:my-24">
          <h1 className="font-display text-[18vw] leading-[0.92] tracking-[-0.04em] text-ink sm:text-[14vw] lg:text-[11rem]">
            <span className="block">{splitWord("Marcus")}</span>
            <span className="block">
              {splitWord("Davis")}
              <span className="text-rust">.</span>
            </span>
          </h1>
        </div>

        {/* Bottom grid: tagline left, CTA right */}
        <div className="relative">
          <span
            data-line
            style={{ transformOrigin: "100% 50%" }}
            className="absolute left-0 right-0 top-0 h-px bg-border"
          />
          <div className="grid grid-cols-1 gap-10 pt-10 lg:grid-cols-12 lg:gap-8">
            <div data-after className="lg:col-span-7">
              <p className="max-w-xl text-balance text-lg font-light leading-relaxed text-ink-soft sm:text-xl">
                Career federal and state prosecutor committed to{" "}
                <span className="text-evergreen font-medium">fairness</span>,{" "}
                <span className="text-evergreen font-medium">integrity</span>,
                and the rule of law for Ada, Boise, Elmore, and Valley
                Counties.
              </p>
            </div>
            <div
              data-after
              className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end"
            >
              <Button href="/about" variant="primary">
                Meet Marcus
              </Button>
              <Button href="/volunteer" variant="ghost">
                Pledge Your Vote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
