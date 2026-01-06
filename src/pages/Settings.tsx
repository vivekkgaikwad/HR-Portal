import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Building2,
  Users,
  Bell,
  Shield,
  CreditCard,
  Globe,
  Palette,
} from "lucide-react";

const Settings = () => {
  return (
    <DashboardLayout 
      title="Settings" 
      subtitle="Manage your HRMS preferences and configurations"
    >
      <Tabs defaultValue="company" className="w-full">
        <TabsList className="bg-muted mb-8">
          <TabsTrigger value="company" className="gap-2">
            <Building2 className="h-4 w-4" />
            Company
          </TabsTrigger>
          <TabsTrigger value="users" className="gap-2">
            <Users className="h-4 w-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="billing" className="gap-2">
            <CreditCard className="h-4 w-4" />
            Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="company">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Company Info */}
            <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Company Information</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input id="companyName" defaultValue="Acme Corporation" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="companyEmail">Company Email</Label>
                  <Input id="companyEmail" type="email" defaultValue="hr@acme.com" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="companyPhone">Phone Number</Label>
                  <Input id="companyPhone" defaultValue="+1 (555) 123-4567" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="companyAddress">Address</Label>
                  <Input id="companyAddress" defaultValue="123 Business Street, New York, NY 10001" className="mt-2" />
                </div>
                <Button className="mt-4">Save Changes</Button>
              </div>
            </div>

            {/* Work Schedule */}
            <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Work Schedule</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="workStart">Work Start Time</Label>
                    <Input id="workStart" type="time" defaultValue="09:00" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="workEnd">Work End Time</Label>
                    <Input id="workEnd" type="time" defaultValue="18:00" className="mt-2" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="breakStart">Break Start</Label>
                    <Input id="breakStart" type="time" defaultValue="12:00" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="breakEnd">Break End</Label>
                    <Input id="breakEnd" type="time" defaultValue="13:00" className="mt-2" />
                  </div>
                </div>
                <div>
                  <Label>Working Days</Label>
                  <div className="flex gap-2 mt-2">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                      <Button 
                        key={day} 
                        variant={day === "Sat" || day === "Sun" ? "outline" : "default"}
                        size="sm"
                        className="w-12"
                      >
                        {day}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button className="mt-4">Save Schedule</Button>
              </div>
            </div>

            {/* Leave Policy */}
            <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Leave Policy</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="annualLeave">Annual Leave (days)</Label>
                    <Input id="annualLeave" type="number" defaultValue="20" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="sickLeave">Sick Leave (days)</Label>
                    <Input id="sickLeave" type="number" defaultValue="10" className="mt-2" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="personalLeave">Personal Leave (days)</Label>
                    <Input id="personalLeave" type="number" defaultValue="5" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="wfhDays">WFH Days (per month)</Label>
                    <Input id="wfhDays" type="number" defaultValue="4" className="mt-2" />
                  </div>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <Label>Carry Forward Leaves</Label>
                    <p className="text-sm text-muted-foreground">Allow unused leaves to carry forward</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Button className="mt-4">Save Policy</Button>
              </div>
            </div>

            {/* Localization */}
            <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Localization</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Globe className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Input id="timezone" defaultValue="Asia/Kolkata (IST, UTC+5:30)" className="mt-2" />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Palette className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <Label htmlFor="dateFormat">Date Format</Label>
                    <Input id="dateFormat" defaultValue="DD/MM/YYYY" className="mt-2" />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <Label htmlFor="currency">Currency</Label>
                    <Input id="currency" defaultValue="INR (₹)" className="mt-2" />
                  </div>
                </div>
                <Button className="mt-4">Save Settings</Button>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="users">
          <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">User Management</h3>
            <p className="text-muted-foreground">Manage admin users and their permissions.</p>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
            <h3 className="text-lg font-semibold text-foreground mb-6">Notification Preferences</h3>
            <div className="space-y-6">
              {[
                { label: "Leave Requests", description: "Get notified when employees submit leave requests" },
                { label: "Payroll Reminders", description: "Receive reminders before payroll due dates" },
                { label: "Attendance Alerts", description: "Alert when employees check in late" },
                { label: "Compliance Deadlines", description: "Notifications for upcoming compliance deadlines" },
                { label: "New Employee Onboarding", description: "Updates on new hire onboarding progress" },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                  <div>
                    <Label>{item.label}</Label>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="security">
          <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Security Settings</h3>
            <p className="text-muted-foreground">Configure security and access control settings.</p>
          </div>
        </TabsContent>

        <TabsContent value="billing">
          <div className="bg-card rounded-xl border border-border/50 shadow-md p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Billing & Subscription</h3>
            <p className="text-muted-foreground">Manage your subscription and billing information.</p>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default Settings;
