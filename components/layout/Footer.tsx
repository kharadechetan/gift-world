import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#F7F3EE] border-t border-[#EADDCD] pt-16 pb-8 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="col-span-1 md:col-span-2">
          <h3 className="font-heading text-xl font-semibold mb-6">NOVA & OAK</h3>
          <p className="text-sm text-[#7C8265] max-w-sm mb-6">
            Curated furniture for the modern home. Combining quiet luxury with sustainable craftsmanship.
          </p>
          <div className="flex gap-4 text-sm font-medium">
            <a href="#" className="hover:text-[#B5652D] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#B5652D] transition-colors">Facebook</a>
            <a href="#" className="hover:text-[#B5652D] transition-colors">Twitter</a>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Shop</h4>
          <ul className="space-y-3 text-sm text-[#7C8265]">
            <li><Link href="/shop?category=living" className="hover:text-[#B5652D] transition-colors">Living Room</Link></li>
            <li><Link href="/shop?category=bedroom" className="hover:text-[#B5652D] transition-colors">Bedroom</Link></li>
            <li><Link href="/shop?category=dining" className="hover:text-[#B5652D] transition-colors">Dining</Link></li>
            <li><Link href="/shop?category=outdoor" className="hover:text-[#B5652D] transition-colors">Outdoor</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Support</h4>
          <ul className="space-y-3 text-sm text-[#7C8265]">
            <li><Link href="/contact" className="hover:text-[#B5652D] transition-colors">Contact Us</Link></li>
            <li><Link href="/faq" className="hover:text-[#B5652D] transition-colors">FAQ</Link></li>
            <li><Link href="/shipping" className="hover:text-[#B5652D] transition-colors">Shipping & Returns</Link></li>
            <li><Link href="/care" className="hover:text-[#B5652D] transition-colors">Care Instructions</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#EADDCD] flex flex-col md:flex-row justify-between items-center text-xs text-[#7C8265]">
        <p>&copy; {new Date().getFullYear()} Nova & Oak. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-[#B5652D]">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[#B5652D]">Terms of Service</Link>
        </div>
      </div>
      
      {/* Background Watermark */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center pointer-events-none opacity-[0.03] select-none overflow-hidden h-40">
        <span className="font-heading text-[15rem] leading-none whitespace-nowrap text-center translate-y-12">
          NOVA & OAK
        </span>
      </div>
    </footer>
  );
}
