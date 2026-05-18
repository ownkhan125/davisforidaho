import { PageHero } from "@/components/ui/PageHero";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata = {
  title: "Privacy Policy — Davis for Idaho",
  description: "How Davis For Idaho collects, uses, and protects your information.",
};

const SECTIONS = [
  {
    heading: "Information We Collect",
    paragraphs: [
      "We collect information you provide directly — name, email, phone, address, employer, occupation, and any messages you send to the campaign.",
      "We also collect basic technical information about your visit (IP address, browser type, pages viewed) using standard server logs and analytics.",
    ],
  },
  {
    heading: "How We Use Your Information",
    paragraphs: [
      "We use your information to operate the campaign — to keep you informed about events, ask for support, send updates, and comply with election law reporting requirements.",
      "We never sell, rent, or trade your personal information to third parties.",
    ],
  },
  {
    heading: "Text Messaging & TCPA Consent",
    paragraphs: [
      "By providing your phone number and checking the SMS opt-in box, you consent to receive recurring autodialed marketing and campaign-related text messages from Davis For Idaho.",
      "Message frequency varies. Message and data rates may apply. Reply STOP at any time to unsubscribe; reply HELP for help.",
    ],
  },
  {
    heading: "Information Sharing",
    paragraphs: [
      "We may share information with service providers who help us run the campaign (email delivery, payment processing, analytics) under contractual confidentiality terms.",
      "We may also disclose information when required by law or to comply with election law reporting.",
    ],
  },
  {
    heading: "Data Security",
    paragraphs: [
      "We use industry-standard administrative, technical, and physical safeguards. No method is 100% secure; we cannot guarantee absolute security but we work hard to protect your information.",
    ],
  },
  {
    heading: "Your Rights",
    paragraphs: [
      "You may request access, correction, or deletion of your personal information by contacting us at privacy@davisforidaho.com. You may unsubscribe from communications at any time using the link in any campaign email.",
    ],
  },
  {
    heading: "Contact Us",
    paragraphs: [
      "Questions about this policy? Email privacy@davisforidaho.com or write to Davis For Idaho, P.O. Box 240118, Boise, ID 83724.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy."
        subtitle="What we collect, why, and how we keep it safe — in plain English."
      />
      <LegalPage updated="February 14, 2026" sections={SECTIONS} />
    </main>
  );
}
