import { useRituals, useUser } from "@/hooks/use-data";
import { RitualCard } from "@/components/RitualCard";
import { motion } from "framer-motion";
import { Loader2, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { data: user, isLoading: userLoading } = useUser(1);
  const { data: rituals, isLoading: ritualsLoading } = useRituals();

  if (userLoading || ritualsLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Filter active rituals
  const activeRituals = rituals?.filter(r => r.isActive).slice(0, 3) || [];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-primary to-purple-900 p-8 md:p-12 text-white">
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-black italic mb-4 neon-text">
              GAME DAY IS HERE
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8 max-w-lg font-light">
              Complete rituals, earn points, and mint exclusive Victory Badges. Your loyalty is your currency.
            </p>
            <div className="flex gap-4">
              <Link 
                href="/collection" 
                className="bg-white text-primary px-6 py-3 rounded-xl font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors shadow-lg"
              >
                My Collection
              </Link>
              <Link 
                href="/bot" 
                className="bg-black/30 backdrop-blur text-white border border-white/20 px-6 py-3 rounded-xl font-bold uppercase tracking-wider hover:bg-black/40 transition-colors"
              >
                Ask The Bot
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-1/4 translate-y-1/4">
          <Zap size={400} />
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border p-6 rounded-2xl">
          <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Current Points</p>
          <p className="text-3xl font-black text-primary mt-1">{user?.points || 0}</p>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl">
          <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Rituals Done</p>
          <p className="text-3xl font-black text-white mt-1">12</p>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl">
          <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">NFTs Owned</p>
          <p className="text-3xl font-black text-white mt-1">4</p>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl">
          <p className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Global Rank</p>
          <p className="text-3xl font-black text-white mt-1">#42</p>
        </div>
      </section>

      {/* Featured Rituals */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Daily Rituals</h2>
          <Link href="/rituals" className="text-primary hover:text-primary/80 font-mono text-sm uppercase font-bold">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeRituals.map((ritual) => (
            <RitualCard key={ritual.id} ritual={ritual} />
          ))}
        </div>
      </section>
    </div>
  );
}
