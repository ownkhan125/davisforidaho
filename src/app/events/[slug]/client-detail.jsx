"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/animations/gsap";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { EventCard } from "@/components/EventCard";
import { Input, Textarea, Checkbox } from "@/components/form/FormField";
import { fadeUpAfter, scaleIn } from "@/animations/motion";

export function EventDetailClient({ event, related }) {
  const bannerRef = useRef(null);
  const { scrollY } = useScroll();
  const bannerY = useTransform(scrollY, [0, 700], [0, 120]);
  const bannerScale = useTransform(scrollY, [0, 700], [1, 1.08]);

  const scopeRef = useGsap((scope) => {
    const tl = gsap.timeline({ delay: 0.25 });
    tl.fromTo(
      scope.querySelectorAll("[data-line]"),
      { scaleX: 0 },
      { scaleX: 1, duration: 0.9, ease: "expo.out", stagger: 0.08 },
    );
    tl.from(
      scope.querySelectorAll("[data-fade]"),
      { y: 22, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.1 },
      "-=0.5",
    );
    tl.from(
      scope.querySelectorAll("[data-banner-char]"),
      { yPercent: 110, duration: 1.05, ease: "expo.out", stagger: 0.04 },
      "-=0.55",
    );
  }, []);

  return (
    <main>
      {/* === HERO BANNER === */}
      <section
        ref={scopeRef}
        className="relative isolate overflow-hidden bg-evergreen text-bg"
      >
        {/* parallax bg image */}
        <motion.div
          aria-hidden="true"
          style={{ y: bannerY, scale: bannerScale }}
          className="absolute inset-0"
        >
          <Image
            src={event.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(165deg, rgba(20,32,26,0.85) 0%, rgba(20,32,26,0.55) 45%, rgba(20,32,26,0.92) 100%)",
            }}
          />
        </motion.div>

        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40">
          <div data-fade>
            <Breadcrumb
              className="!text-bg/60"
              items={[
                { label: "Home", href: "/" },
                { label: "Events", href: "/events" },
                { label: event.title },
              ]}
            />
          </div>

          <div data-fade className="mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 bg-bg/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ink">
              <span className="text-rust">●</span>
              {event.month} {event.day}
            </span>
            <span className="inline-flex items-center bg-rust px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bg">
              {event.tag}
            </span>
          </div>

          <h1 className="mt-6 font-display text-[12vw] leading-[0.95] tracking-tight text-bg sm:text-6xl lg:text-[7rem]">
            {event.title.split(" ").map((w, i) => (
              <span key={i} className="reveal-clip">
                <span data-banner-char className="inline-block pr-3">
                  {w}
                </span>
              </span>
            ))}
          </h1>

          <div
            data-fade
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-bg/20 pt-8 sm:grid-cols-4 sm:gap-8"
          >
            {[
              { l: "When", v: `${event.month} ${event.day}, 2026` },
              { l: "Time", v: event.time },
              { l: "City", v: event.city },
              { l: "Duration", v: event.duration },
            ].map((m) => (
              <div key={m.l}>
                <div className="text-[10px] uppercase tracking-[0.22em] text-bg/55">
                  {m.l}
                </div>
                <div className="mt-2 font-display text-xl text-bg sm:text-2xl">
                  {m.v}
                </div>
              </div>
            ))}
          </div>

          {/* hairlines */}
          <span
            data-line
            style={{ transformOrigin: "0% 50%" }}
            className="absolute left-0 right-0 top-24 h-px bg-bg/20"
          />
          <span
            data-line
            style={{ transformOrigin: "100% 50%" }}
            className="absolute bottom-0 left-0 right-0 h-px bg-bg/20"
          />
        </div>
      </section>

      {/* === ABOUT + SCHEDULE === */}
      <RevealSection
        className="bg-parchment"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-12 lg:gap-20">
          <div className="md:col-span-7">
            <Eyebrow>About the event</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-[1.1] text-ink sm:text-4xl lg:text-5xl">
              <RevealText>{`Why ${event.city.split(",")[0]} — and why now.`}</RevealText>
            </h2>
            <div className="mt-8 space-y-5 max-w-2xl">
              {event.body.map((p, i) => (
                <motion.p
                  key={i}
                  variants={fadeUpAfter(0.5 + i * 0.1)}
                  className="text-base leading-relaxed text-ink-soft sm:text-lg"
                >
                  {p}
                </motion.p>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <Eyebrow accent="rust">Schedule</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-[1.05] text-ink sm:text-4xl">
              <RevealText>The agenda.</RevealText>
            </h2>
            <ol className="mt-8 relative">
              <span className="pointer-events-none absolute left-[9px] top-2 bottom-2 w-px bg-border-strong" />
              {event.schedule.map((s, i) => (
                <motion.li
                  key={i}
                  variants={fadeUpAfter(0.55 + i * 0.1)}
                  className="relative pl-9 pb-6 last:pb-0"
                >
                  <span className="absolute left-0 top-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-evergreen bg-parchment">
                    <span className="block h-1.5 w-1.5 rounded-full bg-evergreen" />
                  </span>
                  <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-rust">
                    {s.time}
                  </div>
                  <div className="mt-1 font-display text-lg text-ink sm:text-xl">
                    {s.title}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </RevealSection>

      {/* === LOCATION === */}
      <RevealSection
        className="bg-bg-deep"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-12 md:items-center">
          <motion.div variants={scaleIn} className="md:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden border border-border bg-evergreen">
              <Image
                src={`https://picsum.photos/seed/location-${event.slug}/1400/900`}
                alt={`${event.city} venue`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-evergreen/55 via-transparent to-transparent" />
              <div className="absolute left-6 bottom-6 inline-flex items-center gap-3 bg-bg/95 px-4 py-2.5">
                <ArrowIcon dir="up-right" strokeWidth={1.4} className="h-3.5 w-3.5 text-evergreen" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink">
                  {event.city}
                </span>
              </div>
            </div>
          </motion.div>
          <div className="md:col-span-5">
            <Eyebrow>Location</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-[1.05] text-ink sm:text-4xl">
              <RevealText>{event.location}</RevealText>
            </h2>
            <motion.address
              variants={fadeUpAfter(0.55)}
              className="not-italic mt-5 text-base leading-relaxed text-ink-soft sm:text-lg"
            >
              {event.address}
            </motion.address>
            <motion.div
              variants={fadeUpAfter(0.7)}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button
                as="a"
                href={`https://maps.google.com/?q=${encodeURIComponent(event.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                Get Directions
              </Button>
              <Button href="/events" variant="ghost">
                All Events
              </Button>
            </motion.div>
          </div>
        </div>
      </RevealSection>

      {/* === REGISTER === */}
      <RevealSection
        id="register"
        className="bg-parchment"
        innerClassName="mx-auto max-w-3xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <Eyebrow accent="rust">RSVP</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
          <RevealText>Save your seat.</RevealText>
        </h2>
        <motion.p
          variants={fadeUpAfter(0.6)}
          className="mt-6 text-base text-ink-soft sm:text-lg"
        >
          Free and open to registered Idaho voters in the Fourth District. We use
          your info only for this event and the campaign — never sold.
        </motion.p>

        <motion.form
          variants={fadeUpAfter(0.75)}
          className="mt-12 space-y-8"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thanks — we'll see you there.");
          }}
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <Input label="First name" name="firstName" placeholder="Jane" required />
            <Input label="Last name" name="lastName" placeholder="Doe" required />
            <Input label="Email" type="email" name="email" placeholder="you@idaho.gov" required />
            <Input label="Phone (optional)" type="tel" name="phone" placeholder="(208) 555-0199" />
            <Input
              label="Number of seats"
              type="number"
              name="seats"
              placeholder="1"
              min="1"
              max="6"
              defaultValue="1"
              required
            />
            <Input label="Zip code" name="zip" placeholder="83702" required />
          </div>

          <Textarea
            label="Anything we should know?"
            name="notes"
            placeholder="Accessibility needs, dietary notes, or questions you'd like to bring."
            rows={4}
          />

          <Checkbox
            name="updates"
            label="Send me campaign updates by email. (Standard rates apply for SMS if added later.)"
          />

          <div className="pt-2">
            <Button type="submit" variant="primary">
              Reserve My Seat
            </Button>
          </div>
        </motion.form>
      </RevealSection>

      {/* === RELATED EVENTS === */}
      <RevealSection
        className="bg-bg-deep"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <div className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow>More on the docket</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-[1.05] text-ink sm:text-4xl lg:text-5xl">
              <RevealText>Other stops on the circuit.</RevealText>
            </h2>
          </div>
          <Link
            href="/events"
            className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-evergreen hover:text-rust transition-colors"
          >
            All events
            <ArrowIcon dir="right" strokeWidth={1.4} className="h-3 w-3" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((e, i) => (
            <EventCard key={e.slug} event={e} index={i} />
          ))}
        </div>
      </RevealSection>
    </main>
  );
}
