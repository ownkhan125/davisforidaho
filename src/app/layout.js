import { Fraunces, Inter } from "next/font/google";
import { Navbar } from "@/sections/Navbar";
import { Footer } from "@/sections/Footer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  axes: ["opsz", "SOFT"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata = {
  title: "Davis for Idaho — Fourth District Judge",
  description:
    "Marcus Davis is running for Idaho Fourth Judicial District Judge — a career prosecutor committed to fairness, integrity, and the rule of law for Ada, Boise, Elmore, and Valley Counties.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-parchment text-ink antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
