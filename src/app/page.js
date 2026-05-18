import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Principles } from "@/sections/Principles";
import { District } from "@/sections/District";
import { WhyMatters } from "@/sections/WhyMatters";
import { Endorsements } from "@/sections/Endorsements";
import { VoteDate } from "@/sections/VoteDate";
import { FAQ } from "@/sections/FAQ";
import { CTA } from "@/sections/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Principles />
      <District />
      <WhyMatters />
      <Endorsements />
      <VoteDate />
      <FAQ />
      <CTA />
    </main>
  );
}
