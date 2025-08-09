
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Smartphone } from 'lucide-react';

export default function RechargePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Recharge</h1>
        <p className="text-muted-foreground">
          This feature is coming soon.
        </p>
      </div>
      <Card className="max-w-lg mx-auto">
        <CardHeader className="items-center text-center">
            <Smartphone className="w-16 h-16 text-muted-foreground" />
          <CardTitle className="text-2xl">Mobile Recharge</CardTitle>
          <CardDescription>
            This section will allow you to recharge your mobile phone.
          </CardDescription>
        </CardHeader>
        <CardContent>
        </CardContent>
      </Card>
    </div>
  );
}
