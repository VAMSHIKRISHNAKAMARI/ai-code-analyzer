"use client";

import React from "react";

interface DeGravityButtonProps {
  onClick: () => void;
  isLoading?: boolean;
}

export function DeGravityButton({ onClick, isLoading }: DeGravityButtonProps) {
  return (
    <button
      onClick={onClick}   // ✅ THIS FIXES YOUR ISSUE
      disabled={isLoading}
      className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:opacity-90 transition-all disabled:opacity-50"
    >
      {isLoading ? "Analyzing..." : "Analyze"}
    </button>
  );
}