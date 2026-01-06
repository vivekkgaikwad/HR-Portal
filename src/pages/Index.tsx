import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { UpcomingEvents } from "@/components/dashboard/UpcomingEvents";
import { LeaveOverview } from "@/components/dashboard/LeaveOverview";
import { AttendanceChart } from "@/components/dashboard/AttendanceChart";
import { Users, UserCheck, Calendar, DollarSign } from "lucide-react";

const Index = () => {
  return (
    <DashboardLayout 
      title="Dashboard" 
      subtitle="Welcome back, John. Here's what's happening today."
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Employees"
          value={156}
          change="+12 this month"
          changeType="positive"
          icon={Users}
          iconColor="bg-primary/10 text-primary"
        />
        <StatCard
          title="Present Today"
          value={142}
          change="91% attendance rate"
          changeType="positive"
          icon={UserCheck}
          iconColor="bg-success/10 text-success"
        />
        <StatCard
          title="Pending Leaves"
          value={8}
          change="3 urgent requests"
          changeType="neutral"
          icon={Calendar}
          iconColor="bg-warning/10 text-warning"
        />
        <StatCard
          title="Payroll Due"
          value="₹23,45,000"
          change="Due Jan 31, 2026"
          changeType="neutral"
          icon={DollarSign}
          iconColor="bg-accent/10 text-accent"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Charts */}
        <div className="lg:col-span-2 space-y-6">
          <AttendanceChart />
          <LeaveOverview />
        </div>

        {/* Right Column - Activity & Events */}
        <div className="space-y-6">
          <RecentActivity />
          <UpcomingEvents />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
