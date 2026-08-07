"use client";

import { useState } from "react";
import { Bot, MessageSquare, Sparkles } from "lucide-react";
import ChatBot from "./ChatBot";

export function GlobalChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 pointer-events-auto">
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-600 via-gold-400 to-amber-500 px-4 py-3 text-black font-bold shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-gold-400/30 border border-gold-300/40"
          aria-label="Open AI Virtual Curator"
        >
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-black" />
          </span>
          <Bot size={20} className="text-black transition-transform group-hover:rotate-12" />
          <span className="text-xs uppercase tracking-wider font-extrabold hidden sm:inline">
            Ask AI Curator
          </span>
        </button>
      </div>

      <ChatBot open={isOpen} onOpenChange={setIsOpen} slug="konark-sun-temple" />
    </>
  );
}

export default GlobalChatWidget;
