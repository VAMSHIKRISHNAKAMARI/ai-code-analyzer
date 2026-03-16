"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface Props extends HTMLMotionProps<"button"> {
  isLoading?: boolean;
}

export function DeGravityButton({ isLoading, onClick, disabled, className = "", ...props }: Props) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(176, 38, 255, 0.5)" }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={isLoading || disabled}
      className={`group relative flex h-12 items-center justify-center gap-2 rounded-full overflow-hidden font-bold text-white shadow-xl transition-all disabled:opacity-50 disabled:pointer-events-none ${className}`}
      style={{
        background: "linear-gradient(45deg, var(--color-neon-cyan), var(--color-neon-violet))",
      }}
      {...props}
    >
      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
      <span className="relative flex items-center gap-2 px-8">
        {isLoading ? (
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-white" />
        ) : (
          <Sparkles className="h-5 w-5" />
        )}
        {isLoading ? "Analyzing..." : "De-Gravity"}
      </span>
    </motion.button>
  );
}
