import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { MessageSquare, X, Send, Bot, User, Hourglass } from 'lucide-react';

export default function SupportChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial",
      sender: "ai",
      text: "Namaste! Welcome to Extreme Travel. 🌍 I compile live taxi dispatches, hotel savings, and tour advisory inputs. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setLoading(true);

    try {
      const response = await fetch('/api/support/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: [...messages, userMsg] })
      });

      const data = await response.json();
      if (response.ok && data.reply) {
        setMessages(prev => [...prev, {
          id: `msg-ai-${Date.now()}`,
          sender: 'ai',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      } else {
        throw new Error();
      }
    } catch {
      // Offline fallback text reply
      setMessages(prev => [...prev, {
        id: `msg-err-${Date.now()}`,
        sender: 'ai',
        text: "Apologies! Our dispatch satellite link is running behind. You can apply standard coupon codes like XTREME50 or verify ride OTPs directly on the map panel.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="support-section" className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* Floating Sparkly Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-tr from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-full p-3.5 shadow-2xl shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all text-sm font-semibold cursor-pointer border border-white/10"
        >
          <MessageSquare className="w-5 h-5 animate-pulse" />
          <span className="hidden sm:inline">Support Chat (AI)</span>
        </button>
      )}

      {/* Slideout Chat Deck Frame */}
      {isOpen && (
        <div className="w-[320px] sm:w-[360px] h-[460px] bg-slate-900 border border-blue-900/40 rounded-2xl flex flex-col overflow-hidden shadow-2xl shadow-blue-950">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-950 to-slate-950 p-3.5 border-b border-blue-900/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600/25 border border-blue-500/30 flex items-center justify-center">
                <Bot className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-100">Extreme AI Companion</h3>
                <span className="text-xxxxs font-mono text-cyan-400 tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 block"></span>
                  ONLINE (GEMINI CHATBOT)
                </span>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded bg-slate-800/80 hover:bg-slate-800 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-950/60">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xxx s font-bold mt-1 shrink-0 ${
                    isUser ? 'bg-blue-600 text-white' : 'bg-slate-800 text-cyan-400'
                  }`}>
                    {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  </div>

                  <div className={`p-2.5 rounded-xl text-xxs max-w-[80%] leading-relaxed ${
                    isUser
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-slate-900 border border-slate-800 text-gray-300 rounded-tl-none'
                  }`}>
                    <p>{msg.text}</p>
                    <span className="font-mono text-xxxxs text-gray-400 block text-right mt-1 opacity-70">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-slate-800 text-cyan-400 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-slate-900 border border-slate-850 p-2.5 rounded-xl rounded-tl-none text-xxs text-gray-400 italic font-light flex items-center gap-1">
                  <Hourglass className="w-3 h-3 text-cyan-400 animate-spin" />
                  <span>Gemini drafting help...</span>
                </div>
              </div>
            )}
            <div ref={chatBottomRef}></div>
          </div>

          {/* Control input form */}
          <form onSubmit={handleSendMessage} className="p-2 border-t border-slate-800 bg-slate-900 flex gap-2">
            <input
              type="text"
              placeholder="Ask about booking cabs, OTP, resorts..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-xxs rounded-lg p-2 flex-1 focus:outline-none focus:border-blue-500 text-white"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white shadow shadow-blue-600/10 cursor-pointer disabled:opacity-55 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
