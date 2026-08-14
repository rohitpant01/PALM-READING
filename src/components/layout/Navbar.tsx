import Link from "next/link";
import { Menu, Moon, Sparkles, User as UserIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { createClient } from "@/lib/supabase/server";

import { CartIcon } from "@/components/layout/CartIcon";

export async function Navbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Check if the logged-in user is an admin
  let isAdmin = false;
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('user_role')
      .eq('id', user.id)
      .single();
    isAdmin = profile?.user_role === 'admin';
  }

  const dashboardHref = isAdmin ? '/admin' : '/dashboard';
  const dashboardLabel = isAdmin ? 'Admin Panel' : 'Dashboard';

  const routes = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/crystals", label: "Crystals" },
    { href: "/reviews", label: "Reviews" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center space-x-2">
          <Moon className="h-6 w-6 text-primary" />
          <span className="font-heading font-bold text-xl tracking-wide hidden sm:inline-block text-foreground">
            Mystic Journeys
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="transition-colors hover:text-primary text-foreground/80"
            >
              {route.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center space-x-4">
          <CartIcon />
          <div className="hidden md:flex space-x-2 items-center">
            {user ? (
              <Link href={dashboardHref} className={buttonVariants({ variant: "ghost", className: "text-foreground hover:text-primary hover:bg-primary/10" })}>
                <UserIcon className="mr-2 h-4 w-4" />
                {dashboardLabel}
              </Link>
            ) : (
              <Link href="/login" className={buttonVariants({ variant: "ghost", className: "text-foreground hover:text-primary hover:bg-primary/10" })}>
                Login
              </Link>
            )}
            
            <Link href="/services" className={buttonVariants({ className: "bg-primary text-primary-foreground hover:bg-primary/90" })}>
              Book a Reading
            </Link>
          </div>
          
          {/* Mobile Nav */}
          <Sheet>
            <SheetTrigger
              className="px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden flex items-center justify-center p-2"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-border">
              <div className="flex flex-col space-y-6 mt-6">
                <Link href="/" className="flex items-center space-x-2">
                  <Moon className="h-6 w-6 text-primary" />
                  <span className="font-heading font-bold text-xl">Mystic Journeys</span>
                </Link>
                <div className="flex flex-col space-y-3">
                  {routes.map((route) => (
                    <Link
                      key={route.href}
                      href={route.href}
                      className="text-lg font-medium text-foreground/80 hover:text-primary"
                    >
                      {route.label}
                    </Link>
                  ))}
                  {user ? (
                    <Link
                      href={dashboardHref}
                      className="text-lg font-medium text-amber-500 hover:text-amber-400"
                    >
                      {dashboardLabel}
                    </Link>
                  ) : (
                    <Link
                      href="/login"
                      className="text-lg font-medium text-foreground/80 hover:text-primary"
                    >
                      Login
                    </Link>
                  )}
                </div>
                <div className="flex flex-col space-y-3 pt-6 border-t border-border">
                  <Link href="/services" className={buttonVariants({ className: "w-full bg-primary text-primary-foreground" })}>
                    Book a Reading
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
