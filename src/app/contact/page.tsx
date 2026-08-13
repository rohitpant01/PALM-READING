import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = {
  title: "Contact Us | Mystic Journeys",
  description: "Get in touch with the Mystic Journeys team.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24">
      <div className="container px-4 md:px-8 mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <h1 className="font-heading text-4xl md:text-6xl font-bold">Get in Touch</h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl">
            Have a question about a reading or need help with a booking? We're here to assist you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form Placeholder */}
          <div className="bg-card border border-border/50 p-8 rounded-2xl">
            <h2 className="text-2xl font-heading font-semibold mb-6">Send a Message</h2>
            <form className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Name</label>
                <input 
                  type="text" 
                  className="w-full h-11 px-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  placeholder="Your Name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <input 
                  type="email" 
                  className="w-full h-11 px-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  placeholder="your@email.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Message</label>
                <textarea 
                  className="w-full min-h-[120px] p-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary resize-y"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="button" 
                className="w-full h-11 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors mt-4"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold mb-1">Email Us</h3>
                <p className="text-muted-foreground mb-2">For general inquiries and support.</p>
                <a href="mailto:support@mysticjourneys.com" className="text-primary hover:underline">
                  support@mysticjourneys.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold mb-1">Call Us</h3>
                <p className="text-muted-foreground mb-2">Mon-Fri from 9am to 6pm IST.</p>
                <a href="tel:+919876543210" className="text-primary hover:underline">
                  +91 98765 43210
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold mb-1">Office</h3>
                <p className="text-muted-foreground">
                  Mystic Journeys<br />
                  123 Spiritual Lane, Wellness Hub<br />
                  New Delhi, 110001, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
