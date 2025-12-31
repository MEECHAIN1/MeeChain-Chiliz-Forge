import { motion } from "framer-motion";
import { CheckCircle2, Flame, Loader2 } from "lucide-react";
import { type Ritual } from "@shared/schema";
import { useCompleteRitual } from "@/hooks/use-data";
import { cn } from "@/lib/utils";

interface RitualCardProps {
  ritual: Ritual;
  isCompleted?: boolean;
}

export function RitualCard({ ritual, isCompleted = false }: RitualCardProps) {
  const completeMutation = useCompleteRitual();

  const handleComplete = () => {
    if (isCompleted || completeMutation.isPending) return;
    completeMutation.mutate({
      ritualId: ritual.id,
      userId: 1, // Hardcoded for demo
      status: "completed"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative overflow-hidden rounded-2xl p-6 border transition-all duration-300",
        isCompleted 
          ? "bg-secondary/30 border-primary/20" 
          : "bg-card border-border hover:border-primary hover:shadow-[0_0_30px_rgba(255,0,70,0.1)]"
      )}
    >
      <div className="absolute top-0 right-0 p-4">
        <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">
          +{ritual.rewardPoints} PTS
        </span>
      </div>

      <div className="mb-4">
        <div className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center mb-4",
          isCompleted ? "bg-primary/20 text-primary" : "bg-secondary text-white"
        )}>
          {isCompleted ? <CheckCircle2 /> : <Flame className={cn("fill-current", ritual.type === 'vote' ? "text-purple-500" : "text-orange-500")} />}
        </div>
        
        <h3 className="text-xl font-bold mb-2">{ritual.title}</h3>
        <p className="text-muted-foreground text-sm line-clamp-2">
          {ritual.description}
        </p>
      </div>

      <button
        onClick={handleComplete}
        disabled={isCompleted || completeMutation.isPending}
        className={cn(
          "w-full py-3 rounded-lg font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-all",
          isCompleted
            ? "bg-transparent text-primary cursor-default"
            : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
        )}
      >
        {completeMutation.isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Processing...
          </>
        ) : isCompleted ? (
          <>
            <CheckCircle2 className="w-4 h-4" />
            Completed
          </>
        ) : (
          "Complete Ritual"
        )}
      </button>
      
      {/* Background decoration */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl pointer-events-none" />
    </motion.div>
  );
}
