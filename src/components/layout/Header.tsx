"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, History, UserCircle, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase/client";
import { AuthModal } from "@/components/auth/AuthModal";

export function Header() {
  const { user, loading } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-16 border-b border-white/5 bg-black/40 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <Sparkles className="h-6 w-6 text-[var(--color-neon-cyan)] group-hover:text-[var(--color-neon-violet)] transition-colors" />
            <span className="font-bold text-lg tracking-wider text-white">
              ANTI<span className="text-gradient">GRAVITY</span>
            </span>
          </Link>
          
          <nav className="flex items-center gap-6 text-sm font-medium text-gray-300">
            <Link href="/history" className="flex items-center gap-2 hover:text-white transition-colors">
              <History className="h-4 w-4" />
              History
            </Link>
            
            {loading ? (
              <div className="h-4 w-4 border-2 border-[var(--color-neon-cyan)]/30 border-t-[var(--color-neon-cyan)] rounded-full animate-spin" />
            ) : user ? (
              <div className="flex items-center gap-4">
                <span className="text-gray-400 text-xs hidden sm:inline-block">
                  {user.email}
                </span>
                <button 
                  onClick={handleSignOut}
                  className="flex items-center gap-2 hover:text-red-400 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline-block">Sign Out</span>
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center gap-2 hover:text-white transition-colors"
                title="Sign In"
              >
                <UserCircle className="h-4 w-4" />
                Sign In
              </button>
            )}
          </nav>
        </div>
      </header>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </>
  );
}
