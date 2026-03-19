"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { supabase } from "@/lib/supabase/client";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });

    if (error) {
      console.error(error);
      setError(error.message);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="absolute inset-0" onClick={onClose} />

      <GlassCard className="relative w-full max-w-md p-8 animate-in fade-in zoom-in-95 duration-200">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-2">
          Continue with Google
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-6">
          Sign in quickly using your Google account.
        </p>

        {/* Error Message */}
        {error && (
          <div className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 p-3 rounded-md mb-4">
            {error}
          </div>
        )}

        {/* Google Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full bg-white text-black font-medium py-3 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Continue with Google
        </button>

      </GlassCard>
    </div>
  );
}