
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrainFront } from 'lucide-react';

export default function MetroCardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Metro Card Recharge</h1>
        <p className="text-muted-foreground">
          This feature is coming soon.
        </p>
      </div>
      <Card className="max-w-lg mx-auto">
        <CardHeader className="items-center text-center">
            <TrainFront className="w-16 h-16 text-muted-foreground" />
          <CardTitle className="text-2xl">Metro Card Recharge</CardTitle>
          <CardDescription>
            This section will allow you to manage and recharge your metro card.
          </CardDescription>
        </CardHeader>
        <CardContent>
        </CardContent>
      </Card>
    </div>
  );
}
