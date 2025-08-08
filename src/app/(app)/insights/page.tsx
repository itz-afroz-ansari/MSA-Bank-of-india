'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { analyzeSpendingHabits } from '@/ai/flows/spending-insights';
import type { SpendingInsightsOutput } from '@/ai/flows/spending-insights';
import { transactions } from '@/lib/data';
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function SpendingInsightsPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SpendingInsightsOutput | null>(null);
  const { toast } = useToast();

  const transactionHistoryString = transactions
    .map(
      (t) =>
        `${t.date} | ${t.description} | ${t.status} | ${t.type === 'debit' ? '-' : '+'}${t.amount.toFixed(2)}`
    )
    .join('\n');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const analysisResult = await analyzeSpendingHabits({
        transactionHistory: transactionHistoryString,
      });
      setResult(analysisResult);
    } catch (error) {
      console.error('Error analyzing spending habits:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'There was an error generating your spending insights. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Spending Insights</h1>
        <p className="text-muted-foreground">
          Let our AI assistant analyze your spending and provide you with personalized insights.
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Your Transaction Data</CardTitle>
            <CardDescription>
              This is a read-only view of the transaction data that will be sent for analysis.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              readOnly
              value={transactionHistoryString}
              className="h-48 font-mono text-xs"
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Insights
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {result && (
        <Alert className="border-accent bg-accent/10">
           <Bot className="h-4 w-4 !text-accent-foreground" />
          <AlertTitle className="text-accent-foreground font-semibold">AI-Powered Summary</AlertTitle>
          <AlertDescription className="text-accent-foreground/80">
            {result.summary}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
