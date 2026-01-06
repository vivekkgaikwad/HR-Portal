import { Calendar, Users, Cake, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const events = [
  {
    id: 1,
    title: "Team Meeting",
    date: "Today, 2:00 PM",
    type: "meeting",
    icon: Users,
    iconBg: "bg-primary/10 text-primary",
  },
  {
    id: 2,
    title: "John Smith's Birthday",
    date: "Tomorrow",
    type: "birthday",
    icon: Cake,
    iconBg: "bg-accent/10 text-accent",
  },
  {
    id: 3,
    title: "Quarterly Review",
    date: "Jan 15, 2026",
    type: "review",
    icon: Trophy,
    iconBg: "bg-warning/10 text-warning",
  },
  {
    id: 4,
    title: "New Hire Orientation",
    date: "Jan 18, 2026",
    type: "orientation",
    icon: Calendar,
    iconBg: "bg-success/10 text-success",
  },
];

export function UpcomingEvents() {
  return (
    <div className="bg-card rounded-xl border border-border/50 shadow-md">
      <div className="p-6 border-b border-border/50">
        <h3 className="text-lg font-semibold text-foreground">Upcoming Events</h3>
      </div>
      <div className="p-4 space-y-3">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className={cn("rounded-lg p-2", event.iconBg)}>
              <event.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{event.title}</p>
              <p className="text-xs text-muted-foreground">{event.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
