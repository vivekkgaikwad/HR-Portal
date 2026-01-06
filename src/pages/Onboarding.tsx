import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Plus, 
  CheckCircle2, 
  Circle, 
  Clock,
  FileText,
  User,
  Briefcase,
  CreditCard,
  Shield,
} from "lucide-react";

const onboardingEmployees = [
  {
    id: 1,
    name: "James Wilson",
    position: "Software Engineer",
    department: "Engineering",
    startDate: "Jan 15, 2026",
    avatar: "JW",
    progress: 75,
    status: "in-progress",
    tasks: [
      { name: "Personal Information", completed: true },
      { name: "Tax Documents", completed: true },
      { name: "Bank Details", completed: true },
      { name: "IT Setup", completed: false },
      { name: "Team Introduction", completed: false },
    ],
  },
  {
    id: 2,
    name: "Lisa Anderson",
    position: "Product Manager",
    department: "Product",
    startDate: "Jan 20, 2026",
    avatar: "LA",
    progress: 40,
    status: "in-progress",
    tasks: [
      { name: "Personal Information", completed: true },
      { name: "Tax Documents", completed: true },
      { name: "Bank Details", completed: false },
      { name: "IT Setup", completed: false },
      { name: "Team Introduction", completed: false },
    ],
  },
  {
    id: 3,
    name: "Mark Thompson",
    position: "Data Analyst",
    department: "Analytics",
    startDate: "Feb 1, 2026",
    avatar: "MT",
    progress: 20,
    status: "pending",
    tasks: [
      { name: "Personal Information", completed: true },
      { name: "Tax Documents", completed: false },
      { name: "Bank Details", completed: false },
      { name: "IT Setup", completed: false },
      { name: "Team Introduction", completed: false },
    ],
  },
];

const onboardingSteps = [
  { icon: User, name: "Personal Info", description: "Basic details and contact information" },
  { icon: FileText, name: "Documents", description: "Tax forms and legal documents" },
  { icon: CreditCard, name: "Bank Details", description: "Payment and salary information" },
  { icon: Briefcase, name: "IT Setup", description: "Equipment and system access" },
  { icon: Shield, name: "Compliance", description: "Policies and training" },
];

const Onboarding = () => {
  return (
    <DashboardLayout 
      title="Employee Onboarding" 
      subtitle="Track and manage new hire onboarding progress"
    >
      {/* Onboarding Steps Overview */}
      <div className="bg-card rounded-xl border border-border/50 shadow-md p-6 mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-6">Onboarding Process</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {onboardingSteps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/50">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-medium text-foreground text-sm">{step.name}</h4>
              <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">New Hires</h3>
          <p className="text-sm text-muted-foreground">{onboardingEmployees.length} employees in onboarding</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add New Hire
        </Button>
      </div>

      {/* Onboarding Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {onboardingEmployees.map((employee) => (
          <div
            key={employee.id}
            className="bg-card rounded-xl border border-border/50 shadow-md overflow-hidden animate-fade-in"
          >
            {/* Header */}
            <div className="p-6 border-b border-border/50">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-lg font-semibold text-primary">{employee.avatar}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{employee.name}</h3>
                  <p className="text-sm text-muted-foreground">{employee.position}</p>
                  <p className="text-xs text-muted-foreground">{employee.department}</p>
                </div>
                <Badge 
                  className={
                    employee.status === "in-progress" 
                      ? "bg-primary/10 text-primary" 
                      : "bg-warning/10 text-warning"
                  }
                >
                  {employee.status === "in-progress" ? "In Progress" : "Pending"}
                </Badge>
              </div>
            </div>

            {/* Progress */}
            <div className="p-6 border-b border-border/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Progress</span>
                <span className="text-sm font-bold text-primary">{employee.progress}%</span>
              </div>
              <Progress value={employee.progress} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">
                <Clock className="inline h-3 w-3 mr-1" />
                Start Date: {employee.startDate}
              </p>
            </div>

            {/* Tasks */}
            <div className="p-6">
              <h4 className="text-sm font-medium text-foreground mb-3">Onboarding Tasks</h4>
              <div className="space-y-2">
                {employee.tasks.map((task, index) => (
                  <div key={index} className="flex items-center gap-3">
                    {task.completed ? (
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    ) : (
                      <Circle className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span 
                      className={`text-sm ${
                        task.completed ? "text-muted-foreground line-through" : "text-foreground"
                      }`}
                    >
                      {task.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="px-6 pb-6">
              <Button variant="outline" className="w-full">
                View Details
              </Button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Onboarding;
