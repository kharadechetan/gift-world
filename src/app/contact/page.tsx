"use client";

import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-6xl">
      <div className="text-center mb-16">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Have a question about an order, need gifting advice, or want to partner with us? We'd love to hear from you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Contact Form */}
        <div className="bg-card border rounded-3xl p-8 shadow-sm">
          <h2 className="font-heading text-2xl font-bold mb-6">Send us a message</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">First Name</label>
                <Input placeholder="John" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Last Name</label>
                <Input placeholder="Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <Input type="email" placeholder="john@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input placeholder="How can we help you?" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <textarea 
                className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Write your message here..."
              ></textarea>
            </div>
            <Button size="lg" className="w-full rounded-xl gap-2">
              Send Message <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>

        {/* Contact Info & Map */}
        <div className="flex flex-col gap-10">
          <div>
            <h2 className="font-heading text-2xl font-bold mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Our Store</h4>
                  <p className="text-muted-foreground">123 Gifting Lane, Celebration City, CC 400001, India</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Phone</h4>
                  <p className="text-muted-foreground">+91 98765 43210 (Mon-Sat, 9am - 7pm)</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Email</h4>
                  <p className="text-muted-foreground">hello@giftworld.com (We reply within 24hrs)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-64 w-full rounded-3xl overflow-hidden border bg-muted">
            <img 
              src="https://picsum.photos/seed/map/800/400" 
              alt="Store Map Location" 
              className="object-cover w-full h-full grayscale opacity-80 mix-blend-multiply" 
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-background px-4 py-2 rounded-full border shadow-sm font-bold flex items-center gap-2">
                <MapPin className="text-primary h-4 w-4" /> View on Google Maps
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
