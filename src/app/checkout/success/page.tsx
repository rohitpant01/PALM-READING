import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

interface CheckoutSuccessPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CheckoutSuccessPage(props: CheckoutSuccessPageProps) {
  const searchParams = await props.searchParams;
  const orderNumber = searchParams.order as string;

  return (
    <div className="container max-w-2xl py-24 px-4 md:px-8 text-center">
      <div className="flex justify-center mb-6">
        <div className="rounded-full bg-green-500/10 p-4">
          <CheckCircle2 className="h-16 w-16 text-green-500" />
        </div>
      </div>
      
      <h1 className="text-4xl font-heading font-bold mb-4">Booking Confirmed!</h1>
      
      <p className="text-xl text-muted-foreground mb-2">
        Thank you for choosing Mystic Journeys.
      </p>
      
      {orderNumber && (
        <p className="text-md text-muted-foreground mb-8">
          Your order number is <span className="font-mono text-foreground font-medium">{orderNumber}</span>
        </p>
      )}

      <div className="p-6 rounded-xl bg-card border border-border/50 text-left mb-8">
        <h3 className="font-heading font-semibold text-lg mb-2">What happens next?</h3>
        <ul className="space-y-3 text-muted-foreground">
          <li className="flex gap-2">
            <span className="text-primary">•</span>
            You will receive an email confirmation shortly with all the details of your booking.
          </li>
          <li className="flex gap-2">
            <span className="text-primary">•</span>
            If you booked a live session (Audio Call or In-Person), the meeting link or location details are in the email.
          </li>
          <li className="flex gap-2">
            <span className="text-primary">•</span>
            If you requested a Numerology report, it will be emailed to you within 24-48 hours.
          </li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/services" className={buttonVariants({ variant: "outline", size: "lg", className: "h-12" })}>
          Browse More Services
        </Link>
        <Link href="/" className={buttonVariants({ size: "lg", className: "h-12 bg-primary text-primary-foreground" })}>
          Return Home
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
