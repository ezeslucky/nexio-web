"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  PerspectiveStage,
  Tilt3DCard,
  Layer3D,
  Reveal3D,
} from "./Motion3D";
import {
  Sparkles,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Code2,
  Terminal,
  FileCode,
  Lock,
  Database,
  Repeat,
  Cpu,
  Eye,
  Check,
  FolderTree,
} from "lucide-react";

export default function LoggingAuditSection() {
  const [activeTab, setActiveTab] = useState<"swallowed" | "db" | "api" | "retry">("swallowed");

  const tabs = [
    {
      id: "swallowed" as const,
      label: "Swallowed Errors",
      tag: "Critical",
      file: "services/payment.service.ts:84",
      func: "processRefund()",
      badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/20",
      description:
        "Catches failed third-party payment refunds but swallows errors into generic 500 responses without Stripe decline codes or request tracing IDs.",
      before: `  try {
    const refund = await stripe.refunds.create({ charge, amount });
    return refund;
  } catch (err) {
    // ⚠️ Swallowed error: Zero diagnostics in logs
    return { success: false, error: "Payment failed" };
  }`,
      after: `  try {
    const refund = await stripe.refunds.create({ charge, amount });
    logger.info({ requestId, charge, refundId: refund.id }, "Refund processed");
    return refund;
  } catch (err) {
    // ✅ Structured failure log with decline code & trace
    logger.error(
      { requestId, charge, amount, declineCode: err?.decline_code, message: err?.message },
      "Stripe refund transaction failed"
    );
    return { success: false, error: "Payment failed", code: err?.code };
  }`,
    },
    {
      id: "db" as const,
      label: "Database Transactions",
      tag: "Critical",
      file: "db/billing.repository.ts:142",
      func: "deductBalance()",
      badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/20",
      description:
        "Atomic financial mutations execute without transaction isolation rollback logs or tenant correlation, making deadlock diagnosis impossible.",
      before: `  return await prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({ where: { id: userId } });
    if (user.balance < amount) throw new Error("Insufficient funds");
    return await tx.user.update({ where: { id: userId }, data: { balance: { decrement: amount } } });
  });`,
      after: `  logger.debug({ requestId, userId, amount }, "Initiating account balance debit");
  try {
    return await prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: userId } });
      if (user.balance < amount) {
        logger.warn({ requestId, userId, currentBalance: user.balance, amount }, "Debit rejected: Insufficient funds");
        throw new Error("Insufficient funds");
      }
      return await tx.user.update({ where: { id: userId }, data: { balance: { decrement: amount } } });
    });
  } catch (err) {
    logger.error({ requestId, userId, amount, err: err?.message }, "Database balance transaction aborted");
    throw err;
  }`,
    },
    {
      id: "api" as const,
      label: "External API Timeouts",
      tag: "High",
      file: "integrations/ai-orchestrator.ts:204",
      func: "invokeWithFallback()",
      badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      description:
        "Primary AI model request times out and silently triggers secondary fallback model with zero telemetry on latency or degraded inference state.",
      before: `  try {
    return await anthropic.messages.create({ ...options, timeout: 5000 });
  } catch (err) {
    // ⚠️ Silent fallback leaves ops blind to model outages
    return await openai.chat.completions.create(fallbackOptions);
  }`,
      after: `  const start = Date.now();
  try {
    return await anthropic.messages.create({ ...options, timeout: 5000 });
  } catch (err) {
    logger.warn(
      { primary: "claude-3-5-sonnet", fallback: "gpt-4o", elapsedMs: Date.now() - start, err: err?.message },
      "Primary LLM timed out; activating secondary fallback"
    );
    return await openai.chat.completions.create(fallbackOptions);
  }`,
    },
    {
      id: "retry" as const,
      label: "Retry Exhaustion",
      tag: "High",
      file: "workers/order.worker.ts:118",
      func: "dispatchShipment()",
      badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      description:
        "Queue consumer exhausts retry backoff loop and drops order to dead-letter queue without recording status code or backoff history.",
      before: `  let attempts = 0;
  while (attempts < 3) {
    try { return await shippingClient.post("/shipments", order); }
    catch (e) { attempts++; await sleep(1000 * Math.pow(2, attempts)); }
  }
  await dlq.push(order);`,
      after: `  let attempts = 0;
  while (attempts < 3) {
    try { return await shippingClient.post("/shipments", order); }
    catch (e) {
      attempts++;
      logger.warn({ orderId: order.id, attempts, status: e?.response?.status }, "Shipment retry triggered");
      if (attempts >= 3) break;
      await sleep(1000 * Math.pow(2, attempts));
    }
  }
  logger.error({ orderId: order.id, attempts, destinationQueue: "warehouse_dlq" }, "Shipment retries exhausted");
  await dlq.push(order);`,
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section id="logging-sentinel" className="py-24 md:py-32 bg-gradient-to-b from-[#ffedd5]/55 via-white to-[#fff7ed] relative border-t border-orange-200/70 overflow-hidden">
      {/* Architectural Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-orange-300/25 via-amber-200/20 to-transparent blur-[140px] pointer-events-none rounded-full" />

      <div className="strand-container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-orange-200 text-orange-700 text-xs font-mono font-medium mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>NEW DEVELOPER CAPABILITY · REPO LOGGING SENTINEL</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1c1917] leading-[1.12]">
            Detect logging blindspots before production strikes.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#57534e] leading-relaxed">
            Developers don&apos;t always add logs at every critical failure point. Nexio analyzes your entire repository&apos;s control flow, identifies swallowed errors, unmonitored database transactions, and blind APIs, then generates reviewable code patches.
          </p>
        </div>

        {/* 4 Pillars Grid: How Sentinel Works */}
        <PerspectiveStage perspective={1400}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-14 preserve-3d">
          <Reveal3D delay={0}>
            <Tilt3DCard intensity={8} glowColor="rgba(249, 115, 22, 0.16)" className="h-full p-5 rounded-2xl bg-white border border-orange-200/80 space-y-2.5 hover:border-orange-300 transition-all">
              <Layer3D z={14} className="space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center">
                  <FolderTree className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-[#1c1917]">Repository Analysis</h3>
                <p className="text-xs text-[#57534e] leading-relaxed">
                  Connect a Git repo or upload a ZIP. Scans source files while safely excluding vendor dependencies, build outputs, and generated code.
                </p>
              </Layer3D>
            </Tilt3DCard>
          </Reveal3D>

          <Reveal3D delay={0.07}>
            <Tilt3DCard intensity={8} glowColor="rgba(244, 63, 94, 0.14)" className="h-full p-5 rounded-2xl bg-white border border-orange-200/80 space-y-2.5 hover:border-orange-300 transition-all">
              <Layer3D z={14} className="space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-[#1c1917]">Failure-Point Detection</h3>
                <p className="text-xs text-[#57534e] leading-relaxed">
                  Does not spam logs everywhere. Pinpoints high-risk failure paths: swallowed catch blocks, DB rollbacks, retries, and unmonitored APIs.
                </p>
              </Layer3D>
            </Tilt3DCard>
          </Reveal3D>

          <Reveal3D delay={0.14}>
            <Tilt3DCard intensity={8} glowColor="rgba(16, 185, 129, 0.14)" className="h-full p-5 rounded-2xl bg-white border border-orange-200/80 space-y-2.5 hover:border-orange-300 transition-all">
              <Layer3D z={14} className="space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                  <Code2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-[#1c1917]">AI-Generated Patches</h3>
                <p className="text-xs text-[#57534e] leading-relaxed">
                  Generates clean, idiomatic patches conforming to your project&apos;s logger (Pino, Winston, Structlog, Zap). Review in split diff before applying.
                </p>
              </Layer3D>
            </Tilt3DCard>
          </Reveal3D>

          <Reveal3D delay={0.21}>
            <Tilt3DCard intensity={8} glowColor="rgba(245, 158, 11, 0.16)" className="h-full p-5 rounded-2xl bg-white border border-orange-200/80 space-y-2.5 hover:border-orange-300 transition-all">
              <Layer3D z={14} className="space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-[#1c1917]">Security Best Practices</h3>
                <p className="text-xs text-[#57534e] leading-relaxed">
                  Automatically masks passwords, API tokens, credit cards, and PII. Promotes structured JSON logs with correlated request IDs.
                </p>
              </Layer3D>
            </Tilt3DCard>
          </Reveal3D>
        </div>

        {/* Interactive Master Showcase Card */}
        <Reveal3D>
        <Tilt3DCard intensity={3} glowColor="rgba(245, 158, 11, 0.12)" className="rounded-2xl bg-white border border-orange-200/80 shadow-xl overflow-hidden">
          {/* Header Bar with Tabs */}
          <div className="px-5 py-4 bg-[#fff7ed] border-b border-orange-200/70 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-orange-600" />
              <span className="text-xs font-mono font-semibold text-[#1c1917]">
                Live Detection Scenarios
              </span>
            </div>

            {/* Scenario Navigation Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeTab === tab.id
                      ? "bg-orange-500 text-white font-semibold shadow-md shadow-orange-500/20"
                      : "bg-white border border-orange-200/80 text-[#57534e] hover:text-[#1c1917]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded border ${
                    activeTab === tab.id ? "bg-white/20 text-white border-white/30" : tab.badgeColor
                  }`}>
                    {tab.tag}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Body: Inspector Details */}
          <div className="p-6 space-y-6">
            {/* Scenario Metadata */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-orange-100">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#57534e]">
                  <FileCode className="w-3.5 h-3.5 text-orange-600" />
                  <span className="text-[#1c1917] font-semibold">{currentTab.file}</span>
                  <span>·</span>
                  <span className="text-orange-600">{currentTab.func}</span>
                </div>
                <p className="text-xs text-[#57534e] mt-1 max-w-2xl leading-relaxed">
                  {currentTab.description}
                </p>
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <Check className="w-3 h-3" /> Zero secrets leaked
                </span>
                <span className="px-2.5 py-1 rounded-md bg-orange-50 text-orange-700 border border-orange-200">
                  96% Confidence
                </span>
              </div>
            </div>

            {/* Split Comparison Code Viewer */}
            <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12, rotateX: 6 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -10, rotateX: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-mono text-xs preserve-3d"
            >
              {/* Before */}
              <div className="rounded-xl bg-[#1c1917] border border-rose-900/40 overflow-hidden flex flex-col node-3d-slab">
                <div className="px-3.5 py-2 bg-rose-950/50 border-b border-rose-900/30 text-rose-300 font-semibold text-[11px] flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                    BEFORE: Insufficient Observability
                  </span>
                  <span className="text-[10px] text-rose-300/80 font-normal">Blind failure path</span>
                </div>
                <pre className="p-4 text-rose-200/95 leading-relaxed overflow-x-auto flex-1 text-[11px]">
                  {currentTab.before}
                </pre>
              </div>

              {/* After */}
              <div className="rounded-xl bg-[#1c1917] border border-emerald-900/40 overflow-hidden flex flex-col node-3d-slab">
                <div className="px-3.5 py-2 bg-emerald-950/50 border-b border-emerald-900/30 text-emerald-300 font-semibold text-[11px] flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    AFTER: AI Production Patch
                  </span>
                  <span className="text-[10px] text-emerald-300/80 font-normal">Context-correlated</span>
                </div>
                <pre className="p-4 text-emerald-200/95 leading-relaxed overflow-x-auto flex-1 text-[11px]">
                  {currentTab.after}
                </pre>
              </div>
            </motion.div>
            </AnimatePresence>

            {/* Action Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#78716c]">
                <Lock className="w-3.5 h-3.5 text-orange-500" />
                <span>Non-destructive AST edits · Requires developer sign-off · Compatible with Pino, Winston, Structlog &amp; Zap</span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/logging-sentinel"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/25 transition-all transform active:scale-95"
                >
                  <span>Launch Interactive Sentinel Tool</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Tilt3DCard>
        </Reveal3D>
        </PerspectiveStage>
      </div>
    </section>
  );
}
