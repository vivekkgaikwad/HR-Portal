import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search,
  Filter,
  Download,
  Clock,
  LogIn,
  LogOut,
  Coffee,
} from "lucide-react";

const attendanceData = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "SJ",
    department: "Engineering",
    checkIn: "09:02 AM",
    checkOut: "06:15 PM",
    breakTime: "45 min",
    totalHours: "8h 28m",
    status: "present",
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "MC",
    department: "Design",
    checkIn: "09:35 AM",
    checkOut: "06:00 PM",
    breakTime: "30 min",
    totalHours: "7h 55m",
    status: "late",
  },
  {
    id: 3,
    name: "Emily Davis",
    avatar: "ED",
    department: "Marketing",
    checkIn: "--:--",
    checkOut: "--:--",
    breakTime: "--",
    totalHours: "--",
    status: "absent",
  },
  {
    id: 4,
    name: "Robert Brown",
    avatar: "RB",
    department: "Sales",
    checkIn: "08:55 AM",
    checkOut: "05:30 PM",
    breakTime: "60 min",
    totalHours: "7h 35m",
    status: "present",
  },
  {
    id: 5,
    name: "Alice Williams",
    avatar: "AW",
    department: "HR",
    checkIn: "09:00 AM",
    checkOut: "--:--",
    breakTime: "25 min",
    totalHours: "In Progress",
    status: "working",
  },
  {
    id: 6,
    name: "David Miller",
    avatar: "DM",
    department: "Finance",
    checkIn: "08:45 AM",
    checkOut: "06:30 PM",
    breakTime: "45 min",
    totalHours: "9h 00m",
    status: "present",
  },
];

const statusColors = {
  present: "bg-success/10 text-success",
  late: "bg-warning/10 text-warning",
  absent: "bg-destructive/10 text-destructive",
  working: "bg-primary/10 text-primary",
};

const statusLabels = {
  present: "Present",
  late: "Late",
  absent: "Absent",
  working: "Working",
};

const Attendance = () => {
  const presentCount = attendanceData.filter(e => e.status === "present" || e.status === "working").length;
  const lateCount = attendanceData.filter(e => e.status === "late").length;
  const absentCount = attendanceData.filter(e => e.status === "absent").length;

  return (
    <DashboardLayout 
      title="Attendance" 
      subtitle="Track daily employee attendance"
    >
      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center">
              <LogIn className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{presentCount}</p>
              <p className="text-sm text-muted-foreground">Present Today</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="h-6 w-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{lateCount}</p>
              <p className="text-sm text-muted-foreground">Late Arrivals</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center">
              <LogOut className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{absentCount}</p>
              <p className="text-sm text-muted-foreground">Absent</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Coffee className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">42m</p>
              <p className="text-sm text-muted-foreground">Avg Break Time</p>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-card rounded-xl border border-border/50 shadow-md">
        <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Today's Attendance</h3>
            <p className="text-sm text-muted-foreground">January 6, 2026</p>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search employee..." className="pl-9 w-64" />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Break</th>
                <th>Total Hours</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((employee) => (
                <tr key={employee.id} className="hover:bg-muted/50 transition-colors">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">{employee.avatar}</span>
                      </div>
                      <span className="font-medium text-foreground">{employee.name}</span>
                    </div>
                  </td>
                  <td className="text-muted-foreground">{employee.department}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <LogIn className="h-4 w-4 text-success" />
                      <span className="text-foreground">{employee.checkIn}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <LogOut className="h-4 w-4 text-muted-foreground" />
                      <span className="text-foreground">{employee.checkOut}</span>
                    </div>
                  </td>
                  <td className="text-muted-foreground">{employee.breakTime}</td>
                  <td className="font-medium text-foreground">{employee.totalHours}</td>
                  <td>
                    <Badge className={statusColors[employee.status as keyof typeof statusColors]}>
                      {statusLabels[employee.status as keyof typeof statusLabels]}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Attendance;
