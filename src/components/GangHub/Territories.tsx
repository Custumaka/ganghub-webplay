import { MapPin, DollarSign, Shield, AlertCircle, Package } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Territory } from "@/types/gang";
import { Button } from "@/components/ui/button";

interface TerritoriesProps {
  territories: Territory[];
}

export const Territories = ({ territories }: TerritoriesProps) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-primary terminal-glow">
            Territorier
          </h2>
          <p className="text-sm text-muted-foreground">
            Kontrollera områden för inkomst och resurser
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {territories.map((territory) => (
          <Card
            key={territory.id}
            className={`p-6 terminal-border ${
              territory.isUnderAttack ? "border-destructive animate-pulse-glow" : ""
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                  territory.owner === "Los Santos Cartel"
                    ? "bg-primary/20"
                    : territory.owner
                    ? "bg-destructive/20"
                    : "bg-muted"
                }`}>
                  <MapPin className={`h-5 w-5 ${
                    territory.owner === "Los Santos Cartel"
                      ? "text-primary"
                      : territory.owner
                      ? "text-destructive"
                      : "text-muted-foreground"
                  }`} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    {territory.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {territory.owner || "Okontrollerat"}
                  </p>
                </div>
              </div>
              
              {territory.isUnderAttack && (
                <Badge variant="destructive" className="animate-pulse">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  Under Attack
                </Badge>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-warning" />
                <div>
                  <p className="text-xs text-muted-foreground">Inkomst/tim</p>
                  <p className="text-sm font-semibold text-warning">
                    {territory.income.toLocaleString()} SEK
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-secondary" />
                <div>
                  <p className="text-xs text-muted-foreground">Försvar</p>
                  <p className="text-sm font-semibold text-secondary">
                    Nivå {territory.defense}
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Package className="h-4 w-4 text-accent" />
                <p className="text-xs text-muted-foreground">Resurser</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {territory.resources.map((resource, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {resource}
                  </Badge>
                ))}
              </div>
            </div>

            {territory.isUnderAttack && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive mb-4">
                <p className="text-sm text-destructive font-semibold">
                  ⚠️ Attackeras av: {territory.attackers}
                </p>
              </div>
            )}

            <div className="flex gap-2">
              {territory.owner === "Los Santos Cartel" ? (
                <>
                  <Button variant="outline" size="sm" className="flex-1">
                    Uppgradera Försvar
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Hantera
                  </Button>
                </>
              ) : (
                <Button variant="default" size="sm" className="flex-1">
                  Attackera Territorium
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
