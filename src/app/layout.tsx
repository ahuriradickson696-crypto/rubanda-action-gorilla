import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { org } from "@/lib/org";

export const metadata: Metadata = {
  title: {
    default: `${org.name} (${org.shortName}) — ${org.district}, Uganda`,
    template: `%s | ${org.shortName}`,
  },
  description: `${org.name} (${org.shortName}) is a Community Based Organisation in ${org.district}, Uganda, promoting environmental conservation, disability inclusion, community health, nutrition, education and sustainable development.`,
  keywords: [
    "RUGODE", "Rubanda", "Uganda CBO", "disability inclusion Uganda",
    "environmental conservation Uganda", "community health nutrition",
    "Rubanda District", "ICAD Uganda"
  ],
  openGraph: {
    title: `${org.name} (${org.shortName})`,
    description: org.tagline,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}