import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Plus, 
  Filter, 
  MoreHorizontal,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const employees = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    phone: "+1 234 567 890",
    department: "Engineering",
    position: "Senior Developer",
    location: "New York",
    status: "active",
    avatar: "SJ",
    joinDate: "Jan 15, 2023",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael.chen@company.com",
    phone: "+1 234 567 891",
    department: "Design",
    position: "UI/UX Designer",
    location: "San Francisco",
    status: "active",
    avatar: "MC",
    joinDate: "Mar 20, 2023",
  },
  {
    id: 3,
    name: "Emily Davis",
    email: "emily.davis@company.com",
    phone: "+1 234 567 892",
    department: "Marketing",
    position: "Marketing Manager",
    location: "Chicago",
    status: "on-leave",
    avatar: "ED",
    joinDate: "Jun 10, 2022",
  },
  {
    id: 4,
    name: "Robert Brown",
    email: "robert.brown@company.com",
    phone: "+1 234 567 893",
    department: "Sales",
    position: "Sales Executive",
    location: "Boston",
    status: "active",
    avatar: "RB",
    joinDate: "Sep 5, 2023",
  },
  {
    id: 5,
    name: "Alice Williams",
    email: "alice.williams@company.com",
    phone: "+1 234 567 894",
    department: "HR",
    position: "HR Specialist",
    location: "Austin",
    status: "active",
    avatar: "AW",
    joinDate: "Nov 12, 2022",
  },
  {
    id: 6,
    name: "David Miller",
    email: "david.miller@company.com",
    phone: "+1 234 567 895",
    department: "Finance",
    position: "Financial Analyst",
    location: "Denver",
    status: "inactive",
    avatar: "DM",
    joinDate: "Feb 28, 2024",
  },
];

const statusColors = {
  active: "bg-success/10 text-success",
  "on-leave": "bg-warning/10 text-warning",
  inactive: "bg-muted text-muted-foreground",
};

const Employees = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEmployees = employees.filter(
    (employee) =>
      employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout 
      title="Employees" 
      subtitle="Manage your organization's workforce"
    >
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search employees..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Employee
          </Button>
        </div>
      </div>

      {/* Employee Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map((employee) => (
          <div
            key={employee.id}
            className="bg-card rounded-xl border border-border/50 shadow-md p-6 hover:shadow-lg transition-all duration-300 animate-fade-in"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-lg font-semibold text-primary">
                    {employee.avatar}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{employee.name}</h3>
                  <p className="text-sm text-muted-foreground">{employee.position}</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Profile</DropdownMenuItem>
                  <DropdownMenuItem>Edit Details</DropdownMenuItem>
                  <DropdownMenuItem>View Documents</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    Deactivate
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="truncate">{employee.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{employee.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{employee.location}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                {employee.department}
              </Badge>
              <Badge className={statusColors[employee.status as keyof typeof statusColors]}>
                {employee.status === "on-leave" ? "On Leave" : employee.status.charAt(0).toUpperCase() + employee.status.slice(1)}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Employees;
