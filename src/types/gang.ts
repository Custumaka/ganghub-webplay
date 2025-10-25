// src/types/gang.ts

export interface Gang {
  id: string;
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  members: number;
  territories: number;
  incomePerHour: number;
  balance: number;
}

export interface Territory {
  id: string;
  name: string;
  owner: string | null;
  income: number;
  defense: number;
  isUnderAttack: boolean;
  attackers: string | null;
  resources: string[];
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: "daily" | "weekly" | "event";
  xpReward: number;
  moneyReward: number;
  progress: number;
  maxProgress: number;
  participants: number;
  status: "available" | "in_progress" | "completed";
  requirements?: string[];
}

export interface Member {
  id: string;
  name: string;
  role: "Boss" | "Underboss" | "Lieutenant" | "Soldier" | "Associate";
  status: "online" | "offline";
  contribution: number;
  joinDate: string;
}

export interface Lock {
  id: string;
  level: number;
  cost: number;
  lastChanged: string;
}

export interface Key {
  id: string;
  type: "physical" | "digital";
  holder: string;
  issuedBy: string;
  issuedDate: string;
  status: "active" | "revoked";
}

export interface CryptoOrder {
  id: string;
  type: "buy" | "sell";
  token: string;
  amount: number;
  price: number;
  total: number;
  status: "pending" | "completed" | "cancelled";
  timestamp: string;
}

export interface PoliceHackAttempt {
  id: string;
  timestamp: string;
  success: boolean;
  duration?: number;
  officer: string;
}
