"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";
import { GlassCard } from "@/components/ui/GlassCard";
import { Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase/client";

type AnalysisHistory = {
  id: number;
  language: string;
  timeComplexity: string;
  spaceComplexity: string;
  date: string;
};

export default function HistoryPage() {
  const { user, loading: authLoading } = useAuth();
  const [history, setHistory] = useState<AnalysisHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchHistory = async () => {
      // In a real app we'd fetch from supabase real DB table:
      // const { data } = await supabase.from('analysis_history').select('*').eq('user_id', user.id);
      
      // We will provide mock data since DB hasn't been instantiated via UI
      setTimeout(() => {
        setHistory([
          { id: 1, language: "python", timeComplexity: "O(n)", spaceComplexity: "O(1)", date: new Date().toLocaleDateString() },
          { id: 2, language: "javascript", timeComplexity: "O(n²)", spaceComplexity: "O(n)", date: new Date().toLocaleDateString() },
        ]);
        setLoading(false);
      }, 500);
    };

    fetchHistory();
  }, [user]);

  if (authLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center pt-20">
        <Loader2 className="h-8 w-8 animate-spin text-[var(--color-neon-cyan)]" />
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen flex flex-col pt-20 px-4">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <GlassCard className="text-center p-12">
            <h2 className="text-2xl font-bold mb-4">Please sign in to view history</h2>
            <p className="text-gray-400">Your analysis history is securely stored and tied to your account.</p>
          </GlassCard>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col pt-20 px-4 md:px-8">
      <Header />
      <div className="max-w-7xl mx-auto w-full mt-8">
        <h1 className="text-3xl font-bold mb-8">Analysis <span className="text-gradient">History</span></h1>
        
        {loading ? (
          <div className="flex justify-center mt-20">
            <Loader2 className="h-8 w-8 animate-spin text-[var(--color-neon-cyan)]" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.map((item, i) => (
               <GlassCard key={item.id} delay={i * 0.1} className="flex flex-col gap-4">
                 <div className="flex justify-between items-center text-sm">
                   <span className="text-gray-400 uppercase tracking-wider text-xs">{item.language}</span>
                   <span className="text-gray-500 text-xs">{item.date}</span>
                 </div>
                 <div className="flex justify-between items-end mt-2">
                   <div>
                     <p className="text-gray-400 text-xs uppercase mb-1">Time</p>
                     <p className="font-mono text-xl text-[var(--color-neon-cyan)] font-bold">{item.timeComplexity}</p>
                   </div>
                   <div className="text-right">
                     <p className="text-gray-400 text-xs uppercase mb-1">Space</p>
                     <p className="font-mono text-xl text-[var(--color-neon-violet)] font-bold">{item.spaceComplexity}</p>
                   </div>
                 </div>
               </GlassCard>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
