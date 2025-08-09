
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert } from 'lucide-react';

export default function RaiseComplaintPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Raise Complaint</h1>
        <p className="text-muted-foreground">
          This feature is coming soon.
        </p>
      </div>
      <Card className="max-w-lg mx-auto">
        <CardHeader className="items-center text-center">
            <ShieldAlert className="w-16 h-16 text-muted-foreground" />
          <CardTitle className="text-2xl">Raise a Complaint</CardTitle>
          <CardDescription>
            This section will allow you to raise a complaint or grievance.
          </CardDescription>
        </CardHeader>
        <CardContent>
        </CardContent>
      </Card>
    </div>
  );
}
