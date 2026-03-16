"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { Clock, HardDrive, GitBranch, Zap } from "lucide-react";

interface MetricsProps {
  metrics: {
    timeComplexity: string;
    spaceComplexity: string;
    cyclomaticIndex: number;
    bottlenecks: string[];
  } | null;
}

export function MetricsDashboard({ metrics }: MetricsProps) {
  if (!metrics) {
    return (
      <GlassCard className="flex items-center justify-center h-full min-h-[200px] text-gray-500">
        <div className="flex flex-col items-center gap-2">
          <Zap className="h-8 w-8 opacity-50" />
          <p>Awaiting analysis...</p>
        </div>
      </GlassCard>
    );
  }

  const cards = [
    { label: "Time Complexity", value: metrics.timeComplexity, icon: Clock, color: "var(--color-neon-cyan)" },
    { label: "Space", value: metrics.spaceComplexity, icon: HardDrive, color: "var(--color-neon-violet)" },
    { label: "Cyclomatic", value: metrics.cyclomaticIndex.toString(), icon: GitBranch, color: "#fff" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card, i) => (
          <GlassCard key={card.label} delay={i * 0.1} className="flex flex-col gap-2 relative overflow-hidden">
            <div className="flex items-center gap-2 text-gray-400">
              <card.icon className="h-4 w-4" style={{ color: card.color }} />
              <span className="text-xs uppercase font-medium tracking-wider">{card.label}</span>
            </div>
            <div className="text-2xl font-bold font-mono z-10" style={{ color: card.color }}>
              {card.value}
            </div>
            <div 
              className="absolute -bottom-4 -right-4 opacity-10 pointer-events-none" 
              style={{ color: card.color }}
            >
              <card.icon className="h-20 w-20" />
            </div>
          </GlassCard>
        ))}
      </div>
      
      <GlassCard delay={0.3} className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
          <Zap className="h-4 w-4 text-[#ffb020]" />
          Identified Bottlenecks
        </h3>
        <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-gray-400">
          {metrics.bottlenecks.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
          {metrics.bottlenecks.length === 0 && (
            <li className="text-gray-500 list-none -ml-5">No major bottlenecks found.</li>
          )}
        </ul>
      </GlassCard>
    </div>
  );
}
