import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Rubanda Gorilla Action and Development Group", template: "%s | Rubanda Gorilla Action" },
  description: "Protecting mountain gorillas, restoring forests, and empowering communities around Bwindi Impenetrable National Park, Rubanda District, Uganda.",
  keywords: ["Rubanda", "Bwindi", "mountain gorilla", "Uganda conservation", "community development", "gorilla trekking"],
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