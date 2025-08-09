import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Your personal details. To update, please contact support.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue="John Doe" readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue="john.doe@example.com" readOnly />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" defaultValue="+91 98765 43210" readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Registered Address</Label>
                <Input id="address" defaultValue="123, Main Street, Anytown, 123456" readOnly />
              </div>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
              <CardTitle>NPCI Linked Services</CardTitle>
              <CardDescription>Check the status of your NPCI-powered services.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex items-center justify-between rounded-lg border p-3">
                  <div className="font-medium">Unified Payments Interface (UPI)</div>
                  <Badge variant="secondary" className="gap-1.5 pl-2 pr-2.5 bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div className="font-medium">FASTag</div>
                  <Badge variant="secondary" className="gap-1.5 pl-2 pr-2.5 bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div className="font-medium">Aadhaar Seeding</div>
                   <Badge variant="secondary" className="gap-1.5 pl-2 pr-2.5 bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div className="font-medium">National Common Mobility Card (NCMC)</div>
                  <Badge variant="destructive" className="gap-1.5 pl-2 pr-2.5 bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300">
                    <XCircle className="h-3.5 w-3.5" />
                    Inactive
                  </Badge>
                </div>
            </CardContent>
          </Card>

        </div>

        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Choose how you want to be notified.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between space-x-2">
                <Label htmlFor="email-notifications" className="flex flex-col space-y-1">
                  <span>Email Notifications</span>
                  <span className="font-normal leading-snug text-muted-foreground">
                    Receive updates and alerts via email.
                  </span>
                </Label>
                <Switch id="email-notifications" defaultChecked />
              </div>
              <div className="flex items-center justify-between space-x-2">
                <Label htmlFor="sms-notifications" className="flex flex-col space-y-1">
                  <span>SMS Alerts</span>
                  <span className="font-normal leading-snug text-muted-foreground">
                    Get critical alerts on your mobile.
                  </span>
                </Label>
                <Switch id="sms-notifications" defaultChecked />
              </div>
              <div className="flex items-center justify-between space-x-2">
                <Label htmlFor="promotions" className="flex flex-col space-y-1">
                  <span>Promotional Offers</span>
                  <span className="font-normal leading-snug text-muted-foreground">
                    Receive news about new products and offers.
                  </span>
                </Label>
                <Switch id="promotions" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
