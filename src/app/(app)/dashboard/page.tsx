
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
import { accounts, transactions, Transaction } from "@/lib/data";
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
    Calendar as CalendarIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";


const quickTasks = [
  { href: '/recharge', label: 'Recharge', icon: Smartphone },
  { href: '/dth-recharge', label: 'DTH Recharge', icon: Tv2 },
  { href: '/subscriptions', label: 'Subscriptions', icon: Repeat },
  { href: '/calculators', label: 'Calculators', icon: Calculator },
  { href: '/gov-schemes', label: 'Gov. Schemes', icon: Landmark },
  { href: '/stock-investment', label: 'Stock Investment', icon: LineChart },
  { href: '/ncmc-card', label: 'NCMC Card', icon: CreditCard },
  { href: '/metro-card', label: 'Metro Card', icon: TrainFront },
  { href: '/metro-qr', label: 'Metro QR', icon: QrCode },
  { href: '/fastag', label: 'FASTag', icon: Car },
  { href: '/raise-complaint', label: 'Raise Complaint', icon: ShieldAlert },
];


export default function DashboardPage() {
  const [showBalance, setShowBalance] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  const filteredTransactions = selectedDate
    ? transactions.filter(
        (transaction) => format(new Date(transaction.date), 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
      )
    : transactions;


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
            <CardTitle>Quick Tasks</CardTitle>
            <CardDescription>
              Quickly access common services and features.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {quickTasks.map((task) => (
                <Button key={task.href} variant="outline" className="flex flex-col h-24 w-full justify-center gap-2 p-2" asChild>
                  <Link href={task.href}>
                    <task.icon className="h-6 w-6 text-primary" />
                    <span className="text-xs text-center">{task.label}</span>
                  </Link>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <ArrowRightLeft className="h-6 w-6" />
              <div>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>A list of your recent transactions.</CardDescription>
              </div>
            </div>
             <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full sm:w-[240px] justify-start text-left font-normal",
                    !selectedDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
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
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((transaction) => (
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
                ))
              ) : (
                 <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No transactions for this date.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
