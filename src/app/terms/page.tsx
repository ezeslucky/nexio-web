import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | Nexio",
  description:
    "Read the Nexio Terms of Service governing the use of Nexio websites, cloud collaboration services, and open-source software.",
  alternates: {
    canonical: "https://www.technexio.me/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white-orange-mix text-[#1c1917] flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 strand-container max-w-4xl">
        <div className="mb-10">
          <div className="text-xs font-mono tracking-widest text-orange-600 uppercase font-semibold mb-2">
            LEGAL AGREEMENTS
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1c1917] mb-4">
            Terms of Service
          </h1>
          <p className="text-sm text-[#78716c]">
            Last updated: November 30, 2026
          </p>
        </div>

        <div className="space-y-8 text-sm text-[#57534e] leading-relaxed">
          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">1. Open Source License</h2>
            <p>
              Nexio core source code is distributed under the Apache License, Version 2.0. You are free to inspect, modify, and self-host the application subject to the conditions of the Apache 2.0 license.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">2. Hosted Cloud Services</h2>
            <p>
              By accessing or using the hosted Nexio web application at technexio.me or app.technexio.me, you agree to comply with applicable laws and avoid unauthorized reverse engineering, automated denial of service attacks, or interference with service availability.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">3. User Content &amp; Intellectual Property</h2>
            <p>
              You retain 100% ownership of all text, documents, diagrams, canvas elements, and files created in Nexio. We do not claim any intellectual property rights over your workspace content.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">4. Limitation of Liability</h2>
            <p>
              Nexio is provided &ldquo;as is&rdquo;, without warranty of any kind, express or implied. In no event shall the authors or copyright holders be liable for any claim, damages, or other liability.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
