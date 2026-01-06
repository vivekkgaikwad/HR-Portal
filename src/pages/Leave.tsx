import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  Check, 
  X,
  Calendar,
  Clock,
  Briefcase,
  Heart,
  Plane,
} from "lucide-react";

const leaveRequests = [
  {
    id: 1,
    employee: "Alice Williams",
    avatar: "AW",
    type: "Sick Leave",
    startDate: "Jan 10, 2026",
    endDate: "Jan 12, 2026",
    days: 3,
    reason: "Medical appointment and recovery",
    status: "pending",
    appliedOn: "Jan 5, 2026",
  },
  {
    id: 2,
    employee: "Robert Brown",
    avatar: "RB",
    type: "Vacation",
    startDate: "Jan 20, 2026",
    endDate: "Jan 25, 2026",
    days: 5,
    reason: "Family vacation",
    status: "pending",
    appliedOn: "Jan 3, 2026",
  },
  {
    id: 3,
    employee: "Emily Davis",
    avatar: "ED",
    type: "Personal",
    startDate: "Jan 15, 2026",
    endDate: "Jan 15, 2026",
    days: 1,
    reason: "Personal errands",
    status: "pending",
    appliedOn: "Jan 6, 2026",
  },
  {
    id: 4,
    employee: "Michael Chen",
    avatar: "MC",
    type: "Work From Home",
    startDate: "Jan 8, 2026",
    endDate: "Jan 9, 2026",
    days: 2,
    reason: "Waiting for home repair",
    status: "approved",
    appliedOn: "Jan 2, 2026",
  },
  {
    id: 5,
    employee: "Sarah Johnson",
    avatar: "SJ",
    type: "Vacation",
    startDate: "Dec 23, 2025",
    endDate: "Dec 27, 2025",
    days: 5,
    reason: "Holiday travel",
    status: "approved",
    appliedOn: "Dec 10, 2025",
  },
];

const leaveBalance = [
  { type: "Annual Leave", icon: Plane, used: 8, total: 20, color: "bg-primary" },
  { type: "Sick Leave", icon: Heart, used: 2, total: 10, color: "bg-destructive" },
  { type: "Personal Leave", icon: Calendar, used: 1, total: 5, color: "bg-warning" },
  { type: "Work From Home", icon: Briefcase, used: 5, total: 12, color: "bg-accent" },
];

const statusColors = {
  pending: "bg-warning/10 text-warning",
  approved: "bg-success/10 text-success",
  rejected: "bg-destructive/10 text-destructive",
};

const Leave = () => {
  const [activeTab, setActiveTab] = useState("pending");

  const filteredRequests = leaveRequests.filter(
    (request) => activeTab === "all" || request.status === activeTab
  );

  return (
    <DashboardLayout 
      title="Leave Management" 
      subtitle="Track and manage employee leave requests"
    >
      {/* Leave Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {leaveBalance.map((leave, index) => (
          <div key={index} className="bg-card rounded-xl border border-border/50 shadow-md p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className={`h-10 w-10 rounded-lg ${leave.color}/10 flex items-center justify-center`}>
                <leave.icon className={`h-5 w-5 ${leave.color.replace('bg-', 'text-')}`} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{leave.type}</p>
                <p className="text-xl font-bold text-foreground">
                  {leave.used}/{leave.total}
                </p>
              </div>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={`h-full ${leave.color} rounded-full transition-all duration-500`}
                style={{ width: `${(leave.used / leave.total) * 100}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {leave.total - leave.used} days remaining
            </p>
          </div>
        ))}
      </div>

      {/* Leave Requests Section */}
      <div className="bg-card rounded-xl border border-border/50 shadow-md">
        <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Leave Requests</h3>
            <p className="text-sm text-muted-foreground">Review and manage leave applications</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Request
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="px-6 pt-4">
            <TabsList className="bg-muted">
              <TabsTrigger value="pending">
                Pending
                <Badge variant="secondary" className="ml-2 bg-warning/10 text-warning">
                  {leaveRequests.filter(r => r.status === "pending").length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value={activeTab} className="mt-0">
            <div className="divide-y divide-border/50">
              {filteredRequests.map((request) => (
                <div key={request.id} className="p-6 hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Employee Info */}
                    <div className="flex items-center gap-4 lg:w-1/4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">{request.avatar}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{request.employee}</p>
                        <p className="text-sm text-muted-foreground">{request.type}</p>
                      </div>
                    </div>

                    {/* Leave Details */}
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Duration</p>
                        <p className="text-sm font-medium text-foreground">{request.days} days</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Start Date</p>
                        <p className="text-sm font-medium text-foreground">{request.startDate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">End Date</p>
                        <p className="text-sm font-medium text-foreground">{request.endDate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Applied On</p>
                        <p className="text-sm font-medium text-foreground">{request.appliedOn}</p>
                      </div>
                    </div>

                    {/* Status & Actions */}
                    <div className="flex items-center gap-3">
                      <Badge className={statusColors[request.status as keyof typeof statusColors]}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </Badge>
                      {request.status === "pending" && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" className="text-success hover:text-success hover:bg-success/10">
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3 pl-16 lg:pl-0">
                    <span className="font-medium">Reason:</span> {request.reason}
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Leave;
