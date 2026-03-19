"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { MetricsDashboard } from "@/components/dashboard/MetricsDashboard";
import { RefactoredCode } from "@/components/dashboard/RefactoredCode";
import { DeGravityButton } from "@/components/ui/DeGravityButton";

type Metrics = {
  timeComplexity: string;
  spaceComplexity: string;
  cyclomaticIndex: number;
  bottlenecks: string[];
  optimizedCode: string;
};

export default function Home() {
  const [code, setCode] = useState('// Paste your code here\n\nfunction calculateFactorial(n) {\n  if (n === 0 || n === 1) return 1;\n  return n * calculateFactorial(n - 1);\n}');
  const [language, setLanguage] = useState("javascript");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    setIsAnalyzing(true);
    setMetrics(null); // Clear previous metrics when a new analysis starts
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      setMetrics(data);
    } catch (error) {
      console.error(error);
      alert("Analysis failed. Please check if your Groq API key is valid in .env.local.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col pt-20 px-4 md:px-8 pb-12 relative z-10">
      <Header />
      
      <div className="max-w-7xl mx-auto w-full flex-1 mt-8">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-12">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white/90">
              Code <span className="text-gradient">Efficiency</span> Analyzer
            </h1>
            <p className="text-gray-400 max-w-md text-lg">
              Experience the weightlessness of perfect code. Analyze complexity and find bottlenecks instantly.
            </p>
            
            <div className="mt-4">
              <CodeEditor 
                code={code} 
                setCode={setCode} 
                language={language} 
                setLanguage={setLanguage} 
              />
            </div>
            
            <div className="flex justify-center xl:justify-start mt-4 mb-8 xl:mb-0">
              <DeGravityButton onClick={handleAnalyze} isLoading={isAnalyzing} />
            </div>
          </div>
          
          <div className="flex flex-col h-full select-none">
            <MetricsDashboard metrics={metrics} />
            <RefactoredCode code={metrics?.optimizedCode} language={language} />
          </div>
        </div>
      </div>
    </main>
  );
}
