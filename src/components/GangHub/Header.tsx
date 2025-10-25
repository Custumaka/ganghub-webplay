import { Activity, AlertTriangle } from "lucide-react";
import { Gang } from "@/types/gang";

interface HeaderProps {
  gang: Gang;
  policeWarning: boolean;
}

export const Header = ({ gang, policeWarning }: HeaderProps) => {
  return (
    <div className="border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold terminal-glow text-primary">
                {gang.name}
              </h1>
              <p className="text-sm text-muted-foreground">
                GangHub v2.0 - Terminal Access
              </p>
            </div>
          </div>
          
          {policeWarning && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-destructive/20 border border-destructive animate-pulse-glow">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <span className="text-sm font-semibold text-destructive">
                🚨 POLIS HACK DETEKTERAD
              </span>
            </div>
          )}
          
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">System Online</span>
          </div>
        </div>
      </div>
    </div>
  );
};
