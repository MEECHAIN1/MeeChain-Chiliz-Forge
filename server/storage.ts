import { users, nfts, rituals, userRituals, type User, type InsertUser, type Nft, type InsertNft, type Ritual, type InsertRitual, type UserRitual, type InsertUserRitual } from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // NFTs
  getNfts(): Promise<Nft[]>;
  getNftsByUserId(userId: number): Promise<Nft[]>;
  createNft(nft: InsertNft): Promise<Nft>;

  // Rituals
  getRituals(): Promise<Ritual[]>;
  createRitual(ritual: InsertRitual): Promise<Ritual>;
  
  // User Rituals
  getUserRitual(userId: number, ritualId: number): Promise<UserRitual | undefined>;
  createUserRitual(userRitual: InsertUserRitual): Promise<UserRitual>;
  completeRitual(userRitual: any): Promise<UserRitual>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private nfts: Map<number, Nft>;
  private rituals: Map<number, Ritual>;
  private userRituals: Map<number, UserRitual>;
  
  private currentUserId: number;
  private currentNftId: number;
  private currentRitualId: number;
  private currentUserRitualId: number;

  constructor() {
    this.users = new Map();
    this.nfts = new Map();
    this.rituals = new Map();
    this.userRituals = new Map();
    
    this.currentUserId = 1;
    this.currentNftId = 1;
    this.currentRitualId = 1;
    this.currentUserRitualId = 1;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(Number(id));
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id, points: 0, walletAddress: insertUser.walletAddress ?? null };
    this.users.set(id, user);
    return user;
  }

  async getNfts(): Promise<Nft[]> {
    return Array.from(this.nfts.values());
  }

  async getNftsByUserId(userId: number): Promise<Nft[]> {
    return Array.from(this.nfts.values()).filter(nft => nft.ownerId === userId);
  }

  async createNft(insertNft: InsertNft): Promise<Nft> {
    const id = this.currentNftId++;
    const nft: Nft = { 
      ...insertNft, 
      id, 
      tokenId: `TOKEN-${id}`, 
      txHash: `0x${Math.random().toString(16).slice(2)}`,
      isMinted: true,
      createdAt: new Date(),
      attributes: insertNft.attributes ?? null
    };
    this.nfts.set(id, nft);
    return nft;
  }

  async getRituals(): Promise<Ritual[]> {
    return Array.from(this.rituals.values());
  }

  async createRitual(insertRitual: InsertRitual): Promise<Ritual> {
    const id = this.currentRitualId++;
    const ritual: Ritual = { ...insertRitual, id };
    this.rituals.set(id, ritual);
    return ritual;
  }

  async getUserRitual(userId: number, ritualId: number): Promise<UserRitual | undefined> {
    return Array.from(this.userRituals.values()).find(
      ur => ur.userId === userId && ur.ritualId === ritualId
    );
  }

  async createUserRitual(insertUserRitual: InsertUserRitual): Promise<UserRitual> {
    const id = this.currentUserRitualId++;
    const userRitual: UserRitual = { 
      ...insertUserRitual, 
      id,
      completedAt: new Date()
    };
    this.userRituals.set(id, userRitual);
    return userRitual;
  }

  async completeRitual(userRitual: any): Promise<UserRitual> {
    return this.createUserRitual(userRitual);
  }
}

export const storage = new MemStorage();
