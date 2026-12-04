"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Reveal3D,
} from "./Motion3D";

export default function MetricsTestimonials() {
  const stats = [
    {
      value: "16x",
      label: "Faster time-to-insight",
      description: "From raw meeting notes to connected canvas deliverables.",
    },
    {
      value: "6-in-1",
      label: "Consolidated tools",
      description: "Replaces disjointed Notion, Miro, Airtable, Pitch & n8n subscriptions.",
    },
    {
      value: "80%",
      label: "Less time switching tabs",
      description: "Keep all context in one spatial whiteboard & document space.",
    },
    {
      value: "4.8 hrs",
      label: "Saved per builder / week",
      description: "Through automated node workflows and multimodal AI canvas tasks.",
    },
  ];

  const testimonials = [
    {
      quote:
        "Nexio replaced three separate subscriptions for our product team within 48 hours. The ability to write a spec doc, drag parts of it into a spatial architecture diagram, and trigger AI workflows is something no other tool can do.",
      name: "Marcus Vance",
      title: "VP of Product @ HyperScale AI",
      avatar: "MV",
      avatarBg: "bg-white text-black",
    },
    {
      quote:
        "Our engineers were skeptical of another workspace until they realized it runs on local SQLite with zero latency and full offline support. Plus, writing custom TypeScript nodes for our internal pipelines took 15 minutes.",
      name: "Sophia Zhang",
      title: "Staff Infrastructure Engineer @ CloudCore",
      avatar: "SZ",
      avatarBg: "bg-white text-black",
    },
    {
      quote:
        "Turning meeting transcripts directly into actionable Kanban boards and presentation decks on one infinite canvas has completely transformed our Monday sprint rituals.",
      name: "Julian Rivera",
      title: "Co-Founder & CTO @ VectorWorks",
      avatar: "JR",
      avatarBg: "bg-white text-black",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="py-24 md:py-32 bg-gradient-to-b from-[#ffedd5]/55 via-white to-[#fff7ed] relative border-t border-orange-200/70 overflow-hidden"
    >
      <div className="strand-container">
        {/* Metric Stats Banner */}
        <PerspectiveStage perspective={1400}>
        <Reveal3D className="mb-20">
          <Tilt3DCard intensity={4} glowColor="rgba(251, 146, 60, 0.16)" className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-8 rounded-xl bg-white border border-orange-200/80">
            {stats.map((stat, i) => (
              <Layer3D key={i} z={16} className="space-y-1 sm:space-y-2 border-r border-orange-100 last:border-r-0 pr-4">
                <div className="text-3xl sm:text-4xl md:text-5xl font-normal text-orange-600 font-mono tracking-tight tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs font-medium font-mono text-[#1c1917]">{stat.label}</div>
                <p className="text-xs text-[#57534e] line-clamp-2 leading-relaxed">
                  {stat.description}
                </p>
              </Layer3D>
            ))}
          </Tilt3DCard>
        </Reveal3D>

        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white border border-orange-200 text-xs font-mono text-orange-700 shadow-sm">
            <span>Verified developer impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.03em] text-[#1c1917]">
            Loved by technical builders &amp;{" "}
            <span className="font-serif italic font-normal text-orange-600">
              high-velocity teams.
            </span>
          </h2>
          <p className="text-sm md:text-base text-[#57534e] leading-relaxed">
            See how forward-thinking engineering organizations and product leaders build their knowledge operating systems on Nexio.
          </p>
        </div>

        {/* Testimonials 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 preserve-3d">
          {testimonials.map((item, index) => (
            <Reveal3D key={index} delay={index * 0.09} className="h-full">
              <Tilt3DCard
                intensity={7}
                float
                floatDelay={index * 0.4}
                glowColor="rgba(251, 146, 60, 0.16)"
                className="h-full p-6 sm:p-7 rounded-xl bg-white border border-orange-200/80 hover:border-orange-300 transition-colors flex flex-col justify-between"
              >
                <Layer3D z={16}>
                  <Quote className="w-5 h-5 text-orange-400 mb-4" />
                  <p className="text-sm text-[#57534e] leading-relaxed mb-6 font-normal">
                    &quot;{item.quote}&quot;
                  </p>
                </Layer3D>

                <Layer3D z={12} className="pt-4 border-t border-orange-100 flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full bg-orange-100 text-orange-700 border border-orange-200 font-mono text-xs font-medium flex items-center justify-center flex-shrink-0"
                  >
                    {item.avatar}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#1c1917]">{item.name}</div>
                    <div className="text-[11px] font-mono text-[#78716c]">{item.title}</div>
                  </div>
                </Layer3D>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
        </PerspectiveStage>
      </div>
    </motion.section>
  );
}
