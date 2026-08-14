import Link from "next/link";
import { Mail, MapPin, Phone, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-muted pt-16 pb-8 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Gift className="h-6 w-6 text-primary" />
              <span className="font-heading font-bold text-xl tracking-tight">GIFT WORLD</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Curating the world's most thoughtful gifts for the people you care about most. Make every moment special.
            </p>
            <div className="flex gap-4">
              <Button variant="outline" size="icon" className="rounded-full">
                <span className="font-bold text-sm">fb</span>
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <span className="font-bold text-sm">tw</span>
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <span className="font-bold text-sm">ig</span>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/shop" className="hover:text-primary transition-colors">Shop All</Link></li>
              <li><Link href="/categories" className="hover:text-primary transition-colors">Categories</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Track Order</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Categories</h3>
            <ul className="space-y-3">
              <li><Link href="/categories" className="text-muted-foreground hover:text-primary text-sm transition-colors">Birthday Gifts</Link></li>
              <li><Link href="/categories" className="text-muted-foreground hover:text-primary text-sm transition-colors">Anniversary</Link></li>
              <li><Link href="/categories" className="text-muted-foreground hover:text-primary text-sm transition-colors">Wedding</Link></li>
              <li><Link href="/categories" className="text-muted-foreground hover:text-primary text-sm transition-colors">Corporate Gifting</Link></li>
              <li><Link href="/categories" className="text-muted-foreground hover:text-primary text-sm transition-colors">Personalized Gifts</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">123 Gifting Lane, Celebration City, CC 400001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-muted-foreground text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-muted-foreground text-sm">hello@giftworld.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Gift World. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
