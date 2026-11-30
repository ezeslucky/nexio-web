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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-24 md:py-32 bg-[#000000] relative border-t border-white/[0.08] overflow-hidden"
    >
      <div className="strand-container">
        {/* Metric Stats Banner */}
        <div className="mb-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-8 rounded-2xl bg-[#0d0e12] border border-white/[0.08] memorable-rim-light">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-1 sm:space-y-2 border-r border-white/[0.08] last:border-r-0 pr-4">
                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#FF9367] via-[#D7AFFF] to-[#38bdf8] font-mono tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold font-mono text-[#fafaf9]">{stat.label}</div>
                <p className="text-xs text-neutral-400 font-mono line-clamp-2 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 text-xs font-mono text-[#38bdf8] tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse" />
            <span>TESTIMONIALS &amp; IMPACT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#fafaf9]">
            Loved by Technical Builders &amp;{" "}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FF9367] via-[#D7AFFF] to-[#38bdf8]">
              High-Velocity Teams.
            </span>
          </h2>
          <p className="text-sm md:text-base text-neutral-400 font-mono leading-relaxed">
            See how forward-thinking engineering organizations and product leaders build their knowledge operating systems on Nexio.
          </p>
        </div>

        {/* Testimonials 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="p-6 sm:p-7 rounded-2xl bg-[#0d0e12] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between shadow-card hover:shadow-cardHover"
            >
              <div>
                <Quote className="w-6 h-6 text-[#D7AFFF]/40 mb-4" />
                <p className="text-sm text-neutral-300 font-mono leading-relaxed mb-6">
                  &quot;{item.quote}&quot;
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full ${item.avatarBg} font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 shadow-sm`}
                >
                  {item.avatar}
                </div>
                <div>
                  <div className="text-xs font-semibold font-mono text-[#fafaf9]">{item.name}</div>
                  <div className="text-[11px] font-mono text-neutral-500">{item.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
