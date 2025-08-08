import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";

const faqs = [
  {
    question: "How can I reset my net banking password?",
    answer:
      "You can reset your password by clicking on the 'Forgot Password' link on the login page. You will need to verify your identity using your registered mobile number and debit card details.",
  },
  {
    question: "What are the charges for a new cheque book?",
    answer:
      "The first cheque book of the financial year is free. Subsequent cheque books may incur a nominal fee. Please refer to our schedule of charges for detailed information.",
  },
  {
    question: "How long does it take to receive a new ATM card?",
    answer:
      "A new ATM card is typically delivered to your registered address within 7-10 working days after your request has been processed.",
  },
  {
    question: "What should I do if a transaction has failed but my account is debited?",
    answer:
      "In most cases, the debited amount for a failed transaction is automatically reversed within 24-48 hours. If it is not, please contact our support team with the transaction details.",
  },
];

export default function HelpPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Help & Support</h1>
        <p className="text-muted-foreground">
          Find answers to common questions and ways to contact us.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>
                Here are some of the most common questions we get.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Contact Us</CardTitle>
              <CardDescription>
                Need more help? Get in touch with us.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 flex-shrink-0 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">24/7 Helpline</h3>
                  <p className="text-muted-foreground">1800 123 4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 flex-shrink-0 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Support Email</h3>
                  <p className="text-muted-foreground">support@msabank.example.com</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
