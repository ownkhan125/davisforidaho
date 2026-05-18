"use client";

import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Input, Textarea, Select, Checkbox } from "@/components/form/FormField";
import { fadeUpAfter } from "@/animations/motion";

const WAYS = [
  {
    n: "I",
    title: "Door Knocking",
    body:
      "Walk turf in pairs. We provide route, lit, training, and snacks — you bring comfortable shoes.",
  },
  {
    n: "II",
    title: "Phone Banking",
    body:
      "Conversation guides + a quiet hour from home. Best for evenings and weekends.",
  },
  {
    n: "III",
    title: "Event Crew",
    body:
      "Setup, registration, greeting, breakdown. Where the campaign actually runs.",
  },
  {
    n: "IV",
    title: "Data & Research",
    body:
      "Have a spreadsheet brain? Help us track voters, turf, and the legal-history library.",
  },
  {
    n: "V",
    title: "Host an Event",
    body:
      "Open your home for a coffee or fireside. Small group, real conversation.",
  },
  {
    n: "VI",
    title: "Yard Signs & Lit Drops",
    body:
      "Distribute signs in your neighborhood, drop lit at strategic windows.",
  },
];

const CAUSES = [
  "Door knocking",
  "Phone banking",
  "Event crew",
  "Data & research",
  "Host an event",
  "Yard signs",
  "Translation (Spanish)",
  "Anywhere I'm needed",
];

export function VolunteerSections() {
  return (
    <>
      {/* SIX WAYS GRID */}
      <RevealSection
        className="bg-parchment"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <div className="max-w-3xl">
          <Eyebrow accent="rust">Where you fit</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            <RevealText>Six ways to lean in.</RevealText>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          {WAYS.map((w, i) => (
            <motion.article
              key={w.n}
              variants={fadeUpAfter(0.5 + i * 0.08)}
              className="group bg-parchment p-7 sm:p-8 transition-colors duration-500 hover:bg-bg-deep"
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-xs tracking-[0.3em] text-rust">
                  {w.n}
                </span>
                <ArrowIcon
                  dir="up-right"
                  strokeWidth={1.4}
                  className="h-4 w-4 text-ink-faint transition-all duration-500 group-hover:-rotate-12 group-hover:text-evergreen"
                />
              </div>
              <h3 className="mt-6 font-display text-xl leading-tight text-ink sm:text-2xl">
                {w.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {w.body}
              </p>
            </motion.article>
          ))}
        </div>
      </RevealSection>

      {/* SIGN UP FORM */}
      <RevealSection
        id="signup"
        className="bg-bg-deep"
        innerClassName="mx-auto max-w-4xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <Eyebrow accent="rust">Enlist in the final push</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
          <RevealText>Sign your name.</RevealText>
        </h2>
        <motion.p
          variants={fadeUpAfter(0.6)}
          className="mt-6 max-w-2xl text-base text-ink-soft sm:text-lg"
        >
          We use your information only for the campaign — never sold, never shared.
        </motion.p>

        <motion.form
          variants={fadeUpAfter(0.75)}
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thanks — we'll be in touch this week.");
          }}
          className="mt-14 space-y-12"
        >
          {/* Identity */}
          <fieldset className="space-y-6">
            <legend className="mb-4 text-[10px] uppercase tracking-[0.22em] text-rust">
              Identity
            </legend>
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              <Input label="First name" name="firstName" placeholder="Jane" required />
              <Input label="Last name" name="lastName" placeholder="Doe" required />
              <Input label="Email" name="email" type="email" placeholder="you@idaho.gov" required />
              <Input label="Phone" name="phone" type="tel" placeholder="(208) 555-0199" />
              <Input label="Zip code" name="zipCode" placeholder="83702" required />
              <Select label="County" name="county" required defaultValue="">
                <option value="" disabled>Select…</option>
                <option>Ada</option>
                <option>Boise</option>
                <option>Elmore</option>
                <option>Valley</option>
                <option>Other</option>
              </Select>
            </div>
          </fieldset>

          {/* Voter info */}
          <fieldset className="space-y-6">
            <legend className="mb-4 text-[10px] uppercase tracking-[0.22em] text-rust">
              Voter info
            </legend>
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              <Select label="Registered to vote in Idaho?" name="registered" required defaultValue="">
                <option value="" disabled>Select…</option>
                <option>Yes</option>
                <option>No — help me register</option>
                <option>Not sure</option>
              </Select>
              <Select label="Campaign experience" name="experience" defaultValue="">
                <option value="" disabled>Select…</option>
                <option>None — first time</option>
                <option>A little</option>
                <option>Lots</option>
              </Select>
            </div>
          </fieldset>

          {/* Causes */}
          <fieldset>
            <legend className="mb-4 text-[10px] uppercase tracking-[0.22em] text-rust">
              How would you like to help?
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CAUSES.map((c) => (
                <Checkbox key={c} name="ways[]" value={c} label={c} />
              ))}
            </div>
          </fieldset>

          {/* Availability */}
          <fieldset className="space-y-6">
            <Select label="Typical availability" name="availability" required defaultValue="">
              <option value="" disabled>Select…</option>
              <option>Weekday mornings</option>
              <option>Weekday evenings</option>
              <option>Saturday</option>
              <option>Sunday</option>
              <option>Flexible</option>
            </Select>

            <Textarea
              label="Issues you care about"
              name="issues"
              placeholder="Courtroom fairness, public safety, veterans, constitutional interpretation…"
              rows={3}
            />
            <Textarea
              label="Anything else?"
              name="notes"
              placeholder="Skills, languages, mobility notes, or anything the organizer should know."
              rows={3}
            />
          </fieldset>

          <Checkbox
            name="sms_updates"
            label="Send me campaign updates and event reminders by email and text. Message rates may apply."
          />

          <div className="pt-2">
            <Button type="submit" variant="primary">
              Count Me In
            </Button>
          </div>
        </motion.form>
      </RevealSection>
    </>
  );
}
