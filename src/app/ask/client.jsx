"use client";

import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import {
  Input,
  Textarea,
  Select,
  Checkbox,
} from "@/components/form/FormField";
import { fadeUpAfter } from "@/animations/motion";

export function AskForm() {
  return (
    <RevealSection
      id="form"
      className="bg-parchment"
      innerClassName="mx-auto max-w-3xl px-5 sm:px-8 py-24 sm:py-32"
    >
      <Eyebrow accent="rust">A question for Marcus</Eyebrow>
      <h2 className="mt-5 font-display text-4xl leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
        <RevealText>Write it plainly.</RevealText>
      </h2>
      <motion.p
        variants={fadeUpAfter(0.6)}
        className="mt-6 max-w-2xl text-base text-ink-soft sm:text-lg"
      >
        Use a real name or a pseudonym — your choice. We never publish your
        question without permission.
      </motion.p>

      <motion.form
        variants={fadeUpAfter(0.75)}
        className="mt-12 space-y-8"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Question received — thanks for writing in.");
        }}
      >
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
          <Input
            label="Name or pseudonym"
            name="name"
            placeholder="Jane Doe · or a pseudonym"
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="you@idaho.gov"
            required
          />
          <Input
            label="Phone (optional)"
            name="phone"
            type="tel"
            placeholder="(208) 555-0199"
          />
          <Input
            label="Location"
            name="location"
            placeholder="Street, neighborhood, or city"
          />
        </div>

        <Select label="Category" name="category" required defaultValue="">
          <option value="" disabled>Select…</option>
          <option>The bench / judicial role</option>
          <option>Constitutional interpretation</option>
          <option>The Fourth District</option>
          <option>Marcus's record</option>
          <option>Campaign logistics</option>
          <option>Other</option>
        </Select>

        <Input
          label="Subject"
          name="subject"
          placeholder="A one-line summary of your question"
          required
        />

        <Textarea
          label="Your question"
          name="description"
          rows={6}
          placeholder="Ask Marcus anything — about the bench, the Constitution, the district, or his record."
          required
        />

        <Checkbox
          name="sms_updates"
          label="Send me campaign updates and Marcus's response by email."
        />

        <div className="pt-2">
          <Button type="submit" variant="primary">
            Send the Question
          </Button>
        </div>
      </motion.form>
    </RevealSection>
  );
}
