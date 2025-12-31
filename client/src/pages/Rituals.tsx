import { useRituals } from "@/hooks/use-data";
import { RitualCard } from "@/components/RitualCard";
import { Loader2 } from "lucide-react";

export default function Rituals() {
  const { data: rituals, isLoading } = useRituals();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black italic text-primary mb-2">Ritual Grounds</h1>
        <p className="text-muted-foreground text-lg">Complete actions to prove your fandom and earn rewards.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rituals?.map((ritual) => (
            <RitualCard key={ritual.id} ritual={ritual} />
          ))}
          {/* Mock completed state for demo visual variety */}
          {rituals && rituals.length > 0 && (
             <RitualCard ritual={{...rituals[0], id: 999, title: "Morning Check-in", description: "You already checked in today."}} isCompleted={true} />
          )}
        </div>
      )}
    </div>
  );
}
