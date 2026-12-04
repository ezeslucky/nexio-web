import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Nexio",
  description:
    "Nexio Privacy Policy: local-first by design, zero sale of personal data, and transparent data practices.",
  alternates: {
    canonical: "https://www.technexio.me/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white-orange-mix text-[#1c1917] flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 strand-container max-w-4xl">
        <div className="mb-10">
          <div className="text-xs font-mono tracking-widest text-orange-600 uppercase font-semibold mb-2">
            DATA PRIVACY &amp; TRANSPARENCY
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1c1917] mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#78716c]">
            Last updated: November 30, 2026
          </p>
        </div>

        <div className="space-y-8 text-sm text-[#57534e] leading-relaxed">
          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">1. Local-First by Design</h2>
            <p>
              Nexio stores workspace data locally on your device. We do not track, read, or monetize your documents, canvas whiteboards, or database contents. When self-hosted, all telemetry can be completely disabled with zero cloud phone-home pings.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">2. Information We Collect</h2>
            <p className="mb-3">
              If you subscribe to our newsletter or sign in using OAuth (Google / GitHub), we collect your email address and basic profile info solely to provide access to your account and send product updates you explicitly requested.
            </p>
            <p>
              We never sell, rent, or share personal information with third-party advertisers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">3. AI Provider Privacy</h2>
            <p>
              When invoking third-party AI models (e.g. OpenAI, Anthropic, Fal AI), queries are transmitted to the respective API provider under their data privacy terms. When running local models (Ollama, LM Studio), all inference stays 100% on your local hardware.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">4. Cookies &amp; Storage</h2>
            <p>
              We use strictly necessary cookies for session management and authentication on app.technexio.me. We do not use intrusive cross-site tracking cookies.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
