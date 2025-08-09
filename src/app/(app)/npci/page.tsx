
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Loader2, ShieldCheck as ShieldCheckIcon } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function NpciPage() {
  const { toast } = useToast();
  const [aadhaarSeeded, setAadhaarSeeded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [verifyingOtp, setVerifyingOtp] = useState(false);

  const handleSendOtp = async () => {
    if (aadhaarNumber.length !== 12 || !/^\d+$/.test(aadhaarNumber)) {
      toast({
        variant: 'destructive',
        title: 'Invalid Aadhaar Number',
        description: 'Please enter a valid 12-digit Aadhaar number.',
      });
      return;
    }
    setLoading(true);
    // Simulate sending OTP
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setOtpSent(true);
    toast({
      title: 'OTP Sent',
      description: `An OTP has been sent to the mobile number linked with Aadhaar number ending in ${aadhaarNumber.slice(-4)}.`,
    });
  };

  const handleVerifyOtpAndActivate = async () => {
    if (otp.length !== 6) {
      toast({
        variant: 'destructive',
        title: 'Invalid OTP',
        description: 'Please enter a valid 6-digit OTP.',
      });
      return;
    }
    setVerifyingOtp(true);
    // Simulate verifying OTP
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setVerifyingOtp(false);
    setAadhaarSeeded(true);
    toast({
      title: 'Aadhaar Seeding Successful',
      description: 'Your account has been successfully linked with NPCI.',
    });
  };


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">NPCI Linked Services</h1>
        <p className="text-muted-foreground">
          Check and manage the status of your services powered by the National Payments Corporation of India (NPCI).
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Services Status</CardTitle>
            <CardDescription>View the current status of your NPCI-powered services.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-3">
                <div className="font-medium">Unified Payments Interface (UPI)</div>
                <Badge variant="secondary" className="gap-1.5 pl-2 pr-2.5 bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Active
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border p-3">
                <div className="font-medium">FASTag</div>
                <Badge variant="secondary" className="gap-1.5 pl-2 pr-2.5 bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Active
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border p-3">
                <div className="font-medium">National Common Mobility Card (NCMC)</div>
                 <Badge variant="secondary" className="gap-1.5 pl-2 pr-2.5 bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Active
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border p-3">
                <div className="font-medium">Aadhaar Seeding (for NPCI)</div>
                 {aadhaarSeeded ? (
                    <Badge variant="secondary" className="gap-1.5 pl-2 pr-2.5 bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Active
                    </Badge>
                 ) : (
                    <Badge variant="destructive" className="gap-1.5 pl-2 pr-2.5 bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300">
                        <XCircle className="h-3.5 w-3.5" />
                        Inactive
                    </Badge>
                 )}
              </div>
          </CardContent>
        </Card>

        {!aadhaarSeeded && (
          <Card>
            <CardHeader>
              <CardTitle>Link Account with NPCI</CardTitle>
              <CardDescription>Activate Aadhaar seeding to link your bank account with NPCI for services like Direct Benefit Transfer (DBT).</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="aadhaar-number">Aadhaar Number</Label>
                <div className="flex gap-2">
                  <Input id="aadhaar-number" type="text" placeholder="Enter 12-digit number" value={aadhaarNumber} onChange={(e) => setAadhaarNumber(e.target.value)} maxLength={12} disabled={otpSent} />
                  <Button type="button" onClick={handleSendOtp} disabled={loading || aadhaarNumber.length !== 12 || otpSent}>
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Send OTP'}
                  </Button>
                </div>
              </div>

              {otpSent && (
                  <div className="space-y-2">
                  <Label htmlFor="otp">Enter OTP</Label>
                  <Input id="otp" type="text" placeholder="Enter 6-digit OTP" value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={6} />
                </div>
              )}
            </CardContent>
            {otpSent && (
              <CardFooter>
                 <Button className="w-full" onClick={handleVerifyOtpAndActivate} disabled={verifyingOtp || otp.length !== 6}>
                  {verifyingOtp ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheckIcon className="mr-2 h-4 w-4" />}
                  Verify & Link Account
                </Button>
              </CardFooter>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
