'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Send, Loader2, Bot, Mic, MicOff, Volume2, VolumeX, ShieldCheck, FileText, Info, Languages } from 'lucide-react';
import { sendChatMessage } from '@/lib/api';
import type { ChatMessage } from '@/types';
import { toast } from 'sonner';

export interface LanguageOption {
  code: string;
  name: string;
  native: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en-US', name: 'English', native: 'English' },
  { code: 'hi-IN', name: 'Hindi', native: 'हिन्दी' },
  { code: 'or-IN', name: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'ta-IN', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te-IN', name: 'Telugu', native: 'తెలుగు' },
  { code: 'bn-IN', name: 'Bengali', native: 'বাংলা' },
  { code: 'mr-IN', name: 'Marathi', native: 'मराठी' },
  { code: 'gu-IN', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'kn-IN', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml-IN', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'fr-FR', name: 'French', native: 'Français' },
  { code: 'es-ES', name: 'Spanish', native: 'Español' },
  { code: 'de-DE', name: 'German', native: 'Deutsch' },
  { code: 'ja-JP', name: 'Japanese', native: '日本語' },
];

interface ChatBotProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  slug?: string;
}

export default function ChatBot({ open, onOpenChange, slug = 'konark-sun-temple' }: ChatBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLang, setSelectedLang] = useState<string>('en-US');
  const [isListening, setIsListening] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const activeLanguage = LANGUAGES.find((l) => l.code === selectedLang) || LANGUAGES[0];

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          role: 'assistant',
          content:
            "Greetings! I am the AI Virtual Curator of HeritageVerse. Ask me any questions about monument history, architectural reconstruction, evidence levels, or preservation status in any language!",
        },
      ]);
    }
  }, [messages.length]);

  // Scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isLoading]);

  // Speech Recognition (Voice Input)
  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error('Voice input is not supported in this browser.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = selectedLang;

      recognition.onstart = () => {
        setIsListening(true);
        toast.info(`Listening in ${activeLanguage.name}… Speak now.`);
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        setInput(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        toast.error(`Voice recognition error: ${event.error}`);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
      toast.error('Failed to start voice recognition.');
    }
  };

  // Text-To-Speech Output
  const speakMessage = (text: string, idx: number) => {
    if (!('speechSynthesis' in window)) {
      toast.error('Speech synthesis is not supported in your browser.');
      return;
    }

    if (speakingIdx === idx) {
      window.speechSynthesis.cancel();
      setSpeakingIdx(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLang;

    utterance.onend = () => setSpeakingIdx(null);
    utterance.onerror = () => setSpeakingIdx(null);

    window.speechSynthesis.speak(utterance);
    setSpeakingIdx(idx);
    toast.success(`Reading response out loud in ${activeLanguage.name}…`);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    const promptWithLanguage =
      selectedLang !== 'en-US'
        ? `[Language Requested: ${activeLanguage.name} (${activeLanguage.native})] ${userText}`
        : userText;

    const userMsg: ChatMessage = { role: 'user', content: userText };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const historyToSend = messages.slice(1);
      const response = await sendChatMessage(slug, promptWithLanguage, historyToSend);

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: response.response,
          sources_used: response.sources_used,
          disclaimer_shown: response.disclaimer_shown,
        },
      ]);
    } catch (error) {
      console.error(error);
      toast.error('Failed to connect to Virtual Curator API.');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            "I'm sorry, I am currently unable to query my records. Please verify backend service connection.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-stone-950 border border-stone-800 text-stone-100 max-w-2xl rounded-2xl shadow-2xl flex flex-col h-[620px] overflow-hidden p-0 gap-0">
        
        {/* Header */}
        <DialogHeader className="p-4 border-b border-stone-800 bg-stone-900 flex flex-row items-center justify-between space-y-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-400/20 border border-gold-400/40 flex items-center justify-center text-gold-300 shadow-md">
              <Bot size={22} />
            </div>
            <div>
              <DialogTitle className="text-lg font-serif text-sand-50 font-bold flex items-center gap-2">
                Virtual Curator AI
                <span className="text-[10px] font-sans font-semibold bg-terra-500 text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Voice & Multi-Lingual
                </span>
              </DialogTitle>
              <p className="text-xs text-sand-300">Ask any question in your preferred language</p>
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-1.5 mr-6">
            <Languages size={15} className="text-gold-300" />
            <Select value={selectedLang} onValueChange={(val) => setSelectedLang(val || 'en-US')}>
              <SelectTrigger className="w-[145px] h-8 text-xs bg-stone-950 border-stone-700 text-sand-100 rounded-lg">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent className="bg-stone-900 border-stone-800 text-sand-100 max-h-56">
                {LANGUAGES.map((l) => (
                  <SelectItem key={l.code} value={l.code} className="text-xs focus:bg-gold-400/20 focus:text-gold-200">
                    {l.native} ({l.name})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </DialogHeader>

        {/* Chat History */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-5 space-y-4 bg-stone-950 scrollbar-thin scrollbar-thumb-stone-800"
        >
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-md border ${
                  msg.role === 'user'
                    ? 'bg-gold-400/20 border-gold-400/40 text-sand-50 rounded-tr-none'
                    : 'bg-stone-900/90 border-stone-800 text-sand-100 rounded-tl-none'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap font-sans text-sand-100">
                    {msg.content}
                  </p>
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => speakMessage(msg.content, idx)}
                      className="cursor-pointer text-sand-300 hover:text-gold-300 p-1 rounded-md transition-colors"
                      title={speakingIdx === idx ? 'Stop speaking' : 'Listen audio in selected language'}
                    >
                      {speakingIdx === idx ? <VolumeX size={16} className="text-gold-300 animate-pulse" /> : <Volume2 size={16} />}
                    </button>
                  )}
                </div>

                {/* Sources Used */}
                {msg.sources_used && msg.sources_used.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-stone-800">
                    <p className="text-[11px] text-gold-300 font-semibold mb-1.5 flex items-center gap-1.5">
                      <ShieldCheck size={14} /> Verified Evidence Sources:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.sources_used.map((src, sIdx) => (
                        <div
                          key={sIdx}
                          className="bg-black/60 border border-stone-700 text-sand-200 text-[10px] px-2 py-0.5 rounded flex items-center gap-1.5"
                        >
                          <FileText size={12} className="text-amber-400" />
                          <span className="truncate max-w-[170px]">{src.title}</span>
                          <span className="text-[9px] uppercase text-sand-400">({src.type})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Disclaimer */}
                {msg.disclaimer_shown && (
                  <div className="mt-2 text-[10px] text-sand-300 bg-black/50 border border-gold-400/20 p-2 rounded flex items-start gap-1.5">
                    <Info size={13} className="text-gold-300 shrink-0 mt-0.5" />
                    <span>Archaeological AI Reconstruction Model — Supported by documented artifacts & historical consensus.</span>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 bg-stone-900 border border-stone-800 rounded-2xl rounded-tl-none px-4 py-3 text-sand-200 text-xs">
                <Loader2 size={15} className="animate-spin text-gold-300" />
                <span>Consulting AI Heritage Knowledge Base in {activeLanguage.name}…</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <DialogFooter className="p-3 border-t border-stone-800 bg-stone-900 flex items-center space-x-2 gap-2">
          {/* Voice Command Button */}
          <Button
            type="button"
            size="sm"
            onClick={toggleListening}
            className={`h-10 px-3 rounded-xl border flex items-center gap-1.5 transition-all ${
              isListening
                ? 'bg-rose-600 text-white border-rose-400 animate-pulse font-bold'
                : 'bg-stone-950 border-stone-700 text-gold-300 hover:bg-stone-800'
            }`}
            title={`Click to speak in ${activeLanguage.name}`}
          >
            {isListening ? <MicOff size={16} /> : <Mic size={16} />}
            <span className="hidden sm:inline text-xs">{isListening ? 'Listening…' : 'Voice'}</span>
          </Button>

          <Input
            placeholder={`Ask in ${activeLanguage.native} (${activeLanguage.name}) or use voice command…`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            disabled={isLoading}
            className="flex-1 bg-stone-950 border-stone-700 text-sand-50 placeholder-sand-400 focus-visible:ring-1 focus-visible:ring-gold-400 rounded-xl text-sm h-10"
          />

          <Button
            size="sm"
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="h-10 px-4 bg-gold-400 text-black font-bold hover:bg-gold-300 rounded-xl transition-colors flex items-center gap-1.5"
          >
            {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
            <span className="hidden sm:inline">Send</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
