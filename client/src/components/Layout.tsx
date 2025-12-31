import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Flame, Trophy, MessageSquare, Hexagon, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useUser } from "@/hooks/use-data";
import { motion, AnimatePresence } from "framer-motion";

export default function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Using ID 1 as current user for demo
  const { data: user } = useUser(1);

  const navItems = [
    { href: "/", label: "Rituals", icon: Flame },
    { href: "/collection", label: "My Collection", icon: Hexagon },
    { href: "/bot", label: "Sport Bot", icon: MessageSquare },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card/50 backdrop-blur-xl h-screen sticky top-0 z-50">
        <div className="p-6">
          <h1 className="text-2xl font-black italic tracking-tighter text-primary flex items-center gap-2">
            <Flame className="w-8 h-8 fill-current" />
            PEPPER.
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium uppercase tracking-wide group relative overflow-hidden",
                  isActive 
                    ? "text-primary bg-primary/10 shadow-[0_0_20px_rgba(255,0,70,0.15)]" 
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                <Icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", isActive && "fill-current")} />
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="activeNav"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-primary"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 mt-auto border-t border-border bg-black/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20">
              {user?.username?.substring(0, 2).toUpperCase() || "ME"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold truncate text-sm">{user?.username || "Loading..."}</p>
              <p className="text-xs text-primary font-mono">{user?.points || 0} PTS</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 border-b border-border bg-background/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="flex items-center gap-2 text-primary font-black italic text-xl">
          <Flame className="w-6 h-6 fill-current" />
          PEPPER.
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 top-16 bg-background z-40 p-4"
          >
            <nav className="space-y-4">
              {navItems.map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href}
                  className="block p-4 text-xl font-bold uppercase border-b border-border"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
