
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { CreditCard, Wallet, Lock, Globe, Building, ShoppingCart, Banknote, Loader2 } from 'lucide-react';

type TransactionChannels = {
  atm: { enabled: boolean; limit: number };
  pos: { enabled: boolean; limit: number };
  ecommerce: { enabled: boolean; limit: number };
};

const initialDomesticLimits: TransactionChannels = {
  atm: { enabled: true, limit: 25000 },
  pos: { enabled: true, limit: 50000 },
  ecommerce: { enabled: true, limit: 50000 },
};

const initialInternationalLimits: TransactionChannels = {
  atm: { enabled: false, limit: 10000 },
  pos: { enabled: false, limit: 20000 },
  ecommerce: { enabled: false, limit: 20000 },
};

export default function CardControlsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [creditCardBlocked, setCreditCardBlocked] = useState(false);
  const [debitCardBlocked, setDebitCardBlocked] = useState(false);

  const [domesticLimits, setDomesticLimits] = useState<TransactionChannels>(initialDomesticLimits);
  const [internationalLimits, setInternationalLimits] = useState<TransactionChannels>(initialInternationalLimits);
  
  const handleSaveChanges = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    toast({
      title: 'Settings Saved',
      description: 'Your card and transaction settings have been updated successfully.',
    });
  };
  
  const formatCurrency = (value: number) => `₹${value.toLocaleString('en-IN')}`;

  const LimitControl = ({
    title,
    icon: Icon,
    channel,
    limits,
    setLimits,
    maxLimit,
  }: {
    title: string;
    icon: React.ElementType;
    channel: keyof TransactionChannels;
    limits: TransactionChannels;
    setLimits: React.Dispatch<React.SetStateAction<TransactionChannels>>;
    maxLimit: number;
  }) => (
    <div className="space-y-4 rounded-md border p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-muted-foreground" />
          <Label htmlFor={`${channel}-switch`} className="font-semibold">
            {title}
          </Label>
        </div>
        <Switch
          id={`${channel}-switch`}
          checked={limits[channel].enabled}
          onCheckedChange={(checked) =>
            setLimits((prev) => ({ ...prev, [channel]: { ...prev[channel], enabled: checked } }))
          }
        />
      </div>
      {limits[channel].enabled && (
        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Set Limit</span>
            <span className="font-medium">{formatCurrency(limits[channel].limit)}</span>
          </div>
          <Slider
            value={[limits[channel].limit]}
            onValueChange={([value]) =>
              setLimits((prev) => ({ ...prev, [channel]: { ...prev[channel], limit: value } }))
            }
            max={maxLimit}
            step={1000}
          />
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Card & Transaction Controls</h1>
        <p className="text-muted-foreground">
          Manage your card security and spending limits with ease.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <Lock className="h-6 w-6" />
                        <CardTitle>Card Blocking</CardTitle>
                    </div>
                    <CardDescription>
                        Instantly block or unblock your cards if they are lost or stolen.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <Label htmlFor="credit-card-block" className="flex items-center gap-3">
                            <CreditCard className="h-5 w-5 text-muted-foreground" />
                            <span className="font-medium">Credit Card</span>
                        </Label>
                        <Switch id="credit-card-block" checked={creditCardBlocked} onCheckedChange={setCreditCardBlocked} />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <Label htmlFor="debit-card-block" className="flex items-center gap-3">
                            <Wallet className="h-5 w-5 text-muted-foreground" />
                            <span className="font-medium">Debit Card</span>
                        </Label>
                        <Switch id="debit-card-block" checked={debitCardBlocked} onCheckedChange={setDebitCardBlocked} />
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-2">
          <Tabs defaultValue="domestic">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <CardTitle>Transaction Limits</CardTitle>
                        <CardDescription>
                            Control where and how much can be spent on your cards.
                        </CardDescription>
                    </div>
                    <TabsList className="grid w-full sm:w-auto grid-cols-2">
                        <TabsTrigger value="domestic"><Building className="mr-2 h-4 w-4"/>Domestic</TabsTrigger>
                        <TabsTrigger value="international"><Globe className="mr-2 h-4 w-4"/>International</TabsTrigger>
                    </TabsList>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <TabsContent value="domestic" className="m-0 space-y-4">
                    <LimitControl title="ATM Withdrawals" icon={Banknote} channel="atm" limits={domesticLimits} setLimits={setDomesticLimits} maxLimit={50000} />
                    <LimitControl title="Point of Sale (POS)" icon={ShoppingCart} channel="pos" limits={domesticLimits} setLimits={setDomesticLimits} maxLimit={100000} />
                    <LimitControl title="E-Commerce / Online" icon={CreditCard} channel="ecommerce" limits={domesticLimits} setLimits={setDomesticLimits} maxLimit={100000} />
                </TabsContent>
                <TabsContent value="international" className="m-0 space-y-4">
                    <LimitControl title="ATM Withdrawals" icon={Banknote} channel="atm" limits={internationalLimits} setLimits={setInternationalLimits} maxLimit={50000} />
                    <LimitControl title="Point of Sale (POS)" icon={ShoppingCart} channel="pos" limits={internationalLimits} setLimits={setInternationalLimits} maxLimit={100000} />
                    <LimitControl title="E-Commerce / Online" icon={CreditCard} channel="ecommerce" limits={internationalLimits} setLimits={setInternationalLimits} maxLimit={100000} />
                </TabsContent>
              </CardContent>
              <CardFooter>
                 <Button onClick={handleSaveChanges} disabled={loading}>
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving Changes...
                        </>
                    ) : (
                        'Save Changes'
                    )}
                </Button>
              </CardFooter>
            </Card>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
