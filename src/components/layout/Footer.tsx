import Link from "next/link";
import { Moon } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border/50 bg-background pt-16 pb-8">
      <div className="container px-4 md:px-8 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Moon className="h-6 w-6 text-primary" />
              <span className="font-heading font-bold text-xl tracking-wide text-foreground">
                Mystic Journeys
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Guiding you through life's cosmic waves with clarity, healing, and spiritual insight.
            </p>
            <div className="flex space-x-4 text-sm font-medium">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Instagram
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Facebook
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Twitter
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/services/tarot-reading" className="hover:text-primary transition-colors">Tarot Readings</Link></li>
              <li><Link href="/services/vedic-astrology" className="hover:text-primary transition-colors">Vedic Astrology</Link></li>
              <li><Link href="/services/energy-healing" className="hover:text-primary transition-colors">Energy Healing</Link></li>
              <li><Link href="/services/akashic-records" className="hover:text-primary transition-colors">Akashic Records</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">All Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Spiritual Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/refunds" className="hover:text-primary transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Mystic Journeys. All rights reserved.</p>
          <p>
            Disclaimer: Our services are for spiritual guidance and entertainment purposes only. 
            They do not replace professional medical or legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
