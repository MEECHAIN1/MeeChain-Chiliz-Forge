import { useNfts, useMintNft, useUser } from "@/hooks/use-data";
import { NftCard } from "@/components/NftCard";
import { Loader2, Plus, Sparkles } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Collection() {
  const { data: nfts, isLoading } = useNfts();
  const { data: user } = useUser(1);
  const mintMutation = useMintNft();
  const [isOpen, setIsOpen] = useState(false);

  // Unsplash images with descriptive comments
  const PREVIEW_IMAGE = "https://images.unsplash.com/photo-1614853316476-de00d14cb1fc?w=800&q=80"; // Abstract vibrant 3D shape
  
  const handleMint = () => {
    mintMutation.mutate({
      name: "Victory Badge #88",
      description: "Commemorating the great win of the season.",
      imageUrl: PREVIEW_IMAGE,
      attributes: { rarity: "Epic", season: "2024", match: "Derby" },
      userId: 1,
    }, {
      onSuccess: () => setIsOpen(false)
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black italic text-primary mb-2">My Collection</h1>
          <p className="text-muted-foreground">Manage your digital assets and badges.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <button className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold uppercase tracking-wider hover:bg-primary/90 shadow-lg shadow-primary/20 flex items-center gap-2 transition-all hover:scale-105 active:scale-95">
              <Plus className="w-5 h-5" />
              Mint New Badge
            </button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black italic text-center">Mint Victory Badge</DialogTitle>
            </DialogHeader>
            
            <div className="p-4 space-y-6">
              <div className="aspect-square rounded-xl overflow-hidden relative border-2 border-primary/20 bg-black">
                <img src={PREVIEW_IMAGE} alt="Preview" className="w-full h-full object-cover" />
                {mintMutation.isPending && (
                  <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-primary">
                    <Loader2 className="w-12 h-12 animate-spin mb-4" />
                    <p className="font-mono text-sm animate-pulse">CONFIRMING BLOCKCHAIN TX...</p>
                  </div>
                )}
              </div>
              
              <div className="space-y-2 text-center">
                <h3 className="text-xl font-bold">Victory Badge #88</h3>
                <p className="text-sm text-muted-foreground">
                  Cost: <span className="text-primary font-bold">50 PTS</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Balance: {user?.points || 0} PTS
                </p>
              </div>

              <Button 
                onClick={handleMint} 
                disabled={mintMutation.isPending || (user?.points || 0) < 50}
                className="w-full py-6 text-lg font-black uppercase bg-primary hover:bg-primary/90"
              >
                {mintMutation.isPending ? "Minting..." : "Confirm Mint"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {nfts?.map((nft) => (
              <NftCard key={nft.id} nft={nft} />
            ))}
          </AnimatePresence>
          
          {nfts?.length === 0 && (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-border rounded-3xl">
              <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-bold text-muted-foreground">No Items Yet</h3>
              <p className="text-sm text-muted-foreground/60 mt-2">Complete rituals to earn points and mint your first badge.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
