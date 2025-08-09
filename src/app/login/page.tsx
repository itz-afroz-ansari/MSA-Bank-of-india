
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Landmark } from '@/components/icons';
import { Loader2, LogIn, MessageSquareQuote } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');

  const handleSendOtp = async () => {
    if (mobileNumber.length !== 10 || !/^\d+$/.test(mobileNumber)) {
      toast({
        variant: 'destructive',
        title: 'Invalid Mobile Number',
        description: 'Please enter a valid 10-digit mobile number.',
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
      description: `An OTP has been sent to ${mobileNumber}.`,
    });
  };

  const handleVerifyOtp = async () => {
     if (otp.length !== 6 || !/^\d+$/.test(otp)) {
      toast({
        variant: 'destructive',
        title: 'Invalid OTP',
        description: 'Please enter a valid 6-digit OTP.',
      });
      return;
    }
    setVerifying(true);
    // Simulate verifying OTP
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setVerifying(false);
    toast({
      title: 'Login Successful',
      description: 'You have been successfully logged in.',
    });
    router.push('/dashboard');
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="hidden bg-primary lg:flex lg:flex-col lg:items-center lg:justify-between p-12 text-primary-foreground">
        <div className="self-start flex items-center gap-3">
             <Landmark className="h-8 w-8" />
             <span className="text-2xl font-semibold">MSA Bank of India</span>
        </div>
        <div className="text-center">
            <h2 className="text-4xl font-bold">Welcome to Digital Banking</h2>
            <p className="text-lg mt-4 max-w-lg mx-auto">Your finances, simplified. Secure, fast, and accessible anytime, anywhere.</p>
        </div>
        <div className="text-sm">
            © {new Date().getFullYear()} MSA Bank of India. All rights reserved.
        </div>
      </div>
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Card className="w-full max-w-sm shadow-none border-none lg:border lg:shadow-sm">
          <CardHeader className="text-center">
             <div className="flex items-center gap-2 mb-4 justify-center lg:hidden">
              <Landmark className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">MSA Bank of India</h1>
            </div>
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>
              {otpSent ? 'Enter the OTP sent to your mobile.' : 'Enter your mobile number to log in.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!otpSent ? (
              <div className="space-y-2">
                <Label htmlFor="mobile-number">Mobile Number</Label>
                <Input
                  id="mobile-number"
                  type="tel"
                  placeholder="Enter 10-digit number"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  maxLength={10}
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="otp">One-Time Password (OTP)</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                />
              </div>
            )}
          </CardContent>
          <CardFooter>
            {!otpSent ? (
              <Button className="w-full" onClick={handleSendOtp} disabled={loading || mobileNumber.length !== 10}>
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <MessageSquareQuote className="mr-2 h-4 w-4" />
                )}
                Send OTP
              </Button>
            ) : (
              <Button className="w-full" onClick={handleVerifyOtp} disabled={verifying || otp.length !== 6}>
                {verifying ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <LogIn className="mr-2 h-4 w-4" />
                )}
                Verify & Login
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
