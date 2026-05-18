import { PageHero } from "@/components/ui/PageHero";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata = {
  title: "Terms & Conditions — Davis for Idaho",
  description: "Terms governing your use of the Davis For Idaho website.",
};

const SECTIONS = [
  {
    heading: "About the Website",
    paragraphs: [
      "This website is operated by Davis For Idaho, a political campaign committee. By using this site, you agree to these terms.",
    ],
  },
  {
    heading: "Use of the Website",
    paragraphs: [
      "You agree to use the site only for lawful purposes and in a way that does not infringe the rights of, restrict, or inhibit anyone else's use.",
    ],
  },
  {
    heading: "Volunteer Information",
    paragraphs: [
      "When you sign up to volunteer you may be contacted by the campaign about activities, events, and opportunities to participate. You may unsubscribe at any time.",
    ],
  },
  {
    heading: "Donations",
    paragraphs: [
      "All contributions are subject to Idaho election law. Contributions to political campaigns are not deductible as charitable contributions for federal income tax purposes.",
      "Federal law requires us to use best efforts to collect and report the name, mailing address, occupation, and employer of individuals whose contributions exceed $200 in an election cycle.",
    ],
  },
  {
    heading: "SMS and Text Message Communications",
    paragraphs: [
      "If you opt in to text messaging, you consent to recurring autodialed marketing and campaign messages. Message frequency varies. Reply STOP to unsubscribe.",
    ],
  },
  {
    heading: "Intellectual Property",
    paragraphs: [
      "All content on this site — text, graphics, logos, images — is the property of Davis For Idaho or its licensors and is protected by U.S. copyright law.",
    ],
  },
  {
    heading: "Google reCAPTCHA",
    paragraphs: [
      "This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.",
    ],
  },
  {
    heading: "Disclaimer",
    paragraphs: [
      "Information on this site is provided 'as is' without warranty of any kind. We do not guarantee accuracy or completeness.",
    ],
  },
  {
    heading: "Limitation of Liability",
    paragraphs: [
      "Davis For Idaho will not be liable for any indirect, incidental, or consequential damages arising from your use of the site.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions."
        subtitle="The terms governing your use of davisforidaho.com."
      />
      <LegalPage updated="February 14, 2026" sections={SECTIONS} />
    </main>
  );
}
