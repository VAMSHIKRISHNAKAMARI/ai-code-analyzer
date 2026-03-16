"use client";

import Editor from "@monaco-editor/react";
import { GlassCard } from "@/components/ui/GlassCard";

interface RefactoredCodeProps {
  code: string | null | undefined;
  language: string;
}

export function RefactoredCode({ code, language }: RefactoredCodeProps) {
  if (!code) return null;

  return (
    <GlassCard className="flex flex-col h-[400px] p-0 overflow-hidden mt-6" delay={0.4}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20">
        <h2 className="text-sm font-semibold" style={{ color: 'var(--color-neon-cyan)' }}>
          AI Optimized Version
        </h2>
      </div>
      <div className="flex-1">
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          value={code}
          options={{
            readOnly: true,
            minimap: { enabled: false },
            fontSize: 14,
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
          }}
        />
      </div>
    </GlassCard>
  );
}
