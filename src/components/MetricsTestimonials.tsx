"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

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
      className="py-24 md:py-32 bg-[#0b0d14] relative border-t border-white/[0.08] overflow-hidden"
    >
      <div className="strand-container">
        {/* Metric Stats Banner */}
        <div className="mb-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-8 rounded-xl bg-[#11141c] border border-white/[0.08] shadow-sm">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-1 sm:space-y-2 border-r border-white/[0.08] last:border-r-0 pr-4">
                <div className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#eef0f5] font-mono tracking-tight tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs font-medium font-mono text-[#a3a9b8]">{stat.label}</div>
                <p className="text-xs text-[#7a8296] line-clamp-2 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#11141c] border border-white/[0.08] text-xs font-mono text-[#a3a9b8]">
            <span>Verified developer impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.03em] text-[#eef0f5]">
            Loved by technical builders &amp;{" "}
            <span className="font-serif italic font-normal text-[#a3a9b8]">
              high-velocity teams.
            </span>
          </h2>
          <p className="text-sm md:text-base text-[#a3a9b8] leading-relaxed">
            See how forward-thinking engineering organizations and product leaders build their knowledge operating systems on Nexio.
          </p>
        </div>

        {/* Testimonials 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 sm:p-7 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/20 transition-colors flex flex-col justify-between shadow-sm"
            >
              <div>
                <Quote className="w-5 h-5 text-[#7a8296] mb-4" />
                <p className="text-sm text-[#a3a9b8] leading-relaxed mb-6 font-normal">
                  &quot;{item.quote}&quot;
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full bg-[#1a1e28] text-[#eef0f5] border border-white/[0.08] font-mono text-xs font-medium flex items-center justify-center flex-shrink-0"
                >
                  {item.avatar}
                </div>
                <div>
                  <div className="text-xs font-medium text-[#eef0f5]">{item.name}</div>
                  <div className="text-[11px] font-mono text-[#7a8296]">{item.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
