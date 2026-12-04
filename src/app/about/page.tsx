import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us | Nexio",
  description:
    "Learn about Nexio's mission to unify documents, whiteboards, databases, and AI automation on a single open-source infinite canvas.",
  alternates: {
    canonical: "https://www.technexio.me/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white-orange-mix text-[#1c1917] flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 strand-container max-w-4xl">
        <div className="mb-10">
          <div className="text-xs font-mono tracking-widest text-orange-600 uppercase font-semibold mb-2">
            COMPANY &amp; MISSION
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1c1917] mb-4">
            About Nexio
          </h1>
          <p className="text-base text-[#57534e] leading-relaxed">
            We believe productivity tools should liberate thought, not fragment it across dozens of browser tabs and SaaS subscriptions.
          </p>
        </div>

        <div className="space-y-8 text-sm text-[#57534e] leading-relaxed">
          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">Our Vision</h2>
            <p className="mb-3">
              Modern knowledge work is trapped between isolated silos: structured text in Notion, diagrams in Miro, relational data in Airtable, and automations in n8n. Switching between them breaks deep focus and introduces massive friction.
            </p>
            <p>
              Nexio replaces that friction with a unified, local-first infinite canvas. Documents transition seamlessly into whiteboard diagrams, databases live directly beside text, and AI agents collaborate with you as native canvas nodes.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">Open Source &amp; User Sovereignty</h2>
            <p className="mb-3">
              Your thoughts and intellectual property should belong to you forever. Nexio is 100% open-source under the Apache 2.0 license.
            </p>
            <p>
              We prioritize local-first storage: all your data lives on your own machine in standard SQLite files, fully readable offline and effortlessly exportable without proprietary vendor lock-in.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-orange-200/80 surface-3d">
            <h2 className="text-xl font-bold text-[#1c1917] mb-3">Built for Builders</h2>
            <p>
              Created by developers for engineering teams, architects, researchers, and creators. We build in public on GitHub and welcome contributions from around the world.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
