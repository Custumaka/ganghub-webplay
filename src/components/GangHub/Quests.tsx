import { Target, Clock, Users, CheckCircle2, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Quest } from "@/types/gang";

interface QuestsProps {
  quests: Quest[];
}

export const Quests = ({ quests }: QuestsProps) => {
  const getQuestTypeBadge = (type: Quest["type"]) => {
    switch (type) {
      case "daily":
        return <Badge variant="outline" className="border-primary text-primary">Dagligt</Badge>;
      case "weekly":
        return <Badge variant="outline" className="border-secondary text-secondary">Veckovis</Badge>;
      case "event":
        return <Badge variant="outline" className="border-accent text-accent">Event</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-primary terminal-glow">
            Quests & Uppdrag
          </h2>
          <p className="text-sm text-muted-foreground">
            Slutför uppdrag för XP och belöningar
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {quests.map((quest) => {
          const progressPercentage = (quest.progress / quest.maxProgress) * 100;
          const isCompleted = quest.status === "completed";
          const isInProgress = quest.status === "in_progress";

          return (
            <Card
              key={quest.id}
              className={`p-6 terminal-border ${
                isInProgress ? "border-primary" : ""
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-start gap-3">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                    isCompleted
                      ? "bg-success/20"
                      : isInProgress
                      ? "bg-primary/20"
                      : "bg-muted"
                  }`}>
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    ) : (
                      <Target className={`h-5 w-5 ${
                        isInProgress ? "text-primary" : "text-muted-foreground"
                      }`} />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-foreground">
                        {quest.title}
                      </h3>
                      {getQuestTypeBadge(quest.type)}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {quest.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-warning" />
                  <span className="text-sm font-semibold text-warning">
                    {quest.xpReward} XP
                  </span>
                </div>
              </div>

              {quest.requirements && (
                <div className="mb-4 p-3 rounded-lg bg-muted/30 border border-border">
                  <p className="text-xs text-muted-foreground mb-2">Krav:</p>
                  <ul className="space-y-1">
                    {quest.requirements.map((req, idx) => (
                      <li key={idx} className="text-xs text-foreground flex items-center gap-2">
                        <div className="h-1 w-1 rounded-full bg-primary" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {isInProgress && (
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Progress</span>
                    <span>
                      {typeof quest.progress === 'number' && typeof quest.maxProgress === 'number'
                        ? `${quest.progress} / ${quest.maxProgress}`
                        : `${quest.progress}%`}
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-secondary" />
                    <span className="text-muted-foreground">{quest.participants} deltagare</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-accent" />
                    <span className="text-warning font-semibold">
                      {quest.moneyReward.toLocaleString()} SEK
                    </span>
                  </div>
                </div>

                {!isCompleted && (
                  <Button
                    variant={isInProgress ? "outline" : "default"}
                    size="sm"
                  >
                    {isInProgress ? "Fortsätt" : "Starta Quest"}
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
