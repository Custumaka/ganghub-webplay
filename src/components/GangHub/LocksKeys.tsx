import { Lock as LockIcon, Key as KeyIcon, Calendar, User, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lock, Key } from "@/types/gang";

interface LocksKeysProps {
  lock: Lock;
  keys: Key[];
}

export const LocksKeys = ({ lock, keys }: LocksKeysProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary terminal-glow">
          Lås & Nycklar
        </h2>
        <p className="text-sm text-muted-foreground">
          Hantera säkerhetslås och nyckelutgivning
        </p>
      </div>

      <Card className="p-6 terminal-border">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-lg bg-primary/20 flex items-center justify-center">
              <LockIcon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Huvudlås</h3>
              <p className="text-sm text-muted-foreground">
                Nivå {lock.level} Säkerhet
              </p>
            </div>
          </div>
          <Button variant="default" size="lg">
            Uppgradera Lås (5,000 SEK)
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <p className="text-xs text-muted-foreground mb-1">Säkerhetsnivå</p>
            <p className="text-2xl font-bold text-primary">Nivå {lock.level}</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <p className="text-xs text-muted-foreground mb-1">Senaste Ändring</p>
            <p className="text-lg font-semibold text-foreground">
              {new Date(lock.lastChanged).toLocaleDateString("sv-SE")}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <p className="text-xs text-muted-foreground mb-1">Uppgraderingskostnad</p>
            <p className="text-lg font-semibold text-warning">
              {lock.cost.toLocaleString()} SEK
            </p>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-warning/10 border border-warning">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-warning mb-1">
                Säkerhetsvarning
              </p>
              <p className="text-xs text-warning/80">
                När du byter lås blir alla tidigare utfärdade nycklar ogiltiga. 
                Nya nycklar måste utfärdas till alla medlemmar.
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-primary">Aktiva Nycklar</h3>
        <Button variant="default">
          Utfärda Ny Nyckel (250 SEK)
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {keys.map((key) => (
          <Card
            key={key.id}
            className={`p-6 terminal-border ${
              key.status === "revoked" ? "opacity-50" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                  key.type === "digital"
                    ? "bg-secondary/20"
                    : "bg-accent/20"
                }`}>
                  <KeyIcon className={`h-6 w-6 ${
                    key.type === "digital"
                      ? "text-secondary"
                      : "text-accent"
                  }`} />
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-lg font-bold text-foreground">
                      {key.holder}
                    </h4>
                    <Badge variant={key.type === "digital" ? "default" : "outline"}>
                      {key.type === "digital" ? "Digital" : "Fysisk"}
                    </Badge>
                    <Badge
                      variant={key.status === "active" ? "outline" : "destructive"}
                      className={key.status === "active" ? "border-success text-success" : ""}
                    >
                      {key.status === "active" ? "Aktiv" : "Återkallad"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      Utfärdad av: {key.issuedBy}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(key.issuedDate).toLocaleDateString("sv-SE")}
                    </div>
                  </div>
                </div>
              </div>

              {key.status === "active" && (
                <Button variant="destructive" size="sm">
                  Återkalla Nyckel
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 terminal-border">
        <h3 className="text-lg font-bold text-primary mb-4">Nyckelhistorik</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-success" />
            <span className="text-muted-foreground">2024-10-17</span>
            <span className="text-foreground">Martinez utfärdade digital nyckel till Lopez</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-destructive" />
            <span className="text-muted-foreground">2024-10-16</span>
            <span className="text-foreground">Digital nyckel till Lopez återkallades</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-success" />
            <span className="text-muted-foreground">2024-10-16</span>
            <span className="text-foreground">Rodriguez utfärdade fysisk nyckel till Garcia</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-warning" />
            <span className="text-muted-foreground">2024-10-15</span>
            <span className="text-foreground">Huvudlås uppgraderat till nivå 3</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
