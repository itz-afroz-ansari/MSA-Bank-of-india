
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tv2 } from 'lucide-react';

export default function DthRechargePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">DTH Recharge</h1>
        <p className="text-muted-foreground">
          This feature is coming soon.
        </p>
      </div>
      <Card className="max-w-lg mx-auto">
        <CardHeader className="items-center text-center">
            <Tv2 className="w-16 h-16 text-muted-foreground" />
          <CardTitle className="text-2xl">DTH Recharge</CardTitle>
          <CardDescription>
            This section will allow you to recharge your DTH service.
          </CardDescription>
        </CardHeader>
        <CardContent>
        </CardContent>
      </Card>
    </div>
  );
}
