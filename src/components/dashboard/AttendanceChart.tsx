import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", present: 142, absent: 8, late: 5 },
  { day: "Tue", present: 138, absent: 10, late: 7 },
  { day: "Wed", present: 145, absent: 5, late: 5 },
  { day: "Thu", present: 140, absent: 8, late: 7 },
  { day: "Fri", present: 135, absent: 12, late: 8 },
];

export function AttendanceChart() {
  return (
    <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Weekly Attendance</h3>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                boxShadow: "var(--shadow-lg)",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
            />
            <Bar 
              dataKey="present" 
              fill="hsl(var(--success))" 
              radius={[4, 4, 0, 0]} 
              name="Present"
            />
            <Bar 
              dataKey="late" 
              fill="hsl(var(--warning))" 
              radius={[4, 4, 0, 0]} 
              name="Late"
            />
            <Bar 
              dataKey="absent" 
              fill="hsl(var(--destructive))" 
              radius={[4, 4, 0, 0]} 
              name="Absent"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-success" />
          <span className="text-sm text-muted-foreground">Present</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-warning" />
          <span className="text-sm text-muted-foreground">Late</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-destructive" />
          <span className="text-sm text-muted-foreground">Absent</span>
        </div>
      </div>
    </div>
  );
}
