import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import { 
  Download,
  FileText,
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
} from "lucide-react";

const headcountData = [
  { month: "Jul", count: 142 },
  { month: "Aug", count: 145 },
  { month: "Sep", count: 150 },
  { month: "Oct", count: 148 },
  { month: "Nov", count: 152 },
  { month: "Dec", count: 156 },
];

const departmentData = [
  { name: "Engineering", value: 45, color: "hsl(var(--primary))" },
  { name: "Design", value: 18, color: "hsl(var(--accent))" },
  { name: "Marketing", value: 22, color: "hsl(var(--warning))" },
  { name: "Sales", value: 28, color: "hsl(var(--success))" },
  { name: "HR", value: 12, color: "hsl(var(--info))" },
  { name: "Finance", value: 15, color: "hsl(var(--destructive))" },
  { name: "Others", value: 16, color: "hsl(var(--muted-foreground))" },
];

const payrollTrendData = [
  { month: "Jul", amount: 2050000 },
  { month: "Aug", amount: 2120000 },
  { month: "Sep", amount: 2180000 },
  { month: "Oct", amount: 2220000 },
  { month: "Nov", amount: 2280000 },
  { month: "Dec", amount: 2345000 },
];

const attendanceTrendData = [
  { month: "Jul", rate: 94 },
  { month: "Aug", rate: 92 },
  { month: "Sep", rate: 95 },
  { month: "Oct", rate: 93 },
  { month: "Nov", rate: 91 },
  { month: "Dec", rate: 94 },
];

const availableReports = [
  {
    id: 1,
    name: "Monthly Payroll Report",
    description: "Complete salary breakdown for all employees",
    type: "payroll",
    lastGenerated: "Jan 2, 2026",
  },
  {
    id: 2,
    name: "Attendance Summary",
    description: "Attendance patterns and statistics",
    type: "attendance",
    lastGenerated: "Jan 1, 2026",
  },
  {
    id: 3,
    name: "Leave Balance Report",
    description: "Employee leave balances and utilization",
    type: "leave",
    lastGenerated: "Dec 31, 2025",
  },
  {
    id: 4,
    name: "Headcount Report",
    description: "Employee count by department and location",
    type: "hr",
    lastGenerated: "Dec 28, 2025",
  },
  {
    id: 5,
    name: "Compliance Status",
    description: "Statutory filing status and deadlines",
    type: "compliance",
    lastGenerated: "Jan 3, 2026",
  },
];

const reportTypeColors = {
  payroll: "bg-primary/10 text-primary",
  attendance: "bg-success/10 text-success",
  leave: "bg-warning/10 text-warning",
  hr: "bg-info/10 text-info",
  compliance: "bg-accent/10 text-accent",
};

const Reports = () => {
  return (
    <DashboardLayout 
      title="Reports & Analytics" 
      subtitle="Comprehensive HR insights and reporting"
    >
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">156</p>
              <p className="text-sm text-muted-foreground">Total Employees</p>
              <p className="text-xs text-success mt-1">+4 this month</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">94%</p>
              <p className="text-sm text-muted-foreground">Avg Attendance</p>
              <p className="text-xs text-success mt-1">+2% vs last month</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="h-6 w-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">8.2h</p>
              <p className="text-sm text-muted-foreground">Avg Work Hours</p>
              <p className="text-xs text-muted-foreground mt-1">per day</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">₹23.45L</p>
              <p className="text-sm text-muted-foreground">Monthly Payroll</p>
              <p className="text-xs text-success mt-1">+3.5% growth</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Headcount Trend */}
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Headcount Trend</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={headcountData}>
                <defs>
                  <linearGradient id="headcountGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  domain={['dataMin - 10', 'dataMax + 10']}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  fill="url(#headcountGradient)"
                  name="Employees"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Department Distribution</h3>
          <div className="h-[280px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [`${value} employees`, 'Count']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {departmentData.slice(0, 4).map((dept, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: dept.color }} />
                <span className="text-xs text-muted-foreground">{dept.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payroll Trend */}
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Payroll Trend</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={payrollTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Payroll']}
                />
                <Bar 
                  dataKey="amount" 
                  fill="hsl(var(--accent))" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance Rate */}
        <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Attendance Rate</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  domain={[85, 100]}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [`${value}%`, 'Rate']}
                />
                <Line 
                  type="monotone" 
                  dataKey="rate" 
                  stroke="hsl(var(--success))" 
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--success))", strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: "hsl(var(--success))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Available Reports */}
      <div className="bg-card rounded-xl border border-border/50 shadow-md">
        <div className="p-6 border-b border-border/50 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Available Reports</h3>
            <p className="text-sm text-muted-foreground">Generate and download HR reports</p>
          </div>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Custom Report
          </Button>
        </div>
        <div className="divide-y divide-border/50">
          {availableReports.map((report) => (
            <div key={report.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{report.name}</h4>
                  <p className="text-sm text-muted-foreground">{report.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge className={reportTypeColors[report.type as keyof typeof reportTypeColors]}>
                  {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                </Badge>
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-muted-foreground">Last generated</p>
                  <p className="text-sm text-foreground">{report.lastGenerated}</p>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Reports;
