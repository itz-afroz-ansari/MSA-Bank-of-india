'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Send, Loader2 } from 'lucide-react';
import { useState } from 'react';

const upiPaymentSchema = z.object({
  recipientId: z
    .string()
    .min(3, { message: 'UPI ID must be at least 3 characters long.' })
    .regex(/^[a-zA-Z0-9.\-_]+@[a-zA-Z0-9]+$/, {
      message: 'Please enter a valid UPI ID (e.g., user@bank).',
    }),
  amount: z.coerce
    .number()
    .positive({ message: 'Amount must be greater than zero.' })
    .min(1, { message: 'Minimum transaction amount is ₹1.00.' }),
  remarks: z.string().optional(),
});

type UpiPaymentFormValues = z.infer<typeof upiPaymentSchema>;

export default function UpiPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<UpiPaymentFormValues>({
    resolver: zodResolver(upiPaymentSchema),
    defaultValues: {
      recipientId: '',
      amount: undefined,
      remarks: '',
    },
  });

  const onSubmit = async (data: UpiPaymentFormValues) => {
    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);

    toast({
      title: 'Payment Successful',
      description: `₹${data.amount.toFixed(
        2
      )} has been sent to ${data.recipientId}.`,
    });

    form.reset();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">UPI Transfer</h1>
        <p className="text-muted-foreground">
          Send money instantly to any UPI ID.
        </p>
      </div>

      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Send Money</CardTitle>
          <CardDescription>
            Enter the recipient's details to make a payment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="recipientId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Recipient's UPI ID</FormLabel>
                    <FormControl>
                      <Input placeholder="user@bank" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount (INR)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="remarks"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Remarks (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Dinner last night" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Pay Now
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
