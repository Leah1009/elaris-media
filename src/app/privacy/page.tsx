import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CookieNotice from "@/components/CookieNotice";
import PrivacyContent from "@/components/legal/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy — Elaris Media",
  description: "How Elaris Media collects, uses, and protects your information on elarismedia.net.",
  alternates: { canonical: "https://elarismedia.net/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <PrivacyContent />
      <Footer />
      <FloatingWhatsApp />
      <CookieNotice />
    </>
  );
}
