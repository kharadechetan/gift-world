"use client";

import { useState } from "react";
import Image from "next/image";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [activeField, setActiveField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! (Demo)");
  };

  return (
    <div className="bg-[#F7F3EE]">
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="font-heading text-5xl md:text-6xl mb-6">Get in Touch</h1>
            <p className="text-[#7C8265] text-lg">
              Whether you're looking for styling advice, need help with an order, or want to discuss a trade partnership, our team is here to assist.
            </p>
          </div>
        </RevealOnScroll>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left: Contact Form */}
          <div className="w-full lg:w-1/2">
            <RevealOnScroll direction="up" delay={0.1}>
              <h2 className="font-heading text-2xl mb-8">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="relative">
                  <label 
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${activeField === 'name' || formState.name ? '-top-5 text-xs text-[#B5652D]' : 'top-2 text-[#7C8265]'}`}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    onFocus={() => setActiveField('name')}
                    onBlur={() => setActiveField(null)}
                    className="w-full bg-transparent border-b border-[#EADDCD] py-2 outline-none focus:border-[#B5652D] transition-colors"
                    required
                  />
                </div>
                
                <div className="relative">
                  <label 
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${activeField === 'email' || formState.email ? '-top-5 text-xs text-[#B5652D]' : 'top-2 text-[#7C8265]'}`}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    onFocus={() => setActiveField('email')}
                    onBlur={() => setActiveField(null)}
                    className="w-full bg-transparent border-b border-[#EADDCD] py-2 outline-none focus:border-[#B5652D] transition-colors"
                    required
                  />
                </div>
                
                <div className="relative">
                  <label 
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${activeField === 'subject' || formState.subject ? '-top-5 text-xs text-[#B5652D]' : 'top-2 text-[#7C8265]'}`}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    onFocus={() => setActiveField('subject')}
                    onBlur={() => setActiveField(null)}
                    className="w-full bg-transparent border-b border-[#EADDCD] py-2 outline-none focus:border-[#B5652D] transition-colors"
                    required
                  />
                </div>

                <div className="relative pt-4">
                  <label 
                    className={`absolute left-0 transition-all duration-300 pointer-events-none ${activeField === 'message' || formState.message ? '-top-1 text-xs text-[#B5652D]' : 'top-6 text-[#7C8265]'}`}
                  >
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    onFocus={() => setActiveField('message')}
                    onBlur={() => setActiveField(null)}
                    rows={4}
                    className="w-full bg-transparent border-b border-[#EADDCD] py-2 outline-none focus:border-[#B5652D] transition-colors resize-none mt-2"
                    required
                  />
                </div>

                <Button type="submit" className="bg-[#241F1B] text-[#F7F3EE] hover:bg-[#B5652D] h-12 px-8 rounded-none tracking-wider uppercase text-sm font-medium">
                  Submit
                </Button>
              </form>
            </RevealOnScroll>
          </div>

          {/* Right: Showrooms & Info */}
          <div className="w-full lg:w-1/2">
            <RevealOnScroll direction="up" delay={0.2}>
              <div className="bg-[#EADDCD] p-8 md:p-12 rounded-md h-full flex flex-col justify-between">
                <div>
                  <h2 className="font-heading text-2xl mb-8">Our Flagship Showroom</h2>
                  <div className="relative w-full aspect-[2/1] rounded-sm overflow-hidden mb-8">
                    <Image
                      src="https://images.unsplash.com/photo-1574872224773-455c1102e1c9?q=80&w=1000&auto=format&fit=crop"
                      alt="Showroom Location"
                      fill
                      className="object-cover"
                    />
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                      <MapPin className="w-5 h-5 text-[#B5652D] shrink-0 mt-1" />
                      <div>
                        <h3 className="font-medium mb-1">Copenhagen, Denmark</h3>
                        <p className="text-[#7C8265] text-sm">Nyhavn 17, 1051 København K<br/>Denmark</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4 items-start">
                      <Clock className="w-5 h-5 text-[#B5652D] shrink-0 mt-1" />
                      <div>
                        <h3 className="font-medium mb-1">Opening Hours</h3>
                        <p className="text-[#7C8265] text-sm">Mon - Fri: 10:00 - 18:00<br/>Sat - Sun: 10:00 - 16:00</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4 items-start">
                      <Phone className="w-5 h-5 text-[#B5652D] shrink-0 mt-1" />
                      <div>
                        <h3 className="font-medium mb-1">Phone</h3>
                        <p className="text-[#7C8265] text-sm">+45 12 34 56 78</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4 items-start">
                      <Mail className="w-5 h-5 text-[#B5652D] shrink-0 mt-1" />
                      <div>
                        <h3 className="font-medium mb-1">Email</h3>
                        <p className="text-[#7C8265] text-sm">hello@novaandoak.com</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
