"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DiagramDocument, DiagramNode } from "@/types/diagram";
import { calculateBlastRadius } from "@/lib/diagram/ai-engine";
import {
  X,
  Activity,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Database,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  Route,
  ShieldAlert,
  Radio,
} from "lucide-react";

interface ArchitectureMapModalProps {
  diagram: DiagramDocument;
  isOpen: boolean;
  onClose: () => void;
  onSimulateOutageOnCanvas: (sourceNodeId: string, impactedIds: string[]) => void;
}

export default function ArchitectureMapModal({
  diagram,
  isOpen,
  onClose,
  onSimulateOutageOnCanvas,
}: ArchitectureMapModalProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    diagram.nodes[0]?.id || ""
  );
  const [simulationActive, setSimulationActive] = useState(false);

  if (!isOpen) return null;

  const selectedNode = diagram.nodes.find((n) => n.id === selectedNodeId) || diagram.nodes[0];

  // Upstream callers (nodes that point to selectedNode)
  const upstreamEdges = diagram.edges.filter((e) => e.target === selectedNode?.id);
  const upstreamNodes = diagram.nodes.filter((n) =>
    upstreamEdges.some((e) => e.source === n.id)
  );

  // Downstream dependencies (nodes that selectedNode points to)
  const downstreamEdges = diagram.edges.filter((e) => e.source === selectedNode?.id);
  const downstreamNodes = diagram.nodes.filter((n) =>
    downstreamEdges.some((e) => e.target === n.id)
  );

  // Blast radius calculation
  const blastRadius = selectedNode
    ? calculateBlastRadius(diagram, selectedNode.id)
    : { impactedNodeIds: [], severelyDegradedNodeIds: [], operationalNodeIds: [], explanation: "" };

  const handleTriggerSimulation = () => {
    if (!selectedNode) return;
    setSimulationActive(true);
    onSimulateOutageOnCanvas(selectedNode.id, blastRadius.impactedNodeIds);
  };

  const handleClearSimulation = () => {
    setSimulationActive(false);
    onSimulateOutageOnCanvas("", []);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/45 backdrop-blur-md perspective-1200">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotateX: 12, y: 18 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full max-w-4xl rounded-2xl bg-white border border-orange-200 shadow-2xl surface-3d overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-orange-100 bg-[#fff7ed]">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-700">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#1c1917]">
                Interactive Architecture Map &amp; Dependency Graph
              </h2>
              <p className="text-xs text-[#57534e]">
                Deep component dependency tracing, protocol matrix &amp; blast-radius outage simulator
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#78716c] hover:text-[#1c1917] hover:bg-orange-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main 2-column layout */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 overflow-hidden text-xs">
          {/* Left Column: Component List */}
          <div className="border-r border-orange-100 bg-[#fffaf5] overflow-y-auto p-3 space-y-1">
            <div className="text-[10px] font-mono text-[#78716c] uppercase px-2 py-1 tracking-wider">
              System Components ({diagram.nodes.length})
            </div>
            {diagram.nodes.map((n) => (
              <button
                key={n.id}
                onClick={() => setSelectedNodeId(n.id)}
                className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all ${
                  n.id === selectedNode?.id
                    ? "bg-orange-100 border border-orange-300 text-[#1c1917]"
                    : "text-[#57534e] hover:text-[#1c1917] hover:bg-[#fff7ed] border border-transparent"
                }`}
              >
                <div className="truncate pr-2">
                  <div className="font-medium text-xs truncate">{n.title}</div>
                  <div className="text-[10px] text-[#78716c] truncate">
                    {n.technology || n.category}
                  </div>
                </div>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white border border-orange-200 text-[#57534e]">
                  {n.category}
                </span>
              </button>
            ))}
          </div>

          {/* Right 2 Columns: Detailed Inspection & Blast Radius */}
          <div className="md:col-span-2 overflow-y-auto p-5 space-y-6">
            {selectedNode && (
              <>
                {/* Component Overview Banner */}
                <div className="p-4 rounded-xl bg-[#fffaf5] border border-orange-200 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-base font-semibold text-[#1c1917]">
                        {selectedNode.title}
                      </div>
                      <div className="text-xs text-[#57534e]">
                        {selectedNode.subtitle || "System node"}
                      </div>
                    </div>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                      {selectedNode.technology || "Standard Component"}
                    </span>
                  </div>

                  {selectedNode.metrics && (
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-orange-100 text-xs font-mono">
                      <div>
                        <div className="text-[10px] text-[#78716c]">LATENCY</div>
                        <div className="text-emerald-700 font-semibold">
                          {selectedNode.metrics.latency || "2.1ms"}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-[#78716c]">THROUGHPUT</div>
                        <div className="text-orange-600 font-semibold">
                          {selectedNode.metrics.throughput || "1.4k req/s"}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-[#78716c]">PORT</div>
                        <div className="text-[#1c1917]">
                          {selectedNode.metrics.port || "443"}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Blast-Radius Outage Simulation Card */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-rose-50 to-amber-50 border border-rose-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-rose-600" />
                      <span className="font-semibold text-xs text-rose-800">
                        Blast Radius Outage Simulator
                      </span>
                    </div>

                    {simulationActive ? (
                      <button
                        onClick={handleClearSimulation}
                        className="px-2.5 py-1 rounded-lg bg-white hover:bg-orange-50 border border-orange-200 text-xs text-[#1c1917] transition-colors"
                      >
                        Reset Canvas
                      </button>
                    ) : (
                      <button
                        onClick={handleTriggerSimulation}
                        className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition-all shadow-md shadow-rose-600/20 flex items-center gap-1.5"
                      >
                        <Radio className="w-3.5 h-3.5 animate-pulse" />
                        <span>Simulate Service Outage</span>
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-[#57534e] leading-relaxed">
                    {blastRadius.explanation}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-lg bg-white border border-rose-200">
                      <div className="text-[10px] text-rose-600 font-mono">
                        DEGRADED UPSTREAM CALLERS
                      </div>
                      <div className="font-bold text-sm text-[#1c1917]">
                        {blastRadius.severelyDegradedNodeIds.length} Nodes
                      </div>
                    </div>
                    <div className="p-2 rounded-lg bg-white border border-emerald-200">
                      <div className="text-[10px] text-emerald-700 font-mono">
                        UNAFFECTED SERVICES
                      </div>
                      <div className="font-bold text-sm text-[#1c1917]">
                        {blastRadius.operationalNodeIds.length} Nodes
                      </div>
                    </div>
                  </div>
                </div>

                {/* Upstream Callers & Downstream Dependencies */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Upstream Callers */}
                  <div className="p-3.5 rounded-xl bg-[#fffaf5] border border-orange-200">
                    <div className="text-xs font-semibold text-[#1c1917] mb-2 flex items-center justify-between">
                      <span>Upstream Callers (Inbound)</span>
                      <span className="text-[10px] font-mono text-orange-600">
                        {upstreamNodes.length}
                      </span>
                    </div>
                    {upstreamNodes.length === 0 ? (
                      <div className="text-xs text-[#78716c] italic">
                        No inbound callers (Perimeter / Client)
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {upstreamNodes.map((un) => (
                          <div
                            key={un.id}
                            className="p-2 rounded-lg bg-white border border-orange-200/70 flex items-center justify-between"
                          >
                            <span className="text-[#1c1917] font-medium">{un.title}</span>
                            <span className="text-[10px] text-[#78716c] font-mono">
                              {un.technology || "Service"}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Downstream Dependencies */}
                  <div className="p-3.5 rounded-xl bg-[#fffaf5] border border-orange-200">
                    <div className="text-xs font-semibold text-[#1c1917] mb-2 flex items-center justify-between">
                      <span>Downstream Dependencies (Outbound)</span>
                      <span className="text-[10px] font-mono text-emerald-700">
                        {downstreamNodes.length}
                      </span>
                    </div>
                    {downstreamNodes.length === 0 ? (
                      <div className="text-xs text-[#78716c] italic">
                        Terminal data store (No outbound calls)
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {downstreamNodes.map((dn) => (
                          <div
                            key={dn.id}
                            className="p-2 rounded-lg bg-white border border-orange-200/70 flex items-center justify-between"
                          >
                            <span className="text-[#1c1917] font-medium">{dn.title}</span>
                            <span className="text-[10px] text-[#78716c] font-mono">
                              {dn.technology || "DB/Cache"}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

