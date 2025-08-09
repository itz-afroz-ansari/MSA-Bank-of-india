
'use client';

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { accounts, transactions } from "@/lib/data";
import { 
    CreditCard, 
    Wallet, 
    ArrowRightLeft, 
    TrendingUp, 
    TrendingDown, 
    Star, 
    Eye, 
    EyeOff,
    Smartphone,
    Tv2,
    Repeat,
    Calculator,
    Landmark,
    LineChart,
    TrainFront,
    QrCode,
    Car,
    ShieldAlert,
    Grid3x3
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const quickTasks = [
  { label: 'Recharge', icon: Smartphone, href: '/recharge' },
  { label: 'DTH', icon: Tv2, href: '/dth-recharge' },
  { label: 'Subscription', icon: Repeat, href: '/subscriptions' },
  { label: 'Calculators', icon: Calculator, href: '/calculators' },
  { label: 'Gov. Schemes', icon: Landmark, href: '/gov-schemes' },
  { label: 'Stock Invest', icon: LineChart, href: '/stock-investment' },
  { label: 'NCMC Card', icon: CreditCard, href: '/ncmc-card' },
  { label: 'Metro Card', icon: TrainFront, href: '/metro-card' },
  { label: 'Metro QR', icon: QrCode, href: '/metro-qr' },
  { label: 'FASTag', icon: Car, href: '/fastag' },
  { label: 'Raise Complaint', icon: ShieldAlert, href: '/raise-complaint' },
]

export default function DashboardPage() {
  const [showBalance, setShowBalance] = useState(true);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  const getStatusBadge = (status: 'Successful' | 'Failed' | 'Pending') => {
    switch (status) {
      case 'Successful':
        return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">Successful</Badge>;
      case 'Failed':
        return <Badge variant="destructive" className="bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300">Failed</Badge>;
      case 'Pending':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300">Pending</Badge>;
    }
  };

  const getAccountIcon = (type: 'Supersaver' | 'Credit Card') => {
    switch (type) {
      case 'Supersaver':
        return <Star className="h-6 w-6 text-muted-foreground" />;
      case 'Credit Card':
        return <CreditCard className="h-6 w-6 text-muted-foreground" />;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
          <p className="text-muted-foreground">Here's a summary of your accounts.</p>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setShowBalance(!showBalance)} aria-label="Toggle balance visibility">
          {showBalance ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </Button>
      </div>


      <div className="grid gap-6 md:grid-cols-2">
        {accounts.map((account) => (
          <Card key={account.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{account.type} Account</CardTitle>
              {getAccountIcon(account.type)}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                 {showBalance ? formatCurrency(account.balance) : '₹ ****'}
              </div>
              <p className="text-xs text-muted-foreground">{account.accountNumber}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
                <Grid3x3 className="h-6 w-6" />
                <CardTitle>Quick Tasks</CardTitle>
            </div>
            <CardDescription>Access common services with a single click.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 text-center">
                {quickTasks.map((task) => (
                    <Link href={task.href} key={task.label} className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="p-3 rounded-full bg-primary/10">
                            <task.icon className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-xs font-medium">{task.label}</span>
                    </Link>
                ))}
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <ArrowRightLeft className="h-6 w-6" />
            <CardTitle>Recent Transactions</CardTitle>
          </div>
          <CardDescription>A list of your recent transactions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="hidden md:table-cell text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className={cn("p-2 rounded-full", transaction.type === 'credit' ? 'bg-green-100 dark:bg-green-900/50' : 'bg-red-100 dark:bg-red-900/50')}>
                        {transaction.type === 'credit' ? <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-300" /> : <TrendingDown className="h-4 w-4 text-red-600 dark:text-red-300" />}
                      </div>
                      <div>
                        <div className="font-medium">{transaction.description}</div>
                        <div className="text-sm text-muted-foreground">{transaction.type}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">{getStatusBadge(transaction.status)}</TableCell>
                  <TableCell className={cn("text-right font-medium", transaction.type === 'credit' ? 'text-green-600' : 'text-red-600')}>
                    {transaction.type === 'credit' ? '+' : '-'} {formatCurrency(transaction.amount)}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-right text-muted-foreground">{transaction.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
