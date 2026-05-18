"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error("[GlobalError]:", error);
  }, [error]);

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-parchment px-5 py-32 sm:px-8">
      <div className="mx-auto max-w-xl text-center">
        <div className="text-[10px] uppercase tracking-[0.32em] text-rust">
          Something broke
        </div>
        <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl">
          A page on this side of the bench just gave us a recess.
        </h1>
        <p className="mt-6 text-base text-ink-soft sm:text-lg">
          Try again — or head home and start fresh.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={() => reset()} variant="primary">
            Try Again
          </Button>
          <Button href="/" variant="ghost">
            Back Home
          </Button>
        </div>
      </div>
    </main>
  );
}
