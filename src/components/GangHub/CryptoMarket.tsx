import { Lock, TrendingUp, TrendingDown, DollarSign, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CryptoOrder } from "@/types/gang";

interface CryptoMarketProps {
  orders: CryptoOrder[];
  hasRTG: boolean;
}

export const CryptoMarket = ({ orders, hasRTG }: CryptoMarketProps) => {
  if (!hasRTG) {
    return (
      <div className="flex items-center justify-center min-h-[500px]">
        <Card className="p-12 terminal-border max-w-md text-center">
          <div className="h-20 w-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
            <Lock className="h-10 w-10 text-accent" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Låst Funktion
          </h2>
          <p className="text-muted-foreground mb-6">
            Kriminell Crypto Market kräver RTG-appen installerad. 
            Du behöver även ett konto i Yol-appen för att logga in.
          </p>
          <div className="space-y-3">
            <Button variant="default" className="w-full">
              Installera RTG App
            </Button>
            <Button variant="outline" className="w-full">
              Skapa Yol Konto
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Kontakta din Underboss för fler detaljer
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-accent terminal-glow">
            Kriminell Crypto Market
          </h2>
          <p className="text-sm text-muted-foreground">
            Handel med kryptovalutor på den svarta marknaden
          </p>
        </div>
        <Button variant="default">
          Ny Order
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 terminal-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground">BTC-X</h3>
            <TrendingUp className="h-4 w-4 text-success" />
          </div>
          <p className="text-2xl font-bold text-success mb-1">45,230 SEK</p>
          <p className="text-xs text-success">+2.4% (24h)</p>
        </Card>

        <Card className="p-6 terminal-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground">ETH-Y</h3>
            <TrendingUp className="h-4 w-4 text-success" />
          </div>
          <p className="text-2xl font-bold text-success mb-1">3,215 SEK</p>
          <p className="text-xs text-success">+1.8% (24h)</p>
        </Card>

        <Card className="p-6 terminal-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground">XMR-Z</h3>
            <TrendingDown className="h-4 w-4 text-destructive" />
          </div>
          <p className="text-2xl font-bold text-destructive mb-1">182 SEK</p>
          <p className="text-xs text-destructive">-0.5% (24h)</p>
        </Card>
      </div>

      <Card className="p-6 terminal-border">
        <h3 className="text-lg font-bold text-accent mb-4">Orderbok</h3>
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border"
            >
              <div className="flex items-center gap-4">
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                  order.type === "buy"
                    ? "bg-success/20"
                    : "bg-destructive/20"
                }`}>
                  {order.type === "buy" ? (
                    <TrendingUp className="h-5 w-5 text-success" />
                  ) : (
                    <TrendingDown className="h-5 w-5 text-destructive" />
                  )}
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-foreground">
                      {order.token}
                    </span>
                    <Badge variant={order.type === "buy" ? "outline" : "destructive"}>
                      {order.type === "buy" ? "KÖP" : "SÄLJ"}
                    </Badge>
                    <Badge
                      variant={
                        order.status === "completed"
                          ? "outline"
                          : order.status === "pending"
                          ? "outline"
                          : "destructive"
                      }
                      className={
                        order.status === "completed"
                          ? "border-success text-success"
                          : order.status === "pending"
                          ? "border-warning text-warning"
                          : ""
                      }
                    >
                      {order.status === "completed"
                        ? "Genomförd"
                        : order.status === "pending"
                        ? "Väntar"
                        : "Avbruten"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Mängd: {order.amount}</span>
                    <span>Pris: {order.price.toLocaleString()} SEK</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {order.timestamp}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1 justify-end mb-1">
                  <DollarSign className="h-4 w-4 text-warning" />
                  <span className="text-lg font-bold text-warning">
                    {order.total.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">SEK</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 terminal-border bg-accent/5">
        <div className="flex items-start gap-3">
          <Lock className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-accent mb-1">
              Krypterad Anslutning
            </p>
            <p className="text-xs text-muted-foreground">
              All handel sker via krypterade kanaler. Transaktioner är anonyma och spårbara endast via RTG-systemet. 
              Marknaden övervakas inte av myndigheter.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
