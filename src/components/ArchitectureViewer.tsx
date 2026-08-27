import React, { useState } from 'react';
import { ARCHITECTURE_NODES } from '../data';
import { ArchitectureNode } from '../types';
import {
  Server,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  Database,
  Globe,
  Radio,
  ArrowRight,
  CheckCircle2,
  HardDrive,
  Network,
} from 'lucide-react';

export const ArchitectureViewer: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(ARCHITECTURE_NODES[0].id);

  const selectedNode =
    ARCHITECTURE_NODES.find((node) => node.id === selectedNodeId) || ARCHITECTURE_NODES[0];

  const getNodeIcon = (category: string) => {
    switch (category) {
      case 'ingress':
        return <Globe className="w-5 h-5 text-blue-400" />;
      case 'security':
        return <ShieldCheck className="w-5 h-5 text-indigo-400" />;
      case 'compute':
        return <Server className="w-5 h-5 text-emerald-400" />;
      case 'messaging':
        return <Radio className="w-5 h-5 text-amber-400" />;
      case 'data':
        return <Database className="w-5 h-5 text-purple-400" />;
      default:
        return <Layers className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section
      id="architecture"
      className="py-24 bg-slate-900/40 border-y border-slate-800 relative bg-tech-dots"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/70 border border-blue-800/60 text-blue-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Network className="w-3.5 h-3.5 text-blue-400" />
            <span>Interactive System Topology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            High-Performance Distributed Topology
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Inspect our zero-trust, low-latency reference topology. Click each architectural layer
            below to explore its communication protocol, throughput capacity, and failover
            characteristics.
          </p>
        </div>

        {/* Interactive Diagram Grid & Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Topology Node Graph */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between pb-2 text-xs font-mono text-slate-400 uppercase">
              <span>Execution Pipeline Flow</span>
              <span>Click node to inspect</span>
            </div>

            {ARCHITECTURE_NODES.map((node, index) => {
              const isSelected = node.id === selectedNodeId;
              return (
                <div key={node.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-blue-950/70 border-blue-500 shadow-lg shadow-blue-950/50'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`p-2.5 rounded-lg border ${
                          isSelected
                            ? 'bg-blue-600/20 border-blue-500/40 text-white'
                            : 'bg-slate-900 border-slate-800'
                        }`}
                      >
                        {getNodeIcon(node.category)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-blue-400 font-semibold">
                            0{index + 1}
                          </span>
                          <h3 className="text-sm font-bold text-white">{node.title}</h3>
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                          {node.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline-block font-mono text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                        {node.latency}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isSelected ? 'bg-blue-400 animate-ping' : 'bg-slate-600'
                        }`}
                      />
                    </div>
                  </button>

                  {/* Flow Arrow Connector between nodes */}
                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <div className="w-0.5 h-3 bg-gradient-to-b from-blue-500/50 to-transparent mx-auto my-0.5" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Node Deep-Dive Inspector */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 shadow-2xl font-mono text-xs">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-blue-950 border border-blue-800">
                    {getNodeIcon(selectedNode.category)}
                  </div>
                  <div>
                    <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">
                      LAYER INSPECTOR: {selectedNode.category}
                    </span>
                    <h3 className="text-base font-bold text-white font-sans mt-0.5">
                      {selectedNode.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-[11px] text-slate-400 uppercase font-bold mb-1">
                  Architectural Role & Function:
                </h4>
                <p className="text-slate-300 font-sans text-xs sm:text-sm leading-relaxed">
                  {selectedNode.description}
                </p>
              </div>

              {/* Detailed Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-500 text-[10px] uppercase block">
                    Observed Latency
                  </span>
                  <span className="text-blue-400 font-bold text-sm mt-0.5 block">
                    {selectedNode.latency}
                  </span>
                  <span className="text-slate-500 text-[10px]">P99 execution window</span>
                </div>

                <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-500 text-[10px] uppercase block">
                    Throughput Peak
                  </span>
                  <span className="text-emerald-400 font-bold text-sm mt-0.5 block">
                    {selectedNode.throughput}
                  </span>
                  <span className="text-slate-500 text-[10px]">Autoscaling buffer</span>
                </div>
              </div>

              {/* Deep specs */}
              <div className="space-y-3 p-3.5 rounded-lg bg-slate-900/60 border border-slate-800/80 mb-6">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">
                    Transport Protocol:
                  </span>
                  <span className="text-white font-bold">{selectedNode.protocol}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">
                    Failover Mechanism:
                  </span>
                  <span className="text-slate-200">{selectedNode.failover}</span>
                </div>
              </div>

              {/* Consultation trigger for this specific architecture component */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/6281927453030?text=${encodeURIComponent(
                    `Halo Santosa Tech, saya tertarik mengimplementasikan arsitektur layer "${selectedNode.title}" untuk sistem enterprise kami.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <span>Discuss This Layer With Principal Architect</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureViewer;
