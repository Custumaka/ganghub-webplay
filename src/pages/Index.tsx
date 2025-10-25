import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/GangHub/Header";
import { Dashboard } from "@/components/GangHub/Dashboard";
import { Territories } from "@/components/GangHub/Territories";
import { Quests } from "@/components/GangHub/Quests";
import { Members } from "@/components/GangHub/Members";
import { LocksKeys } from "@/components/GangHub/LocksKeys";
import { CryptoMarket } from "@/components/GangHub/CryptoMarket";
import { DevConsole } from "@/components/GangHub/DevConsole";
import {
  mockGang,
  mockTerritories,
  mockQuests,
  mockMembers,
  mockLock,
  mockKeys,
  mockCryptoOrders,
} from "@/data/mockData";
import {
  LayoutDashboard,
  Map,
  Target,
  Users,
  Lock,
  Bitcoin,
  Terminal,
} from "lucide-react";

const Index = () => {
  const [policeWarning] = useState(false);
  const [hasRTG] = useState(true); // Set to false to see locked crypto market

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card">
      <Header gang={mockGang} policeWarning={policeWarning} />
      
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid grid-cols-7 gap-2 bg-card/50 p-2 rounded-lg border border-border">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="territories" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Map className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Territorier</span>
            </TabsTrigger>
            <TabsTrigger value="quests" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Target className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Quests</span>
            </TabsTrigger>
            <TabsTrigger value="members" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Users className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Medlemmar</span>
            </TabsTrigger>
            <TabsTrigger value="locks" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Lock className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Lås</span>
            </TabsTrigger>
            <TabsTrigger value="crypto" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Bitcoin className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Crypto</span>
            </TabsTrigger>
            <TabsTrigger value="dev" className="data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground">
              <Terminal className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Dev</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <Dashboard gang={mockGang} />
          </TabsContent>

          <TabsContent value="territories" className="space-y-6">
            <Territories territories={mockTerritories} />
          </TabsContent>

          <TabsContent value="quests" className="space-y-6">
            <Quests quests={mockQuests} />
          </TabsContent>

          <TabsContent value="members" className="space-y-6">
            <Members members={mockMembers} />
          </TabsContent>

          <TabsContent value="locks" className="space-y-6">
            <LocksKeys lock={mockLock} keys={mockKeys} />
          </TabsContent>

          <TabsContent value="crypto" className="space-y-6">
            <CryptoMarket orders={mockCryptoOrders} hasRTG={hasRTG} />
          </TabsContent>

          <TabsContent value="dev" className="space-y-6">
            <DevConsole />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
