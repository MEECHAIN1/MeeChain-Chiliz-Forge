import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertUser, type InsertNft, type InsertUserRitual } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

// ==========================================
// USER HOOKS
// ==========================================

export function useUser(id: number) {
  return useQuery({
    queryKey: [api.users.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.users.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch user");
      return api.users.get.responses[200].parse(await res.json());
    },
    // Mock user ID 1 is always available for this demo
    retry: false, 
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertUser) => {
      const res = await fetch(api.users.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create user");
      return api.users.create.responses[201].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.setQueryData([api.users.get.path, data.id], data);
      toast({ title: "Welcome!", description: `User ${data.username} created.` });
    },
  });
}

// ==========================================
// RITUAL HOOKS
// ==========================================

export function useRituals() {
  return useQuery({
    queryKey: [api.rituals.list.path],
    queryFn: async () => {
      const res = await fetch(api.rituals.list.path);
      if (!res.ok) throw new Error("Failed to fetch rituals");
      return api.rituals.list.responses[200].parse(await res.json());
    },
  });
}

export function useCompleteRitual() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertUserRitual) => {
      const res = await fetch(api.rituals.complete.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to complete ritual");
      return api.rituals.complete.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.rituals.list.path] });
      // Invalidate user to refresh points
      queryClient.invalidateQueries({ queryKey: [api.users.get.path] });
      toast({ 
        title: "Ritual Completed!", 
        description: "Points have been added to your balance.",
        variant: "default",
      });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to complete ritual. Try again.",
        variant: "destructive",
      });
    }
  });
}

// ==========================================
// NFT HOOKS
// ==========================================

export function useNfts() {
  return useQuery({
    queryKey: [api.nfts.list.path],
    queryFn: async () => {
      const res = await fetch(api.nfts.list.path);
      if (!res.ok) throw new Error("Failed to fetch NFTs");
      return api.nfts.list.responses[200].parse(await res.json());
    },
  });
}

export function useMintNft() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertNft & { userId: number }) => {
      const res = await fetch(api.nfts.mint.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to mint NFT");
      return api.nfts.mint.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.nfts.list.path] });
      toast({ 
        title: "Mint Successful!", 
        description: "Your new badge is now in your collection.",
        className: "border-primary text-primary-foreground bg-primary",
      });
    },
  });
}

// ==========================================
// BOT HOOKS
// ==========================================

export function useBotMessage() {
  return useMutation({
    mutationFn: async (message: string) => {
      const res = await fetch(api.bot.message.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (!res.ok) throw new Error("Failed to message bot");
      return api.bot.message.responses[200].parse(await res.json());
    },
  });
}
