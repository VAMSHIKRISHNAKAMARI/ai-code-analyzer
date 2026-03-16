"use client";

import Editor from "@monaco-editor/react";
import { GlassCard } from "@/components/ui/GlassCard";

interface CodeEditorProps {
  code: string;
  setCode: (val: string) => void;
  language: string;
  setLanguage: (val: string) => void;
}

export function CodeEditor({ code, setCode, language, setLanguage }: CodeEditorProps) {
  return (
    <GlassCard className="flex flex-col h-[500px] p-0 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20">
        <h2 className="text-sm font-semibold text-gray-300">Source Code</h2>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-black/50 border border-white/10 rounded-md px-3 py-1 text-sm text-gray-300 outline-none focus:border-[var(--color-neon-cyan)] transition-colors"
        >
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
        </select>
      </div>
      <div className="flex-1">
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(val) => setCode(val || "")}
          options={{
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
