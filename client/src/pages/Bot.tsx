import { useBotMessage } from "@/hooks/use-data";
import { useState, useRef, useEffect } from "react";
import { Send, Bot as BotIcon, User as UserIcon, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
}

export default function Bot() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'bot', content: 'Ready for the game? I can help you find rituals to complete or suggest which badge to mint next!' }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const botMutation = useBotMessage();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || botMutation.isPending) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    botMutation.mutate(userMsg.content, {
      onSuccess: (data) => {
        const botMsg: Message = { 
          id: (Date.now() + 1).toString(), 
          role: 'bot', 
          content: data.reply 
        };
        setMessages(prev => [...prev, botMsg]);
      },
      onError: () => {
        const errorMsg: Message = { 
          id: (Date.now() + 1).toString(), 
          role: 'bot', 
          content: "Sorry, I lost connection to the stadium network. Try again?" 
        };
        setMessages(prev => [...prev, errorMsg]);
      }
    });
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col max-w-4xl mx-auto">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-black italic text-primary flex items-center justify-center gap-3">
          <BotIcon className="w-8 h-8" />
          SPORT BOT
        </h1>
        <p className="text-muted-foreground">Your AI companion for the match day experience.</p>
      </div>

      <div className="flex-1 overflow-y-auto bg-card border border-border rounded-2xl p-4 shadow-inner mb-4 custom-scrollbar">
        <div className="space-y-6">
          {messages.map((msg) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id}
              className={cn(
                "flex gap-4 max-w-[80%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                msg.role === 'user' ? "bg-primary text-white" : "bg-secondary text-primary"
              )}>
                {msg.role === 'user' ? <UserIcon size={20} /> : <BotIcon size={20} />}
              </div>
              
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed shadow-md",
                msg.role === 'user' 
                  ? "bg-primary text-primary-foreground rounded-tr-none" 
                  : "bg-secondary text-secondary-foreground rounded-tl-none"
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {botMutation.isPending && (
            <div className="flex gap-4 mr-auto">
              <div className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center shrink-0">
                <BotIcon size={20} />
              </div>
              <div className="bg-secondary p-4 rounded-2xl rounded-tl-none flex items-center gap-2 text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                Thinking...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about rituals, stats, or minting..."
          className="w-full bg-card border-2 border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/10 rounded-xl px-6 py-4 pr-16 text-foreground placeholder:text-muted-foreground/50 transition-all outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || botMutation.isPending}
          className="absolute right-2 top-2 bottom-2 aspect-square bg-primary text-primary-foreground rounded-lg flex items-center justify-center hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {botMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </button>
      </form>
    </div>
  );
}
