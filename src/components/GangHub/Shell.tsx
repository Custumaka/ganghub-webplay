// src/components/GangHub/Shell.tsx
import { MemoryRouter, Routes, Route, NavLink } from "react-router-dom";
import { useState } from "react";
import { Gang, Territory, Quest, Member, Lock, Key, CryptoOrder } from "@/types/gang";

import { Dashboard }    from "./Dashboard";
import { Territories }  from "./Territories";
import { Quests }       from "./Quests";
import { Members }      from "./Members";
import { LocksKeys }    from "./LocksKeys";
import { CryptoMarket } from "./CryptoMarket";
import { DevConsole }   from "./DevConsole";

const gang: Gang = {
  id: "g-1",
  name: "Los Santos Cartel",
  level: 7,
  xp: 5400,
  xpToNextLevel: 8000,
  members: 12,
  territories: 3,
  incomePerHour: 18500,
  balance: 452300,
};

const territories: Territory[] = [
  { id: "t-1", name: "Downtown LS", owner: "Los Santos Cartel", income: 9500, defense: 2, isUnderAttack: false, attackers: null, resources: ["cash", "supplies"] },
  { id: "t-2", name: "Vespucci",    owner: "The Cobras",        income: 4200, defense: 1, isUnderAttack: true,  attackers: "The Cobras", resources: ["routes"] },
  { id: "t-3", name: "Industrial",  owner: "Los Santos Cartel", income: 4800, defense: 3, isUnderAttack: false, attackers: null, resources: ["chemicals"] },
];

const quests: Quest[] = [
  { id: "q-1", title: "Deliver 5 packages", description: "Move contraband safely", type: "daily", xpReward: 200, moneyReward: 8000, progress: 2, maxProgress: 5, participants: 3, status: "in_progress" },
  { id: "q-2", title: "Control 2 zones",    description: "Hold areas for 20m",     type: "weekly", xpReward: 600, moneyReward: 25000, progress: 0, maxProgress: 2, participants: 0, status: "available" },
];

const members: Member[] = [
  { id: "m-1", name: "Martinez", role: "Boss",       status: "online",  contribution: 1200, joinDate: "2024-01-10" },
  { id: "m-2", name: "Silva",    role: "Tech",       status: "offline", contribution: 400,  joinDate: "2024-05-03" } as any, // om "Tech" ej finns i unionen, byt till "Lieutenant"/"Associate"
  { id: "m-3", name: "Hex",      role: "Lieutenant", status: "online",  contribution: 900,  joinDate: "2024-03-22" },
];

const lockData: Lock = { id: "lock-1", level: 2, cost: 5000, lastChanged: new Date().toISOString() };
const keysData: Key[] = [
  { id: "k-1", type: "physical", holder: "Martinez", issuedBy: "Boss", issuedDate: new Date().toISOString(), status: "active" },
  { id: "k-2", type: "digital",  holder: "Hex",      issuedBy: "Boss", issuedDate: new Date().toISOString(), status: "active" },
];

const orders: CryptoOrder[] = [
  { id: "o-1", type: "buy",  token: "BLK", amount: 50,  price: 120, total: 6000,  status: "pending",   timestamp: new Date().toISOString() },
  { id: "o-2", type: "sell", token: "BLK", amount: 10,  price: 150, total: 1500,  status: "completed", timestamp: new Date().toISOString() },
];

export default function GangHubShell() {
  const [hasRTG, setHasRTG] = useState(true);

  const tabs: Array<[string, string]> = [
    ["Dashboard", "/"],
    ["Territories", "/territories"],
    ["Quests", "/quests"],
    ["Members", "/members"],
    ["Locks & Keys", "/locks"],
    ["Crypto", "/crypto"],
    ["Dev", "/dev"],
  ];

  return (
    <MemoryRouter>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-950 px-4 py-2">
          <nav className="flex flex-wrap gap-2">
            {tabs.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1 text-sm ${isActive ? "bg-white text-black" : "bg-neutral-800 hover:bg-neutral-700"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={() => setHasRTG((v) => !v)}
            className="rounded-lg bg-neutral-800 px-3 py-1 text-xs hover:bg-neutral-700"
            title="Toggle RTG installed"
          >
            RTG: {hasRTG ? "ON" : "OFF"}
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <Routes>
            <Route path="/"            element={<Dashboard   gang={gang} />} />
            <Route path="/territories" element={<Territories territories={territories} />} />
            <Route path="/quests"      element={<Quests      quests={quests} />} />
            <Route path="/members"     element={<Members     members={members} />} />
            <Route path="/locks"       element={<LocksKeys   lock={lockData} keys={keysData} />} />
            <Route path="/crypto"      element={<CryptoMarket orders={orders} hasRTG={hasRTG} />} />
            <Route path="/dev"         element={<DevConsole  />} />
          </Routes>
        </div>
      </div>
    </MemoryRouter>
  );
}
