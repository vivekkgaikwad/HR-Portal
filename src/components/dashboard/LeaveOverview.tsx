import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";

const pendingLeaves = [
  {
    id: 1,
    employee: "Alice Williams",
    avatar: "AW",
    type: "Sick Leave",
    dates: "Jan 10 - Jan 12",
    days: 3,
    status: "pending",
  },
  {
    id: 2,
    employee: "Robert Brown",
    avatar: "RB",
    type: "Vacation",
    dates: "Jan 20 - Jan 25",
    days: 5,
    status: "pending",
  },
  {
    id: 3,
    employee: "Emily Davis",
    avatar: "ED",
    type: "Personal",
    dates: "Jan 15",
    days: 1,
    status: "pending",
  },
];

export function LeaveOverview() {
  return (
    <div className="bg-card rounded-xl border border-border/50 shadow-md">
      <div className="p-6 border-b border-border/50 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Pending Leave Requests</h3>
        <Badge variant="secondary" className="bg-warning/10 text-warning">
          {pendingLeaves.length} Pending
        </Badge>
      </div>
      <div className="divide-y divide-border/50">
        {pendingLeaves.map((leave) => (
          <div key={leave.id} className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-medium text-primary">{leave.avatar}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{leave.employee}</p>
              <p className="text-xs text-muted-foreground">
                {leave.type} • {leave.dates} ({leave.days} days)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button size="icon" variant="ghost" className="h-8 w-8 text-success hover:text-success hover:bg-success/10">
                <Check className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
