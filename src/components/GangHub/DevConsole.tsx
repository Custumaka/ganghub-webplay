import { Terminal, Database, Users, Settings, Shield, Clock, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export const DevConsole = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-destructive terminal-glow">
            Developer Console
          </h2>
          <p className="text-sm text-muted-foreground">
            Endast för auktoriserade utvecklare
          </p>
        </div>
        <Badge variant="destructive" className="animate-pulse-glow">
          <Shield className="h-3 w-3 mr-1" />
          DEV ACCESS
        </Badge>
      </div>

      <Card className="p-6 terminal-border border-destructive">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-destructive mb-1">
              Säkerhetsvarning
            </p>
            <p className="text-xs text-muted-foreground">
              Alla åtgärder i Dev Console loggas automatiskt. Missbruk kan leda till permanent avstängning.
              2FA krävs för kritiska operationer.
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="p-6 terminal-border hover:border-primary transition-colors cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Database className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Databashantering</h3>
              <p className="text-xs text-muted-foreground">Hantera gängdata</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full">
            Öppna DB Manager
          </Button>
        </Card>

        <Card className="p-6 terminal-border hover:border-secondary transition-colors cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-secondary/20 flex items-center justify-center">
              <Users className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Medlemskontroll</h3>
              <p className="text-xs text-muted-foreground">Ändra XP & roller</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full">
            Öppna Manager
          </Button>
        </Card>

        <Card className="p-6 terminal-border hover:border-accent transition-colors cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center">
              <Settings className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Quest Manager</h3>
              <p className="text-xs text-muted-foreground">Skapa & hantera quests</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full">
            Öppna Manager
          </Button>
        </Card>
      </div>

      <Card className="p-6 terminal-border">
        <h3 className="text-lg font-bold text-primary mb-4">Live Server Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <p className="text-xs text-muted-foreground mb-2">Server Uptime</p>
            <p className="text-xl font-bold text-success">99.8%</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <p className="text-xs text-muted-foreground mb-2">Aktiva Spelare</p>
            <p className="text-xl font-bold text-secondary">127</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <p className="text-xs text-muted-foreground mb-2">Server Ping</p>
            <p className="text-xl font-bold text-primary">23ms</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <p className="text-xs text-muted-foreground mb-2">Resursanvändning</p>
            <p className="text-xl font-bold text-warning">45%</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 terminal-border">
        <h3 className="text-lg font-bold text-primary mb-4">Terminal</h3>
        <div className="bg-background rounded-lg p-4 mb-4 font-mono text-sm">
          <div className="text-primary mb-2">$ ganghub-console v2.0</div>
          <div className="text-muted-foreground mb-1">&gt; System initialized...</div>
          <div className="text-success mb-1">&gt; Connected to database</div>
          <div className="text-secondary mb-1">&gt; Loaded 12 gang profiles</div>
          <div className="text-warning mb-1">&gt; Warning: High activity detected</div>
          <div className="text-primary mb-2">&gt; Ready for commands</div>
          <div className="flex items-center gap-2">
            <span className="text-primary">$</span>
            <Input
              placeholder="Skriv kommando..."
              className="flex-1 bg-transparent border-none focus-visible:ring-0 p-0 h-auto font-mono"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            gang:list
          </Button>
          <Button variant="outline" size="sm">
            quest:create
          </Button>
          <Button variant="outline" size="sm">
            backup:create
          </Button>
          <Button variant="destructive" size="sm">
            server:restart
          </Button>
        </div>
      </Card>

      <Card className="p-6 terminal-border">
        <h3 className="text-lg font-bold text-primary mb-4">Senaste Dev-åtgärder</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-success" />
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground">18:23</span>
            <span className="text-foreground">Admin_Marcus skapade ny quest: "Heist Mission"</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-warning" />
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground">17:45</span>
            <span className="text-foreground">Dev_Sarah ändrade XP för gäng: Los Santos Cartel</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-secondary" />
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground">16:12</span>
            <span className="text-foreground">Admin_Marcus skapade backup: "daily_backup_2024_10_24"</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-destructive" />
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground">15:30</span>
            <span className="text-foreground">Dev_Sarah stoppade crypto-marknad pga exploit</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
