'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, User, Send, Loader2, Copy, ThumbsUp, ThumbsDown, 
  RotateCcw, ShieldCheck, FileText, Compass, Info, Check 
} from 'lucide-react';
import { sendChatMessage } from '@/lib/api';
import type { ChatMessage } from '@/types';
import { toast } from 'sonner';

const GEMINI_SUGGESTIONS = [
  { label: "Who commissioned this monument & when?", icon: Compass },
  { label: "Why did the main structure fall into ruins?", icon: FileText },
  { label: "Show AI 3D Confidence Score & formula", icon: Sparkles },
  { label: "What primary historical documents exist?", icon: ShieldCheck }
];

export default function HeritageGuide({ monumentSlug }: { monumentSlug: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([{
    role: 'assistant',
    content: `Hello! I'm **Gemini Heritage AI**, your neural research guide. Ask me anything about this monument's history, construction patrons, structural collapse theories, primary excavation documents, or our 3D Digital Twin confidence metrics.`
  }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [likedIdxs, setLikedIdxs] = useState<Record<number, 'up' | 'down'>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    
    const userMsg: ChatMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await sendChatMessage(monumentSlug, text, messages);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: response.response,
        sources_used: response.sources_used,
        disclaimer_shown: response.disclaimer_shown
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I'm sorry, I encountered a temporary network glitch while querying my neural knowledge base. Please try again." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    toast.success("Response copied to clipboard!");
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const handleFeedback = (idx: number, type: 'up' | 'down') => {
    setLikedIdxs(prev => ({ ...prev, [idx]: type }));
    toast.success(type === 'up' ? "Thanks for your feedback!" : "Feedback recorded.");
  };

  const handleClear = () => {
    setMessages([{
      role: 'assistant',
      content: `Hello! I'm **Gemini Heritage AI**, your neural research guide. Ask me anything about this monument's history, construction patrons, structural collapse theories, primary excavation documents, or our 3D Digital Twin confidence metrics.`
    }]);
    toast.info("Conversation reset.");
  };

  return (
    <Card className="bg-stone-950 border border-stone-800/80 h-[650px] flex flex-col shadow-2xl overflow-hidden rounded-2xl relative">
      {/* Gemini Header Bar */}
      <CardHeader className="border-b border-stone-800/80 bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 px-6 py-4 flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-[1.5px] shadow-lg shadow-purple-500/20">
            <div className="w-full h-full bg-stone-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 animate-pulse" />
            </div>
          </div>
          <div>
            <CardTitle className="text-sand font-serif text-lg flex items-center gap-2">
              Gemini Heritage AI
              <Badge className="bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 text-[10px] px-2 font-mono">
                1.5 Flash • RAG Grounded
              </Badge>
            </CardTitle>
            <p className="text-xs text-stone-400">Trained on primary ASI archives & UNESCO excavation records</p>
          </div>
        </div>

        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleClear}
          title="Reset Chat"
          className="text-stone-400 hover:text-sand hover:bg-stone-800 rounded-full w-8 h-8"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </CardHeader>
           {/* Messages Scroll View */}
      <div 
        className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-stone-950 via-stone-950/90 to-stone-950 scrollbar-thin scrollbar-thumb-stone-800" 
        ref={scrollRef}
      >
        <div className="space-y-6 max-w-4xl mx-auto">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[88%] flex gap-3.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                
                {/* Avatar */}
                {msg.role === 'assistant' ? (
                  <div className="w-8 h-8 rounded-lg bg-stone-900 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-1 shadow-md">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shrink-0 mt-1 shadow-md">
                    <User className="w-4 h-4 text-white" />
                  </div>
                )}

                {/* Content Box */}
                <div className={`space-y-3 ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-2xl rounded-tr-xs px-5 py-3.5 shadow-lg' 
                    : 'bg-stone-900/80 text-stone-200 border border-stone-800 rounded-2xl rounded-tl-xs px-5 py-4 shadow-md backdrop-blur-sm'
                }`}>
                  <div className="leading-relaxed text-sm whitespace-pre-wrap font-sans">
                    {msg.content}
                  </div>
                  
                  {/* Sources Chips (Gemini Citation Bar) */}
                  {msg.sources_used && msg.sources_used.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-stone-800/80">
                      <p className="text-[11px] text-stone-400 font-semibold mb-2 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Grounded Source Documents:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {msg.sources_used.map((src: {title: string; type: string}, sIdx: number) => (
                          <div 
                            key={sIdx} 
                            className="bg-stone-950 border border-stone-800 hover:border-stone-700 text-stone-300 text-[11px] px-2.5 py-1 rounded-md flex items-center gap-1.5 transition-colors"
                          >
                            <FileText className="w-3 h-3 text-indigo-400" />
                            <span className="truncate max-w-[200px]">{src.title}</span>
                            <span className="text-[9px] uppercase tracking-wider text-stone-500">({src.type})</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Gemini Disclaimer */}
                  {msg.disclaimer_shown && (
                    <div className="mt-2 text-[11px] text-stone-400 bg-black/40 border border-amber-900/40 p-2.5 rounded-lg flex items-start gap-2">
                      <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>Note: AI Digital Twins represent probabilistic historical reconstructions based on available archaeological evidence.</span>
                    </div>
                  )}

                  {/* Gemini Assistant Action Bar */}
                  {msg.role === 'assistant' && idx > 0 && (
                    <div className="flex items-center gap-2 pt-2 text-stone-800/50 border-t border-stone-800/50 mt-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleCopy(msg.content, idx)}
                        className="h-7 w-7 text-stone-400 hover:text-sand hover:bg-stone-800 rounded-md"
                        title="Copy text"
                      >
                        {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleFeedback(idx, 'up')}
                        className={`h-7 w-7 rounded-md ${likedIdxs[idx] === 'up' ? 'text-green-400 bg-stone-800' : 'text-stone-400 hover:text-sand hover:bg-stone-800'}`}
                        title="Good response"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleFeedback(idx, 'down')}
                        className={`h-7 w-7 rounded-md ${likedIdxs[idx] === 'down' ? 'text-red-400 bg-stone-800' : 'text-stone-400 hover:text-sand hover:bg-stone-800'}`}
                        title="Poor response"
                      >
                        <ThumbsDown className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  )}
                </div>

              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-3 max-w-[85%]">
                <div className="w-8 h-8 rounded-lg bg-stone-900 border border-indigo-500/30 flex items-center justify-center shrink-0 shadow-md">
                  <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
                </div>
                <div className="bg-stone-900/80 border border-stone-800 rounded-2xl rounded-tl-xs px-5 py-4 text-stone-400 flex items-center gap-3 text-sm">
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
                  <span>Gemini is analyzing historical documentation & citations...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Bar & Prompt Suggestions */}
      <div className="p-5 bg-gradient-to-t from-stone-950 via-stone-950 to-transparent border-t border-stone-800/80 space-y-3">
        {/* Gemini Prompt Suggestion Cards */}
        {messages.length <= 2 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {GEMINI_SUGGESTIONS.map((item, i) => {
              const IconComp = item.icon;
              return (
                <button
                  key={i}
                  onClick={() => handleSend(item.label)}
                  className="text-left bg-stone-900/60 hover:bg-stone-800/80 text-stone-300 hover:text-sand p-2.5 rounded-xl transition-all border border-stone-800/80 hover:border-indigo-500/40 text-xs flex items-start gap-2 group shadow-sm"
                >
                  <IconComp className="w-3.5 h-3.5 text-indigo-400 group-hover:text-cyan-400 shrink-0 mt-0.5 transition-colors" />
                  <span className="line-clamp-2 leading-tight">{item.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Gemini Style Input Form */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
          className="flex gap-2 relative items-center"
        >
          <div className="relative flex-1">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Gemini Heritage AI anything about this monument..."
              className="bg-stone-900/90 border-stone-800 text-stone-200 focus-visible:ring-2 focus-visible:ring-indigo-500/50 h-12 pr-12 rounded-xl text-sm pl-4 shadow-inner placeholder:text-stone-500"
              disabled={isLoading}
            />
          </div>
          <Button 
            type="submit" 
            disabled={isLoading || !input.trim()}
            className="h-12 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-purple-600/20 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </Button>
        </form>
      </div>
    </Card>
  );
}
