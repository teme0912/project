"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
export const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const newMessages = [...messages, { id: Date.now().toString(), role: 'user', content: input }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    const aiMessageId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: aiMessageId, role: 'assistant', content: '' }]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });

      if (!res.ok) {
        throw new Error("Failed to connect to the AI API. Please ensure your GOOGLE_GENERATIVE_AI_API_KEY is properly set in .env.local");
      }
      
      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let aiText = "";

      while (reader) {
        const { value, done } = await reader.read();
        if (value) {
          aiText += decoder.decode(value, { stream: true });
          setMessages(prev => prev.map(m => m.id === aiMessageId ? { ...m, content: aiText } : m));
        }
        if (done) break;
      }
    } catch(err: any) {
      console.error(err);
      setMessages(prev => prev.map(m => m.id === aiMessageId ? { ...m, content: "⚠️ API Error: " + err.message } : m));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-80 h-96 sm:w-96 sm:h-[450px] bg-white dark:bg-[#111114] rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-indigo-600 text-white flex justify-between items-center shadow-md z-10">
              <div className="flex items-center gap-2">
                <Bot size={20} />
                <span className="font-bold tracking-wide">Temesgen AI</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-indigo-500 p-1 rounded-full transition-colors"><X size={18} /></button>
            </div>
            
            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50 dark:bg-transparent flex flex-col gap-3">
              {messages.length === 0 ? (
                <div className="text-center text-sm text-slate-500 dark:text-zinc-400 mt-auto mb-auto">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Bot size={24} className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <p>Hi! I'm Temesgen's AI assistant.</p>
                  <p className="mt-1">Ask me about his projects, skills, or background in Trade & Tech.</p>
                </div>
              ) : (
                messages.map((m: any) => (
                  <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-2 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] ${m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300'}`}>
                        {m.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                      </div>
                      <div className={`p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-200 dark:bg-white/5 dark:text-zinc-200 rounded-tl-none'} shadow-sm`}>
                        {m.content}
                      </div>
                    </div>
                  </div>
                ))
              )}
              {isLoading && (
                <div className="flex justify-start">
                   <div className="flex gap-2 max-w-[85%] flex-row">
                      <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300">
                        <Bot size={12} />
                      </div>
                      <div className="p-3 rounded-2xl text-sm bg-slate-200 dark:bg-white/5 dark:text-zinc-200 rounded-tl-none shadow-sm flex items-center gap-1">
                        <motion.div className="w-1.5 h-1.5 bg-zinc-400 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                        <motion.div className="w-1.5 h-1.5 bg-zinc-400 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                        <motion.div className="w-1.5 h-1.5 bg-zinc-400 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                      </div>
                   </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 bg-white dark:bg-[#111114] border-t border-slate-100 dark:border-white/5 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={handleInputChange}
                disabled={isLoading}
                placeholder={isLoading ? "AI is thinking..." : "Type a message..."}
                className="flex-1 text-slate-900 group dark:text-white bg-slate-100 dark:bg-white/5 border border-transparent dark:border-white/5 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-[#1a1a1f] outline-none transition-all disabled:opacity-50"
              />
              <button 
                type="submit" 
                disabled={isLoading || !input.trim()}
                className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-colors flex items-center justify-center w-10 h-10 flex-shrink-0"
              >
                <Send size={16} className="ml-0.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-indigo-600 text-white w-14 h-14 rounded-full shadow-lg hover:bg-indigo-700 transition-colors flex items-center justify-center ml-auto border-2 border-indigo-400/30 backdrop-blur-md"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
};

// CRITICAL: Ensure this is a default export
export default AIChatWidget;