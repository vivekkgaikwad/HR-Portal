import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Shield,
  FileText,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Download,
} from "lucide-react";

const complianceItems = [
  {
    id: 1,
    name: "PF (Provident Fund)",
    description: "Monthly contribution filing",
    dueDate: "Jan 15, 2026",
    status: "pending",
    progress: 75,
    amount: 375000,
    category: "statutory",
  },
  {
    id: 2,
    name: "ESI (Employee State Insurance)",
    description: "Quarterly filing",
    dueDate: "Jan 21, 2026",
    status: "pending",
    progress: 60,
    amount: 105000,
    category: "statutory",
  },
  {
    id: 3,
    name: "TDS (Tax Deducted at Source)",
    description: "Monthly tax deduction filing",
    dueDate: "Feb 7, 2026",
    status: "upcoming",
    progress: 0,
    amount: 720000,
    category: "tax",
  },
  {
    id: 4,
    name: "Professional Tax",
    description: "State-wise professional tax",
    dueDate: "Jan 31, 2026",
    status: "upcoming",
    progress: 30,
    amount: 31200,
    category: "tax",
  },
  {
    id: 5,
    name: "Labour Welfare Fund",
    description: "Half-yearly contribution",
    dueDate: "Jan 31, 2026",
    status: "completed",
    progress: 100,
    amount: 62400,
    category: "statutory",
  },
  {
    id: 6,
    name: "Gratuity Fund",
    description: "Annual actuarial valuation",
    dueDate: "Mar 31, 2026",
    status: "upcoming",
    progress: 0,
    amount: 1050000,
    category: "statutory",
  },
];

const recentFilings = [
  {
    id: 1,
    name: "December 2025 PF Filing",
    filedDate: "Dec 12, 2025",
    amount: 368000,
    status: "verified",
    reference: "PF/2025/12/001",
  },
  {
    id: 2,
    name: "Q3 2025 ESI Filing",
    filedDate: "Oct 18, 2025",
    amount: 102000,
    status: "verified",
    reference: "ESI/2025/Q3/001",
  },
  {
    id: 3,
    name: "November 2025 TDS",
    filedDate: "Dec 5, 2025",
    amount: 695000,
    status: "verified",
    reference: "TDS/2025/11/001",
  },
];

const statusColors = {
  pending: "bg-warning/10 text-warning",
  upcoming: "bg-info/10 text-info",
  completed: "bg-success/10 text-success",
  verified: "bg-success/10 text-success",
  overdue: "bg-destructive/10 text-destructive",
};

const statusIcons = {
  pending: Clock,
  upcoming: Calendar,
  completed: CheckCircle2,
  verified: CheckCircle2,
  overdue: AlertTriangle,
};

const Compliance = () => {
  const pendingCount = complianceItems.filter(c => c.status === "pending").length;
  const upcomingCount = complianceItems.filter(c => c.status === "upcoming").length;
  const completedCount = complianceItems.filter(c => c.status === "completed").length;

  return (
    <DashboardLayout 
      title="Statutory Compliance" 
      subtitle="Manage tax filings and regulatory requirements"
    >
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="h-6 w-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{pendingCount}</p>
              <p className="text-sm text-muted-foreground">Pending Filings</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-info/10 flex items-center justify-center">
              <Calendar className="h-6 w-6 text-info" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{upcomingCount}</p>
              <p className="text-sm text-muted-foreground">Upcoming</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{completedCount}</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">100%</p>
              <p className="text-sm text-muted-foreground">Compliance Rate</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compliance Items */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Compliance Calendar</h3>
            <Button variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              View Calendar
            </Button>
          </div>

          {complianceItems.map((item) => {
            const StatusIcon = statusIcons[item.status as keyof typeof statusIcons];
            return (
              <div
                key={item.id}
                className="bg-card rounded-xl border border-border/50 shadow-md p-6 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  <Badge className={statusColors[item.status as keyof typeof statusColors]}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Due Date</p>
                    <p className="text-sm font-medium text-foreground">{item.dueDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Amount</p>
                    <p className="text-sm font-medium text-foreground">₹{item.amount.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Category</p>
                    <p className="text-sm font-medium text-foreground capitalize">{item.category}</p>
                  </div>
                </div>

                {item.status !== "completed" && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">Progress</span>
                      <span className="text-xs font-medium text-foreground">{item.progress}%</span>
                    </div>
                    <Progress value={item.progress} className="h-2" />
                  </div>
                )}

                {item.status === "pending" && (
                  <div className="mt-4 flex gap-3">
                    <Button size="sm" className="flex-1">
                      Process Filing
                    </Button>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Recent Filings */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl border border-border/50 shadow-md">
            <div className="p-6 border-b border-border/50">
              <h3 className="text-lg font-semibold text-foreground">Recent Filings</h3>
            </div>
            <div className="divide-y divide-border/50">
              {recentFilings.map((filing) => (
                <div key={filing.id} className="p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-foreground text-sm">{filing.name}</h4>
                    <Badge className={statusColors[filing.status as keyof typeof statusColors]}>
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    Filed on {filing.filedDate}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      ₹{filing.amount.toLocaleString('en-IN')}
                    </span>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Ref: {filing.reference}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Generate Compliance Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="h-4 w-4 mr-2" />
                Set Reminders
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Download All Certificates
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Compliance;
