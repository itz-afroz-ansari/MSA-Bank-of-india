
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart } from 'lucide-react';

export default function StockInvestmentPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Stock Investment</h1>
        <p className="text-muted-foreground">
          This feature is coming soon.
        </p>
      </div>
      <Card className="max-w-lg mx-auto">
        <CardHeader className="items-center text-center">
            <LineChart className="w-16 h-16 text-muted-foreground" />
          <CardTitle className="text-2xl">Stock Investment</CardTitle>
          <CardDescription>
            This section will allow you to invest in stocks.
          </CardDescription>
        </CardHeader>
        <CardContent>
        </CardContent>
      </Card>
    </div>
  );
}
