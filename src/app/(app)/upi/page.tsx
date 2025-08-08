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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Send, Loader2, QrCode, ArrowLeft } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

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
  const [view, setView] = useState<'form' | 'scanner'>('form');
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const getCameraPermission = async () => {
      if (view === 'scanner') {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
          setHasCameraPermission(true);

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings to scan a QR code.',
          });
          setView('form'); // Revert to form if permission is denied
        }
      }
    };

    getCameraPermission();

    return () => {
      // Stop camera stream when component unmounts or view changes
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [view, toast]);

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

  if (view === 'scanner') {
    return (
       <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Scan & Pay</h1>
          <p className="text-muted-foreground">
            Position the QR code within the frame to scan.
          </p>
        </div>
        <Card className="max-w-md mx-auto">
          <CardContent className="p-0 relative">
            <video ref={videoRef} className="w-full aspect-square rounded-md object-cover" autoPlay muted playsInline />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 border-4 border-white/50 rounded-lg" style={{boxShadow: '0 0 0 9999px rgba(0,0,0,0.5)'}} />
            </div>
          </CardContent>
          <CardHeader className="pt-4">
             {hasCameraPermission === false && (
                <Alert variant="destructive">
                  <AlertTitle>Camera Access Required</AlertTitle>
                  <AlertDescription>
                    Please allow camera access to use this feature. You may need to change permissions in your browser settings.
                  </AlertDescription>
                </Alert>
             )}
             <Button variant="outline" onClick={() => setView('form')} className="w-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Manual Entry
            </Button>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">UPI Transfer</h1>
        <p className="text-muted-foreground">
          Send money instantly to any UPI ID or scan a QR code.
        </p>
      </div>

       <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Send Money</CardTitle>
          <CardDescription>
            Enter the recipient's details or scan a QR code.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <Button variant="outline" className="w-full" onClick={() => setView('scanner')}>
              <QrCode className="mr-2 h-4 w-4" />
              Scan & Pay with QR Code
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  Or Enter Manually
                </span>
              </div>
            </div>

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
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
