import { Clock, UserPlus, Calendar, DollarSign, FileCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const activities = [
  {
    id: 1,
    type: "onboarding",
    message: "Sarah Johnson completed onboarding",
    time: "2 hours ago",
    icon: UserPlus,
    iconBg: "bg-success/10 text-success",
  },
  {
    id: 2,
    type: "leave",
    message: "Mike Chen requested 3 days leave",
    time: "3 hours ago",
    icon: Calendar,
    iconBg: "bg-warning/10 text-warning",
  },
  {
    id: 3,
    type: "payroll",
    message: "January payroll processed successfully",
    time: "5 hours ago",
    icon: DollarSign,
    iconBg: "bg-primary/10 text-primary",
  },
  {
    id: 4,
    type: "compliance",
    message: "Tax filing deadline reminder",
    time: "1 day ago",
    icon: FileCheck,
    iconBg: "bg-destructive/10 text-destructive",
  },
  {
    id: 5,
    type: "attendance",
    message: "15 employees checked in late today",
    time: "1 day ago",
    icon: Clock,
    iconBg: "bg-info/10 text-info",
  },
];

export function RecentActivity() {
  return (
    <div className="bg-card rounded-xl border border-border/50 shadow-md">
      <div className="p-6 border-b border-border/50">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
      </div>
      <div className="divide-y divide-border/50">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-4 p-4 hover:bg-muted/50 transition-colors"
          >
            <div className={cn("rounded-lg p-2", activity.iconBg)}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">{activity.message}</p>
              <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
