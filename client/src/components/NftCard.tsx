import { motion } from "framer-motion";
import { type Nft } from "@shared/schema";

export function NftCard({ nft }: { nft: Nft }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,0,70,0.15)]"
    >
      <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-secondary to-black">
        <img 
          src={nft.imageUrl} 
          alt={nft.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
        
        <div className="absolute bottom-4 left-4">
          <span className="px-2 py-1 rounded-md bg-primary text-white text-xs font-bold uppercase tracking-wider">
            Verified
          </span>
        </div>
      </div>

      <div className="p-4 relative">
        <h3 className="font-bold text-lg leading-tight mb-1">{nft.name}</h3>
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
          {nft.description}
        </p>
        
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          {nft.attributes && Object.entries(nft.attributes as Record<string, string>).map(([key, value]) => (
            <div key={key} className="bg-secondary/50 rounded px-2 py-1">
              <span className="text-gray-400 block text-[10px] uppercase">{key}</span>
              <span className="text-white font-semibold">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
