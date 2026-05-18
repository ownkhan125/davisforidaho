import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Not Found — Davis for Idaho",
};

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-parchment px-5 py-32 sm:px-8">
      <div className="mx-auto max-w-xl text-center">
        <div className="font-display text-[10rem] leading-none text-evergreen sm:text-[12rem]">
          404
        </div>
        <div className="mt-2 text-[10px] uppercase tracking-[0.32em] text-rust">
          Page not found
        </div>
        <h1 className="mt-6 font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
          We couldn&apos;t find that one.
        </h1>
        <p className="mt-6 text-base text-ink-soft sm:text-lg">
          The page may have moved or never existed. Try the homepage or jump
          straight to a working route.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="primary">
            Back Home
          </Button>
          <Button href="/events" variant="ghost">
            See Events
          </Button>
        </div>
      </div>
    </main>
  );
}
