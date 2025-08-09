import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";

export default function NpciPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">NPCI Linked Services</h1>
        <p className="text-muted-foreground">
          Check the status of your services powered by the National Payments Corporation of India (NPCI).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>NPCI Services Status</CardTitle>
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
  );
}
