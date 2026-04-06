'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MessageCircle, X, Send, Loader2, Sparkles, Phone, Trash2, Zap, HelpCircle } from 'lucide-react';
import { getAIConciergeResponse } from '@/services/ai/chatConcierge';
import type { ChatMessage, ChatContext } from '@/types/ai.types';

interface ChatBubbleProps {
  context: ChatContext;
  developerWA: string;
}

/**
 * AI Concierge Chat Bubble (Asisten Penjualan 24/7).
 * Upgrade: Suggested Questions & High-Intent Visual Feedback.
 */
export const ChatBubble = ({ context, developerWA }: ChatBubbleProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    `Apakah ada promo untuk ${context.property_name}?`,
    `Berapa estimasi cicilan per bulan?`,
    `Bisa share lokasi tepatnya?`,
    `Unit apa saja yang masih available?`
  ];

  // Load History
  useEffect(() => {
    const history = sessionStorage.getItem(`chat_history_${context.property_name}`);
    if (history) {
      setMessages(JSON.parse(history));
    } else {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: `Halo! Saya Jackton AI. Ada yang bisa saya bantu terkait properti "${context.property_name}"?`,
          timestamp: new Date().toISOString()
        }
      ]);
    }
  }, [context.property_name]);

  // Save History
  useEffect(() => {
    if (messages.length > 0) {
      sessionStorage.setItem(`chat_history_${context.property_name}`, JSON.stringify(messages));
    }
  }, [messages, context.property_name]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const isHighIntent = useMemo(() => messages.filter(m => m.role === 'user').length >= 3, [messages]);

  const handleSend = async (text?: string) => {
    const content = text || inputValue;
    if (!content.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const aiResponse = await getAIConciergeResponse(
        [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
        context
      );

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  const clearHistory = () => {
    if (confirm('Hapus riwayat?')) {
      setMessages([{ id: 'welcome', role: 'assistant', content: `Halo! Saya Jackton AI. Ada yang bisa saya bantu terkait properti "${context.property_name}"?`, timestamp: new Date().toISOString() }]);
      sessionStorage.removeItem(`chat_history_${context.property_name}`);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4">
      {isOpen && (
        <div className="flex h-[600px] w-[350px] flex-col overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-white/80 shadow-2xl backdrop-blur-2xl animate-in slide-in-from-bottom-4 duration-300 dark:border-zinc-800 dark:bg-zinc-950/80 sm:w-[400px]">
          {/* Header */}
          <div className="flex items-center justify-between bg-zinc-900 px-6 py-5 text-white dark:bg-zinc-100 dark:text-zinc-900">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-500 p-1.5 shadow-lg shadow-blue-500/20"><Sparkles className="h-4 w-4" /></div>
              <div><h4 className="text-sm font-black leading-none">Jackton AI</h4><p className="mt-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Online 24/7</p></div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={clearHistory} className="rounded-full bg-white/10 p-1.5 hover:bg-white/20 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
              <button onClick={() => setIsOpen(false)} className="rounded-full bg-white/10 p-1.5 hover:bg-white/20 transition-colors"><X className="h-4 w-4" /></button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm font-medium shadow-sm animate-in fade-in slide-in-from-bottom-1 duration-300 ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-50'}`}>{msg.content}</div>
              </div>
            ))}
            {isTyping && <div className="flex justify-start"><div className="rounded-2xl bg-zinc-100 px-4 py-3 dark:bg-zinc-900"><div className="flex gap-1"><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:0.2s]" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:0.4s]" /></div></div></div>}
          </div>

          {/* Suggestions Layer */}
          {messages.length < 3 && !isTyping && (
            <div className="px-6 py-2 overflow-x-auto no-scrollbar flex gap-2">
               {suggestions.map((s, i) => (
                 <button key={i} onClick={() => handleSend(s)} className="whitespace-nowrap rounded-xl bg-blue-50 px-4 py-2 text-[10px] font-bold text-blue-600 border border-blue-100 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-400 transition-all hover:bg-blue-100">{s}</button>
               ))}
            </div>
          )}

          {/* Handover & Input */}
          <div className="p-6 space-y-4 border-t border-zinc-100 dark:border-zinc-900">
             <a href={`https://wa.me/${developerWA}`} target="_blank" className={`flex items-center justify-center gap-2 rounded-2xl py-3.5 text-[10px] font-black uppercase tracking-widest transition-all ${isHighIntent ? 'bg-green-500 text-white shadow-xl shadow-green-500/30' : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400'}`}>
               <Phone className="h-3.5 w-3.5" /> {isHighIntent ? 'Prioritas: Hubungi Sales' : 'Hubungi Sales Manusia'}
             </a>
             <div className="relative">
               <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder="Tanya tentang unit ini..." className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3.5 pl-4 pr-12 text-sm font-medium focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100" />
               <button onClick={() => handleSend()} disabled={isTyping} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-zinc-900 p-2 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"><Send className="h-4 w-4" /></button>
             </div>
          </div>
        </div>
      )}

      {/* Main Toggle */}
      <button onClick={() => setIsOpen(!isOpen)} className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-900 text-white shadow-2xl transition-all hover:scale-110 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 relative">
        {isOpen ? <X className="h-6 w-6" /> : (
          <div className="relative">
             {isHighIntent && <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-blue-500 animate-ping" />}
             <MessageCircle className="h-6 w-6" />
          </div>
        )}
      </button>
    </div>
  );
};
