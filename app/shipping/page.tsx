import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

export default function ShippingPage() {
  return (
    <div className="bg-[#F7F3EE] min-h-screen py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll direction="up">
          <h1 className="font-heading text-4xl md:text-5xl mb-8">Shipping & Returns</h1>
          <div className="prose prose-stone max-w-none text-[#7C8265]">
            <p className="mb-6">At Nova & Oak, we ensure every piece reaches your home safely and securely.</p>
            <h2 className="font-heading text-2xl text-[#241F1B] mt-8 mb-4">Shipping Options</h2>
            <p className="mb-4"><strong>Standard Delivery:</strong> Small items and decor are shipped via standard ground service and typically arrive within 3-7 business days.</p>
            <p className="mb-6"><strong>White Glove Delivery:</strong> Large furniture items require specialized handling. Our white glove delivery partners will carefully place the items in your room of choice, provide full assembly, and remove all packaging.</p>
            
            <h2 className="font-heading text-2xl text-[#241F1B] mt-8 mb-4">Returns Policy</h2>
            <p className="mb-4">We stand behind the quality of our craftsmanship. If you are not completely satisfied with your purchase, you may return eligible items within 14 days of receipt for a refund or exchange, subject to a 15% restocking fee.</p>
            <p>Please note that all custom-made and made-to-order items are final sale and cannot be returned or cancelled once production has begun.</p>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
