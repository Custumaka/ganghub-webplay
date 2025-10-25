import { User, Crown, Shield, Sword, UserCheck, MoreVertical } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Member } from "@/types/gang";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface MembersProps {
  members: Member[];
}

export const Members = ({ members }: MembersProps) => {
  const getRoleIcon = (role: Member["role"]) => {
    switch (role) {
      case "Boss":
        return <Crown className="h-4 w-4 text-warning" />;
      case "Underboss":
        return <Shield className="h-4 w-4 text-primary" />;
      case "Lieutenant":
        return <Sword className="h-4 w-4 text-secondary" />;
      case "Soldier":
        return <UserCheck className="h-4 w-4 text-accent" />;
      case "Associate":
        return <User className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getRoleBadgeVariant = (role: Member["role"]) => {
    switch (role) {
      case "Boss":
        return "default";
      case "Underboss":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-primary terminal-glow">
            Medlemmar
          </h2>
          <p className="text-sm text-muted-foreground">
            Hantera gängmedlemmar och roller
          </p>
        </div>
        <Button variant="default">
          Bjud in Medlem
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {members.map((member) => (
          <Card key={member.id} className="p-6 terminal-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                  member.status === "online"
                    ? "bg-primary/20"
                    : "bg-muted"
                }`}>
                  {getRoleIcon(member.role)}
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-foreground">
                      {member.name}
                    </h3>
                    <Badge variant={getRoleBadgeVariant(member.role)}>
                      {member.role}
                    </Badge>
                    <div className={`h-2 w-2 rounded-full ${
                      member.status === "online"
                        ? "bg-success animate-pulse"
                        : "bg-muted-foreground"
                    }`} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Gick med: {new Date(member.joinDate).toLocaleDateString("sv-SE")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Contribution</p>
                  <p className="text-lg font-bold text-primary">
                    {member.contribution.toLocaleString()} XP
                  </p>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Skicka Meddelande</DropdownMenuItem>
                    <DropdownMenuItem>Ändra Roll</DropdownMenuItem>
                    <DropdownMenuItem>Visa Profil</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      Kicka Medlem
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 terminal-border">
        <h3 className="text-lg font-bold text-primary mb-4">Rollhierarki</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
            <div className="flex items-center gap-2">
              <Crown className="h-4 w-4 text-warning" />
              <span className="text-sm font-semibold">Boss</span>
            </div>
            <span className="text-xs text-muted-foreground">Full kontroll över gänget</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold">Underboss</span>
            </div>
            <span className="text-xs text-muted-foreground">Hantera medlemmar och territorier</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
            <div className="flex items-center gap-2">
              <Sword className="h-4 w-4 text-secondary" />
              <span className="text-sm font-semibold">Lieutenant</span>
            </div>
            <span className="text-xs text-muted-foreground">Leda operationer och quests</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-accent" />
              <span className="text-sm font-semibold">Soldier</span>
            </div>
            <span className="text-xs text-muted-foreground">Delta i quests och försvara territorier</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-semibold">Associate</span>
            </div>
            <span className="text-xs text-muted-foreground">Grundläggande åtkomst</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
