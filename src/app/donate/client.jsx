"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Input, Checkbox, Select } from "@/components/form/FormField";
import { fadeUpAfter } from "@/animations/motion";
import { cn } from "@/utils/cn";

const PRESET_AMOUNTS = [25, 50, 100, 250, 500, 1000];

export function DonateSections() {
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState("");
  const [recurring, setRecurring] = useState(false);

  return (
    <>
      {/* AMOUNT PICKER + FORM */}
      <RevealSection
        id="amounts"
        className="bg-parchment"
        innerClassName="mx-auto max-w-5xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <Eyebrow accent="rust">Secure checkout</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
          <RevealText>Pick an amount.</RevealText>
        </h2>

        <motion.div
          variants={fadeUpAfter(0.55)}
          className="mt-12 grid grid-cols-3 gap-px bg-border sm:grid-cols-6"
        >
          {PRESET_AMOUNTS.map((a) => {
            const selected = amount === a && !custom;
            return (
              <button
                key={a}
                type="button"
                onClick={() => {
                  setAmount(a);
                  setCustom("");
                }}
                className={cn(
                  "group relative py-8 transition-colors duration-500",
                  selected
                    ? "bg-evergreen text-bg hover:bg-evergreen-soft"
                    : "bg-parchment text-ink hover:bg-bg-deep",
                )}
              >
                <div className="font-display text-3xl sm:text-4xl">${a}</div>
                <div
                  className={cn(
                    "mt-1 text-[10px] uppercase tracking-[0.22em]",
                    selected ? "text-bg/75" : "text-ink-muted",
                  )}
                >
                  {a < 50 ? "Postcards" : a < 250 ? "Door lit" : a < 1000 ? "Phonebank" : "Maxed out"}
                </div>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          variants={fadeUpAfter(0.7)}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <Input
            label="Custom amount ($)"
            type="number"
            min="1"
            placeholder="100"
            value={custom}
            onChange={(e) => {
              setCustom(e.target.value);
              setAmount(Number(e.target.value) || 0);
            }}
            className="max-w-xs"
          />
          <Checkbox
            label="Make this a monthly contribution"
            checked={recurring}
            onChange={(e) => setRecurring(e.target.checked)}
            className="pt-7"
          />
        </motion.div>

        <motion.form
          variants={fadeUpAfter(0.85)}
          onSubmit={(e) => {
            e.preventDefault();
            alert(`Thank you for contributing $${amount}${recurring ? "/mo" : ""}.`);
          }}
          className="mt-14 space-y-8 border-t border-border pt-12"
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <Input label="First name" name="firstName" placeholder="Jane" required />
            <Input label="Last name" name="lastName" placeholder="Doe" required />
            <Input label="Email" name="email" type="email" placeholder="you@idaho.gov" required />
            <Input label="Phone" name="phone" type="tel" placeholder="(208) 555-0199" />
            <Input label="Mailing address" name="address" placeholder="123 Main St" required />
            <Input label="City" name="city" placeholder="Boise" required />
            <Input label="Zip" name="zip" placeholder="83702" required />
            <Select label="State" name="state" defaultValue="ID" required>
              <option>ID</option>
              <option>OR</option>
              <option>WA</option>
              <option>MT</option>
              <option>UT</option>
              <option>NV</option>
              <option>WY</option>
              <option>Other</option>
            </Select>
            <Input label="Employer" name="employer" placeholder="Required by election law" required />
            <Input label="Occupation" name="occupation" placeholder="Required by election law" required />
          </div>

          <p className="text-xs text-ink-muted">
            Federal law requires us to report the name, address, occupation, and
            employer of any individual whose contributions aggregate over $200 in
            an election cycle.
          </p>

          <Button type="submit" variant="primary">
            Contribute ${amount || 0}{recurring ? " / month" : ""}
          </Button>
        </motion.form>
      </RevealSection>

      {/* OTHER WAYS */}
      <RevealSection
        className="bg-bg-deep"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <Eyebrow>Other ways to give</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.02] text-ink sm:text-5xl">
          <RevealText>The old ways still work.</RevealText>
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-px bg-border md:grid-cols-2">
          {[
            {
              label: "By mail",
              body: "Make checks payable to Davis For Idaho.",
              detail: "Davis For Idaho · P.O. Box 240118 · Boise, ID 83724",
            },
            {
              label: "Venmo",
              body: "Scan or send to the campaign handle.",
              detail: "@Davis-For-Idaho",
            },
          ].map((c) => (
            <motion.div
              key={c.label}
              variants={fadeUpAfter(0.5)}
              className="bg-bg-deep p-8 sm:p-10"
            >
              <div className="text-[10px] uppercase tracking-[0.22em] text-rust">
                {c.label}
              </div>
              <h3 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
                {c.body}
              </h3>
              <p className="mt-5 font-mono text-sm text-ink-soft">{c.detail}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-10 text-xs text-ink-muted">
          Contributions to Davis For Idaho are not tax-deductible as charitable
          contributions for federal income tax purposes. Paid for by Davis For
          Idaho.
        </p>
      </RevealSection>
    </>
  );
}
