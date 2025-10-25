import { TrendingUp, Users, MapPin, Coins } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Gang } from "@/types/gang";
import { Progress } from "@/components/ui/progress";

interface DashboardProps {
  gang: Gang;
}

export const Dashboard = ({ gang }: DashboardProps) => {
  const xpPercentage = (gang.xp / gang.xpToNextLevel) * 100;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 terminal-border bg-gradient-to-br from-card to-card/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Nivå</p>
              <p className="text-3xl font-bold text-primary terminal-glow">
                {gang.level}
              </p>
            </div>
            <TrendingUp className="h-10 w-10 text-primary/50" />
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>XP Progress</span>
              <span>{gang.xp} / {gang.xpToNextLevel}</span>
            </div>
            <Progress value={xpPercentage} className="h-2" />
          </div>
        </Card>

        <Card className="p-6 terminal-border bg-gradient-to-br from-card to-card/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Medlemmar</p>
              <p className="text-3xl font-bold text-secondary terminal-glow">
                {gang.members}
              </p>
            </div>
            <Users className="h-10 w-10 text-secondary/50" />
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            8 online · 4 offline
          </p>
        </Card>

        <Card className="p-6 terminal-border bg-gradient-to-br from-card to-card/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Territorier</p>
              <p className="text-3xl font-bold text-accent terminal-glow">
                {gang.territories}
              </p>
            </div>
            <MapPin className="h-10 w-10 text-accent/50" />
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            +{gang.incomePerHour} SEK/tim
          </p>
        </Card>

        <Card className="p-6 terminal-border bg-gradient-to-br from-card to-card/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Balans</p>
              <p className="text-3xl font-bold text-warning terminal-glow">
                {gang.balance.toLocaleString()}
              </p>
            </div>
            <Coins className="h-10 w-10 text-warning/50" />
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            SEK
          </p>
        </Card>
      </div>

      <Card className="p-6 terminal-border">
        <h2 className="text-xl font-bold text-primary mb-4">
          Snabbåtkomst
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-muted/30 border border-border hover:border-primary transition-colors cursor-pointer">
            <h3 className="font-semibold text-foreground mb-2">Aktiva Quests</h3>
            <p className="text-2xl font-bold text-primary">2</p>
            <p className="text-xs text-muted-foreground mt-1">Pågående uppdrag</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border hover:border-secondary transition-colors cursor-pointer">
            <h3 className="font-semibold text-foreground mb-2">Inkomst idag</h3>
            <p className="text-2xl font-bold text-secondary">180,000</p>
            <p className="text-xs text-muted-foreground mt-1">SEK från alla källor</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border hover:border-accent transition-colors cursor-pointer">
            <h3 className="font-semibold text-foreground mb-2">Crypto Wallet</h3>
            <p className="text-2xl font-bold text-accent">45,230</p>
            <p className="text-xs text-muted-foreground mt-1">BTC-X värde i SEK</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 terminal-border">
        <h2 className="text-xl font-bold text-primary mb-4">
          Senaste Aktivitet
        </h2>
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-muted-foreground">16:45</span>
            <span className="text-foreground">Martinez slutförde quest: Smuggelkurir</span>
            <span className="text-primary font-semibold ml-auto">+500 XP</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-secondary" />
            <span className="text-muted-foreground">15:32</span>
            <span className="text-foreground">Territorium "Industrial Zone" är under attack!</span>
            <span className="text-destructive font-semibold ml-auto">VARNING</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-muted-foreground">14:20</span>
            <span className="text-foreground">Ny medlem: Silva gick med i gänget</span>
            <span className="text-success font-semibold ml-auto">VÄLKOMMEN</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-warning" />
            <span className="text-muted-foreground">13:15</span>
            <span className="text-foreground">Crypto trade genomförd: 0.5 BTC-X köpt</span>
            <span className="text-warning font-semibold ml-auto">-22,500 SEK</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
