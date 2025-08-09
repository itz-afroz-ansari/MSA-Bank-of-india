import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookUser, Contact, CreditCard, ArrowRight, HandCoins, PiggyBank } from "lucide-react";
import Link from 'next/link';

const services = [
  {
    icon: BookUser,
    title: "Request New Cheque Book",
    description: "Get a new cheque book delivered to your registered address.",
    emailSubject: "Request for New Cheque Book",
    emailBody: "Dear MSA Bank,\n\nPlease issue a new cheque book for my account [Your Account Number].\n\nThank you,\n[Your Name]",
  },
  {
    icon: Contact,
    title: "Apply for a Passbook",
    description: "Request a physical passbook to keep track of your transactions.",
    emailSubject: "Request for Passbook",
    emailBody: "Dear MSA Bank,\n\nPlease issue a passbook for my account [Your Account Number].\n\nThank you,\n[Your Name]",
  },
  {
    icon: CreditCard,
    title: "Request New ATM/Debit Card",
    description: "If your card is lost, stolen, or damaged, request a new one here.",
    emailSubject: "Request for New ATM/Debit Card",
    emailBody: "Dear MSA Bank,\n\nPlease issue a new ATM/Debit card for my account [Your Account Number].\nReason for request: [e.g., Lost, Damaged, Stolen]\n\nThank you,\n[Your Name]",
  },
  {
    icon: CreditCard,
    title: "Apply for a Credit Card",
    description: "Get a new credit card with exciting offers and rewards.",
    emailSubject: "Application for a New Credit Card",
    emailBody: "Dear MSA Bank,\n\nI would like to apply for a new credit card. Please let me know the further process and documents required.\n\nThank you,\n[Your Name]",
  },
  {
    icon: HandCoins,
    title: "Apply for a Loan",
    description: "Get quick approval on personal, home, or vehicle loans.",
    emailSubject: "Application for a Loan",
    emailBody: "Dear MSA Bank,\n\nI would like to apply for a [Personal/Home/Vehicle] loan. Please let me know the further process and documents required.\n\nThank you,\n[Your Name]",
  },
  {
    icon: PiggyBank,
    title: "Open a Fixed Deposit",
    description: "Grow your savings with attractive interest rates on FDs.",
    emailSubject: "Request to Open a Fixed Deposit",
    emailBody: "Dear MSA Bank,\n\nI am interested in opening a Fixed Deposit account. Please provide me with the current interest rates and the application process.\n\nThank you,\n[Your Name]",
  },
];

export default function ServicesPage() {
  const supportEmail = "support@msabank.example.com";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Service Requests</h1>
        <p className="text-muted-foreground">
          Request new bank items and services. These will open in your default email app.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0">
              <div className="p-3 rounded-full bg-primary/10">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="mt-auto">
               <Button asChild className="w-full">
                 <Link href={`mailto:${supportEmail}?subject=${encodeURIComponent(service.emailSubject)}&body=${encodeURIComponent(service.emailBody)}`}>
                   Create Request Email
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
