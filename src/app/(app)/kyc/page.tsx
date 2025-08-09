'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Camera, Upload, UserCheck, ShieldCheck as ShieldCheckIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function KycPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [step, setStep] = useState(1);
  const [photo, setPhoto] = useState<string | null>(null);
  
  // New state for Aadhaar OTP verification
  const [panFile, setPanFile] = useState<File | null>(null);
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [aadhaarVerified, setAadhaarVerified] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);


  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const getCameraPermission = async () => {
      if (step === 2) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: true });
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
            description: 'Please enable camera permissions in your browser settings to complete KYC.',
          });
        }
      }
    };

    getCameraPermission();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [step, toast]);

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

  const handleVerifyOtp = async () => {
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
    setAadhaarVerified(true);
    toast({
      title: 'Aadhaar Verified',
      description: 'Your Aadhaar has been successfully verified.',
    });
  };

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        const video = videoRef.current;
        canvasRef.current.width = video.videoWidth;
        canvasRef.current.height = video.videoHeight;
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setPhoto(dataUrl);
        setStep(3);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call for KYC submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    setLoading(false);
    toast({
      title: 'KYC Submitted Successfully',
      description: 'Your documents have been submitted for verification. This may take up to 48 hours.',
    });
    setStep(4);
  };

  const isStep1Complete = panFile !== null && aadhaarVerified;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">KYC Verification</h1>
        <p className="text-muted-foreground">
          Complete your KYC to access all features of your account.
        </p>
      </div>

      {step === 4 ? (
         <Card className="max-w-lg mx-auto">
          <CardHeader className="items-center text-center">
              <UserCheck className="w-16 h-16 text-green-500" />
            <CardTitle className="text-2xl">Verification in Progress</CardTitle>
            <CardDescription>
              We have received your KYC documents. We will notify you once the verification is complete.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => {
              setStep(1);
              setPanFile(null);
              setAadhaarNumber('');
              setOtpSent(false);
              setOtp('');
              setAadhaarVerified(false);
              setPhoto(null);
            }}>Start Over</Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="max-w-lg mx-auto">
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle>Step {step}: {step === 1 ? 'Upload Documents & Verify Aadhaar' : step === 2 ? 'Capture Photo' : 'Confirm Details'}</CardTitle>
              <CardDescription>
                {step === 1 && 'Please upload your PAN card and verify your Aadhaar via OTP.'}
                {step === 2 && 'Please look directly at the camera for a clear photo.'}
                {step === 3 && 'Please review your details and submit.'}
              </CardDescription>
            </CardHeader>

            {step === 1 && (
              <>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="pan-card">PAN Card</Label>
                    <Input id="pan-card" type="file" accept="image/*" onChange={(e) => setPanFile(e.target.files?.[0] ?? null)} />
                  </div>
                  
                  <div className="space-y-4 rounded-md border p-4">
                    <div className="flex items-center gap-2">
                      <ShieldCheckIcon className="h-5 w-5 text-muted-foreground" />
                      <h3 className="font-semibold">Aadhaar OTP Verification</h3>
                    </div>
                    
                    {!aadhaarVerified ? (
                      <div className="space-y-4">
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
                            <div className="flex gap-2">
                              <Input id="otp" type="text" placeholder="Enter 6-digit OTP" value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={6} />
                               <Button type="button" onClick={handleVerifyOtp} disabled={verifyingOtp || otp.length !== 6}>
                                {verifyingOtp ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Verify OTP'}
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-green-600">
                        <ShieldCheckIcon className="h-5 w-5" />
                        <p className="font-medium text-sm">Aadhaar verified successfully!</p>
                      </div>
                    )}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" type="button" onClick={() => setStep(2)} disabled={!isStep1Complete}>
                    Next: Capture Photo
                    <Upload className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </>
            )}

            {step === 2 && (
              <>
                <CardContent>
                  <div className="relative aspect-video w-full overflow-hidden rounded-md bg-muted">
                    <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted playsInline />
                    {hasCameraPermission === false && (
                      <div className="absolute inset-0 flex items-center justify-center p-4">
                         <Alert variant="destructive">
                            <AlertTitle>Camera Access Required</AlertTitle>
                            <AlertDescription>
                              Please allow camera access to use this feature. You may need to change permissions in your browser settings.
                            </AlertDescription>
                          </Alert>
                      </div>
                    )}
                  </div>
                  <canvas ref={canvasRef} className="hidden" />
                </CardContent>
                <CardFooter className="flex-col sm:flex-row gap-2">
                    <Button variant="outline" className="w-full" onClick={() => setStep(1)}>Back to Documents</Button>
                    <Button className="w-full" onClick={handleCapture} disabled={!hasCameraPermission}>
                      Capture Photo
                      <Camera className="ml-2 h-4 w-4" />
                    </Button>
                </CardFooter>
              </>
            )}

            {step === 3 && (
              <>
                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">Review your captured photo. If it's not clear, you can go back and retake it.</p>
                   {photo && (
                    <div className="flex justify-center">
                        <img src={photo} alt="Captured selfie" className="rounded-md border max-h-64" />
                    </div>
                   )}
                </CardContent>
                <CardFooter className="flex-col sm:flex-row gap-2">
                  <Button variant="outline" className="w-full" onClick={() => setStep(2)}>Retake Photo</Button>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit KYC'
                    )}
                  </Button>
                </CardFooter>
              </>
            )}
          </form>
        </Card>
      )}
    </div>
  );
}
