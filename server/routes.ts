
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Seed Data
  async function seed() {
    const existingRituals = await storage.getRituals();
    if (existingRituals.length === 0) {
      await storage.createRitual({
        title: "Mint Victory Badge",
        description: "Mint your first NFT to celebrate the team's victory.",
        type: "mint",
        rewardPoints: 50,
        isActive: true
      });
      await storage.createRitual({
        title: "Vote for MVP",
        description: "Cast your vote for the Most Valuable Player of the match.",
        type: "vote",
        rewardPoints: 20,
        isActive: true
      });
      await storage.createRitual({
        title: "Game Day Check-in",
        description: "Show your support by checking in on game day.",
        type: "action",
        rewardPoints: 10,
        isActive: true
      });
    }

    const tanawat = await storage.getUserByUsername("Tanawat");
    if (!tanawat) {
      await storage.createUser({
        username: "Tanawat",
        walletAddress: "0x123...abc"
      });
    }
  }
  
  await seed();

  // Users
  app.get(api.users.get.path, async (req, res) => {
    const user = await storage.getUser(Number(req.params.id));
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  });

  app.post(api.users.create.path, async (req, res) => {
    const user = await storage.createUser(req.body);
    res.status(201).json(user);
  });

  // NFTs
  app.get(api.nfts.list.path, async (req, res) => {
    const nfts = await storage.getNfts();
    res.json(nfts);
  });

  app.post(api.nfts.mint.path, async (req, res) => {
    try {
      // Simulate blockchain delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const nft = await storage.createNft({
        ownerId: req.body.userId,
        name: req.body.name,
        description: req.body.description,
        imageUrl: req.body.imageUrl,
        attributes: req.body.attributes
      });
      
      // Award points logic could go here
      
      res.status(201).json(nft);
    } catch (e) {
      res.status(400).json({ message: "Minting failed" });
    }
  });

  // Rituals
  app.get(api.rituals.list.path, async (req, res) => {
    const rituals = await storage.getRituals();
    res.json(rituals);
  });

  app.post(api.rituals.complete.path, async (req, res) => {
    const existing = await storage.getUserRitual(req.body.userId, req.body.ritualId);
    if (existing) {
      return res.status(400).json({ message: "Ritual already completed" });
    }
    const completed = await storage.createUserRitual(req.body);
    res.status(201).json(completed);
  });

  // Bot
  app.post(api.bot.message.path, async (req, res) => {
    const { message } = req.body;
    const lowerMsg = message.toLowerCase();
    
    let reply = "I'm the Sport Bot! How can I help you with your rituals today?";
    let action = undefined;

    if (lowerMsg.includes("mint") || lowerMsg.includes("badge")) {
      reply = "You can mint the exclusive 'Victory Badge' now! Head over to the Minting section.";
      action = "/mint";
    } else if (lowerMsg.includes("vote")) {
      reply = "Voting for the MVP is currently open. Cast your vote to earn 20 points!";
      action = "/rituals";
    } else if (lowerMsg.includes("hello") || lowerMsg.includes("hi")) {
      reply = "Hello Tanawat! Ready to support your team?";
    }

    res.json({ reply, action });
  });

  return httpServer;
}
