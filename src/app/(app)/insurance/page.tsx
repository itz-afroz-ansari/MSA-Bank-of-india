import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heart, Car, Plane, Shield, ArrowRight } from "lucide-react";
import Link from 'next/link';

const insuranceProducts = [
  {
    icon: Heart,
    title: "Health Insurance",
    description: "Comprehensive health plans to protect you and your family from medical emergencies.",
    emailSubject: "Inquiry about Health Insurance",
    emailBody: "Dear MSA Bank,\n\nI am interested in your Health Insurance products. Please provide me with more details.\n\nThank you,\n[Your Name]",
  },
  {
    icon: Shield,
    title: "Life Insurance",
    description: "Secure your family's future with our term and endowment life insurance policies.",
    emailSubject: "Inquiry about Life Insurance",
    emailBody: "Dear MSA Bank,\n\nI am interested in your Life Insurance products. Please provide me with more details.\n\nThank you,\n[Your Name]",
  },
  {
    icon: Car,
    title: "Vehicle Insurance",
    description: "Protect your car or bike against accidents, theft, and third-party liabilities.",
    emailSubject: "Inquiry about Vehicle Insurance",
    emailBody: "Dear MSA Bank,\n\nI am interested in your Vehicle Insurance products. Please provide me with more details.\n\nThank you,\n[Your Name]",
  },
  {
    icon: Plane,
    title: "Travel Insurance",
    description: "Travel with peace of mind. Get covered for trip cancellations, medical emergencies, and more.",
    emailSubject: "Inquiry about Travel Insurance",
    emailBody: "Dear MSA Bank,\n\nI am interested in your Travel Insurance products. Please provide me with more details.\n\nThank you,\n[Your Name]",
  },
];

export default function InsurancePage() {
  const supportEmail = "support@msabank.example.com";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Insurance Products</h1>
        <p className="text-muted-foreground">
          Secure your future with our range of insurance policies.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {insuranceProducts.map((product, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0">
              <div className="p-3 rounded-full bg-primary/10">
                <product.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <CardTitle>{product.title}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="mt-auto">
               <Button asChild className="w-full">
                 <Link href={`mailto:${supportEmail}?subject=${encodeURIComponent(product.emailSubject)}&body=${encodeURIComponent(product.emailBody)}`}>
                   Inquire Now
                   <ArrowRight className="ml-2 h-4 w-4" />
                 </Link>
               </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
