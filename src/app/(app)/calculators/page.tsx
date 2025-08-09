
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Calculator } from 'lucide-react';

export default function CalculatorsPage() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTenure, setLoanTenure] = useState(5); // in years
  const [emi, setEmi] = useState<number | null>(null);

  const formatCurrency = (value: number) => `₹${value.toLocaleString('en-IN')}`;
  const formatRate = (value: number) => `${value.toFixed(2)}%`;
  const formatTenure = (value: number) => `${value} ${value > 1 ? 'Years' : 'Year'}`;

  const calculateEmi = () => {
    const principal = loanAmount;
    const rate = interestRate / 12 / 100;
    const tenure = loanTenure * 12;
    if (principal > 0 && rate > 0 && tenure > 0) {
      const emiValue =
        (principal * rate * Math.pow(1 + rate, tenure)) /
        (Math.pow(1 + rate, tenure) - 1);
      setEmi(emiValue);
    } else {
      setEmi(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Calculators</h1>
        <p className="text-muted-foreground">
          Plan your finances with our easy-to-use calculators.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Calculator className="h-6 w-6" />
            <CardTitle>Loan EMI Calculator</CardTitle>
          </div>
          <CardDescription>
            Estimate the Equated Monthly Installment (EMI) for your loan.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Loan Amount</Label>
              <span className="font-medium">{formatCurrency(loanAmount)}</span>
            </div>
            <Slider
              value={[loanAmount]}
              onValueChange={([v]) => setLoanAmount(v)}
              min={100000}
              max={5000000}
              step={25000}
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Interest Rate (p.a.)</Label>
              <span className="font-medium">{formatRate(interestRate)}</span>
            </div>
            <Slider
              value={[interestRate]}
              onValueChange={([v]) => setInterestRate(v)}
              min={6}
              max={18}
              step={0.05}
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Loan Tenure</Label>
              <span className="font-medium">{formatTenure(loanTenure)}</span>
            </div>
            <Slider
              value={[loanTenure]}
              onValueChange={([v]) => setLoanTenure(v)}
              min={1}
              max={30}
              step={1}
            />
          </div>
          <Button onClick={calculateEmi} className="w-full">
            Calculate EMI
          </Button>

          {emi !== null && (
            <div className="pt-6 text-center">
              <p className="text-muted-foreground">Your Monthly EMI</p>
              <p className="text-4xl font-bold text-primary">
                {formatCurrency(emi)}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Total Interest Payable: {formatCurrency((emi * loanTenure * 12) - loanAmount)}
              </p>
               <p className="text-sm text-muted-foreground">
                Total Payment: {formatCurrency(emi * loanTenure * 12)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

    