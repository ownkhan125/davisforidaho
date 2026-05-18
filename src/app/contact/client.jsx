"use client";

import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, Checkbox } from "@/components/form/FormField";
import { fadeUpAfter } from "@/animations/motion";

const DOORS = [
  {
    n: "I",
    title: "Campaign Inquiries",
    body: "Press, scheduling, and general questions.",
    contact: "hello@davisforidaho.com",
  },
  {
    n: "II",
    title: "Volunteer",
    body: "Door-knocking, phone banking, event crew.",
    contact: "volunteer@davisforidaho.com",
  },
  {
    n: "III",
    title: "Host a Stop",
    body: "Open your home for a coffee or fireside.",
    contact: "events@davisforidaho.com",
  },
  {
    n: "IV",
    title: "Press & Media",
    body: "Interview requests, statements, comments.",
    contact: "press@davisforidaho.com",
  },
];

export function ContactSections() {
  return (
    <>
      {/* DOORS GRID */}
      <RevealSection
        className="bg-parchment"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <Eyebrow>Every door to the campaign</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.02] text-ink sm:text-5xl">
          <RevealText>Four ways to reach us.</RevealText>
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
          {DOORS.map((d, i) => (
            <motion.article
              key={d.n}
              variants={fadeUpAfter(0.5 + i * 0.08)}
              className="group bg-parchment p-7 sm:p-8 transition-colors duration-500 hover:bg-bg-deep"
            >
              <div className="font-display text-xs tracking-[0.3em] text-rust">
                {d.n}
              </div>
              <h3 className="mt-5 font-display text-xl text-ink sm:text-2xl">
                {d.title}
              </h3>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed">{d.body}</p>
              <a
                href={`mailto:${d.contact}`}
                className="mt-5 inline-block break-all text-sm text-evergreen hover:text-rust transition-colors"
              >
                {d.contact}
              </a>
            </motion.article>
          ))}
        </div>
      </RevealSection>

      {/* LETTER FORM */}
      <RevealSection
        id="letter"
        className="bg-bg-deep"
        innerClassName="mx-auto max-w-3xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <Eyebrow accent="rust">A letter to the candidate</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
          <RevealText>Send the letter.</RevealText>
        </h2>

        <motion.form
          variants={fadeUpAfter(0.6)}
          className="mt-12 space-y-8"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thanks — we'll respond within two business days.");
          }}
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <Input label="First name" name="firstName" placeholder="Jane" required />
            <Input label="Last name" name="lastName" placeholder="Doe" required />
            <Input label="Email" name="email" type="email" placeholder="you@idaho.gov" required />
            <Input label="Phone (optional)" name="phone" type="tel" placeholder="(208) 555-0199" />
          </div>
          <Textarea
            label="Message"
            name="message"
            rows={6}
            placeholder="Tell Marcus what's on your mind…"
            required
          />
          <Checkbox
            name="sms_updates"
            label="Send me campaign updates by email. Standard rates apply for SMS if added later."
          />
          <div className="pt-2">
            <Button type="submit" variant="primary">
              Send the Letter
            </Button>
          </div>
        </motion.form>

        <motion.p
          variants={fadeUpAfter(0.85)}
          className="mt-12 border-t border-border pt-8 text-sm text-ink-muted"
        >
          Prefer to call? <span className="text-ink">(208) 555-0199</span> ·
          Mail? <span className="text-ink">P.O. Box 240118, Boise, ID 83724</span>
        </motion.p>
      </RevealSection>
    </>
  );
}
