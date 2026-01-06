import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  DollarSign,
  TrendingUp,
  Users,
  Calendar,
  Download,
  Send,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";

const payrollSummary = {
  totalPayroll: 2345000,
  processed: 142,
  pending: 14,
  dueDate: "Jan 31, 2026",
};

const payrollBreakdown = [
  { name: "Base Salary", amount: 1820000, percentage: 77 },
  { name: "Bonuses", amount: 285000, percentage: 12 },
  { name: "Allowances", amount: 152000, percentage: 7 },
  { name: "Deductions", amount: -92000, percentage: -4 },
];

const recentPayrolls = [
  {
    id: 1,
    month: "December 2025",
    totalAmount: 2290000,
    employees: 154,
    status: "completed",
    processedDate: "Dec 28, 2025",
  },
  {
    id: 2,
    month: "November 2025",
    totalAmount: 2265000,
    employees: 152,
    status: "completed",
    processedDate: "Nov 28, 2025",
  },
  {
    id: 3,
    month: "October 2025",
    totalAmount: 2240000,
    employees: 150,
    status: "completed",
    processedDate: "Oct 30, 2025",
  },
];

const employeePayroll = [
  {
    id: 1,
    name: "Rahul Sharma",
    avatar: "RS",
    department: "Engineering",
    baseSalary: 85000,
    bonus: 12000,
    deductions: 8500,
    netPay: 88500,
    status: "processed",
  },
  {
    id: 2,
    name: "Priya Patel",
    avatar: "PP",
    department: "Design",
    baseSalary: 72000,
    bonus: 8000,
    deductions: 7200,
    netPay: 72800,
    status: "processed",
  },
  {
    id: 3,
    name: "Amit Kumar",
    avatar: "AK",
    department: "Marketing",
    baseSalary: 68000,
    bonus: 5000,
    deductions: 6800,
    netPay: 66200,
    status: "pending",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    avatar: "SR",
    department: "Sales",
    baseSalary: 65000,
    bonus: 15000,
    deductions: 6500,
    netPay: 73500,
    status: "pending",
  },
];

const statusColors = {
  processed: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  completed: "bg-success/10 text-success",
  failed: "bg-destructive/10 text-destructive",
};

const Payroll = () => {
  const progressPercentage = (payrollSummary.processed / (payrollSummary.processed + payrollSummary.pending)) * 100;

  return (
    <DashboardLayout 
      title="Payroll" 
      subtitle="Process and manage employee salaries"
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Payroll</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                ₹{payrollSummary.totalPayroll.toLocaleString('en-IN')}
              </p>
              <div className="flex items-center gap-1 mt-2 text-success text-sm">
                <TrendingUp className="h-4 w-4" />
                <span>+2.3% from last month</span>
              </div>
            </div>
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Processed</p>
              <p className="text-2xl font-bold text-foreground mt-1">{payrollSummary.processed}</p>
              <p className="text-sm text-muted-foreground mt-2">employees</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-success" />
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold text-foreground mt-1">{payrollSummary.pending}</p>
              <p className="text-sm text-muted-foreground mt-2">to process</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="h-6 w-6 text-warning" />
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Due Date</p>
              <p className="text-2xl font-bold text-foreground mt-1">{payrollSummary.dueDate}</p>
              <p className="text-sm text-muted-foreground mt-2">25 days left</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-info/10 flex items-center justify-center">
              <Calendar className="h-6 w-6 text-info" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Payroll Breakdown */}
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Payroll Breakdown</h3>
          <div className="space-y-4">
            {payrollBreakdown.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                  <span className={`text-sm font-medium ${item.amount < 0 ? 'text-destructive' : 'text-foreground'}`}>
                    {item.amount < 0 ? '-' : ''}₹{Math.abs(item.amount).toLocaleString('en-IN')}
                  </span>
                </div>
                <Progress 
                  value={Math.abs(item.percentage)} 
                  className={`h-2 ${item.amount < 0 ? '[&>div]:bg-destructive' : ''}`} 
                />
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-border/50">
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">Net Payroll</span>
              <span className="text-lg font-bold text-primary">
                ₹{(payrollBreakdown.reduce((sum, item) => sum + item.amount, 0)).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* Processing Progress */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">January 2026 Payroll</h3>
              <p className="text-sm text-muted-foreground">Processing in progress</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button>
                <Send className="h-4 w-4 mr-2" />
                Process All
              </Button>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm font-medium text-foreground">{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <p className="text-sm text-muted-foreground mt-2">
              {payrollSummary.processed} of {payrollSummary.processed + payrollSummary.pending} employees processed
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-success/10">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span className="text-sm font-medium text-success">Completed</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{payrollSummary.processed}</p>
            </div>
            <div className="p-4 rounded-lg bg-warning/10">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="h-4 w-4 text-warning" />
                <span className="text-sm font-medium text-warning">Pending</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{payrollSummary.pending}</p>
            </div>
            <div className="p-4 rounded-lg bg-destructive/10">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="h-4 w-4 text-destructive" />
                <span className="text-sm font-medium text-destructive">Issues</span>
              </div>
              <p className="text-2xl font-bold text-foreground">0</p>
            </div>
          </div>
        </div>
      </div>

      {/* Employee Payroll Table */}
      <div className="bg-card rounded-xl border border-border/50 shadow-md">
        <div className="p-6 border-b border-border/50">
          <h3 className="text-lg font-semibold text-foreground">Employee Payroll Details</h3>
          <p className="text-sm text-muted-foreground">January 2026 salary breakdown</p>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Base Salary</th>
                <th>Bonus</th>
                <th>Deductions</th>
                <th>Net Pay</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {employeePayroll.map((employee) => (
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
                  <td className="text-foreground">₹{employee.baseSalary.toLocaleString('en-IN')}</td>
                  <td className="text-success">+₹{employee.bonus.toLocaleString('en-IN')}</td>
                  <td className="text-destructive">-₹{employee.deductions.toLocaleString('en-IN')}</td>
                  <td className="font-semibold text-foreground">₹{employee.netPay.toLocaleString('en-IN')}</td>
                  <td>
                    <Badge className={statusColors[employee.status as keyof typeof statusColors]}>
                      {employee.status.charAt(0).toUpperCase() + employee.status.slice(1)}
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

export default Payroll;
