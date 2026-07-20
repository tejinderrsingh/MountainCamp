import React from "react";
import { MessageSquare, X, Send, Compass, User, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
}

export default function AiChatbot() {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      id: "init",
      sender: "ai",
      text: "Greetings explorer! 🌲 I'm your MountainCamp route co-pilot. Ask me anything about our specialized rigs, solar configurations, backcountry campsites, or booking details."
    }
  ]);
  const [inputValue, setInputValue] = React.useState<string>("");
  const [isTyping, setIsTyping] = React.useState<boolean>(false);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  const promptSuggestions = [
    "Tell me about Glacier Vista specs",
    "How do off-grid solar panels work?",
    "Do you have checkout promo codes?",
    "Best camp spots near Banff"
  ];

  // Auto-scroll to bottom
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    try {
      // Package conversation log
      const history = messages.slice(-6).map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch("/api/ai-chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          chatHistory: history
        })
      });

      if (!res.ok) {
        throw new Error("Chat bot API failure");
      }

      const data = await res.json();
      
      setMessages(prev => [...prev, {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.response
      }]);

    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: `ai-err-${Date.now()}`,
        sender: "ai",
        text: "I experienced a brief signal dropout in this mountain pass. My direct router is re-synchronizing, but you can use coupon code 'EXPLORE50' on checkout for a guaranteed 50$ discount!"
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="ai-floating-chatbot">
      <AnimatePresence>
        
        {/* Expanded Chat Box */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 35 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 35 }}
            className="w-80 sm:w-96 h-[500px] bg-emerald-950 border border-emerald-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col backdrop-blur-xl"
            id="chatbot-expanded-window"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-950 to-emerald-900 border-b border-emerald-900/40 p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-amber-500/20 rounded-lg text-amber-400">
                  <Compass className="h-4.5 w-4.5 animate-spin" style={{ animationDuration: '10s' }} />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-sans">Alpine AI Co-Pilot</h4>
                  <span className="block text-[9px] text-emerald-400 font-mono font-bold uppercase">FLEET & WEATHER SCOUT</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-emerald-900/60 rounded-lg text-emerald-200 hover:text-white transition-colors"
                id="close-chatbot-btn"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Message Pane */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 text-xs" id="chat-messages-scroll-pane">
              {messages.map((msg) => {
                const isAi = msg.sender === "ai";
                return (
                  <div key={msg.id} className={`flex items-start gap-2 ${!isAi ? "flex-row-reverse text-right" : ""}`}>
                    <div className={`p-1.5 rounded-lg flex-shrink-0 ${isAi ? "bg-amber-500/10 text-amber-400" : "bg-emerald-900/60 text-emerald-200"}`}>
                      {isAi ? <Sparkles className="h-3 w-3" /> : <User className="h-3 w-3" />}
                    </div>
                    <div className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                      isAi 
                        ? "bg-emerald-900/20 border border-emerald-900/60 text-emerald-100" 
                        : "bg-amber-500 text-emerald-950 font-medium"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-amber-500/10 rounded-lg text-amber-400">
                    <Sparkles className="h-3 w-3 animate-pulse" />
                  </div>
                  <div className="p-3 bg-emerald-900/15 border border-emerald-900/30 text-emerald-300 rounded-2xl italic">
                    Co-pilot plotting trail specs...
                  </div>
                </div>
              )}
              
              {/* Anchor for scroll */}
              <div ref={scrollRef} />
            </div>

            {/* Suggestions Box */}
            {messages.length === 1 && (
              <div className="px-4 py-2 bg-emerald-900/10 border-t border-emerald-900/30 flex flex-wrap gap-1.5" id="chat-suggestions-box">
                {promptSuggestions.map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(sug)}
                    className="text-[10px] bg-emerald-950 hover:bg-emerald-900 border border-emerald-800/60 px-2 py-1 rounded-lg text-emerald-200 transition-colors"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}

            {/* Footer Form Input */}
            <form onSubmit={handleFormSubmit} className="p-3 bg-emerald-950 border-t border-emerald-900/40 flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask about our rigs or routes..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-grow bg-emerald-900/30 border border-emerald-900 rounded-xl px-3 py-2 text-xs text-white focus:ring-1 focus:ring-amber-500 focus:outline-none"
                id="chatbot-input-field"
              />
              <button
                type="submit"
                id="submit-chat-message"
                className="p-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 rounded-xl text-white shadow"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

          </motion.div>
        )}

      </AnimatePresence>

      {/* Floating badge */}
      {!isOpen && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center cursor-pointer border border-white/10"
          aria-label="Open AI chatbot"
          id="chatbot-trigger-bubble"
        >
          <MessageSquare className="h-6 w-6" />
        </motion.button>
      )}

    </div>
  );
}
