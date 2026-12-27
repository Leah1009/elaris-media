import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CookieNotice from "@/components/CookieNotice";
import TermsContent from "@/components/legal/TermsContent";

export const metadata: Metadata = {
  title: "Terms of Service — Elaris Media",
  description: "The terms that govern your use of elarismedia.net and Elaris Media's services.",
  alternates: { canonical: "https://elarismedia.net/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <Nav />
      <TermsContent />
      <Footer />
      <FloatingWhatsApp />
      <CookieNotice />
    </>
  );
}
