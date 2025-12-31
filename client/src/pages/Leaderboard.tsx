import { useUser } from "@/hooks/use-data";
import { Trophy, Medal, Crown } from "lucide-react";

export default function Leaderboard() {
  const { data: user } = useUser(1);
  
  // Mock data for leaderboard since we don't have a list users endpoint
  const leaderboard = [
    { id: 99, username: "CryptoKing", points: 15400, rank: 1 },
    { id: 2, username: "SoccerMom", points: 12200, rank: 2 },
    { id: 3, username: "GoalDigger", points: 9800, rank: 3 },
    { id: 4, username: "NetRunner", points: 8500, rank: 4 },
    { id: 1, username: user?.username || "You", points: user?.points || 0, rank: 42 },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-black italic text-primary mb-2 flex items-center justify-center gap-3">
          <Trophy className="w-10 h-10" />
          LEADERBOARD
        </h1>
        <p className="text-muted-foreground">Top fans of the season. Are you elite?</p>
      </div>

      <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
        {leaderboard.slice(0, 3).map((player) => (
          <div 
            key={player.id}
            className="p-6 flex items-center gap-4 border-b border-white/5 bg-gradient-to-r from-primary/5 to-transparent relative overflow-hidden"
          >
            <div className="w-12 h-12 flex items-center justify-center font-black text-2xl italic">
              {player.rank === 1 && <Crown className="text-yellow-400 w-8 h-8" />}
              {player.rank === 2 && <Medal className="text-gray-300 w-8 h-8" />}
              {player.rank === 3 && <Medal className="text-orange-400 w-8 h-8" />}
            </div>
            
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center font-bold text-lg">
              {player.username.substring(0, 2).toUpperCase()}
            </div>
            
            <div className="flex-1">
              <p className="font-bold text-lg">{player.username}</p>
              <p className="text-sm text-primary font-mono font-bold">VIP MEMBER</p>
            </div>
            
            <div className="text-right">
              <p className="text-2xl font-black">{player.points.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Points</p>
            </div>
          </div>
        ))}
        
        {/* Divider for user's rank */}
        <div className="h-4 bg-black/50 border-y border-white/5 relative">
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="bg-card px-4 text-xs text-muted-foreground font-mono">...</div>
          </div>
        </div>

        {/* User's Rank */}
        {user && (
           <div className="p-6 flex items-center gap-4 bg-primary/10 border-l-4 border-primary">
            <div className="w-12 h-12 flex items-center justify-center font-black text-xl italic text-muted-foreground">
              #{leaderboard[4].rank}
            </div>
            
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-primary/25">
              {user.username.substring(0, 2).toUpperCase()}
            </div>
            
            <div className="flex-1">
              <p className="font-bold text-lg">{user.username}</p>
              <p className="text-sm text-muted-foreground">That's you!</p>
            </div>
            
            <div className="text-right">
              <p className="text-2xl font-black">{user.points.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Points</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
