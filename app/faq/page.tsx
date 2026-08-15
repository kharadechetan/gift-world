import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

export default function FAQPage() {
  return (
    <div className="bg-[#F7F3EE] min-h-screen py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll direction="up">
          <h1 className="font-heading text-4xl md:text-5xl mb-8">Frequently Asked Questions</h1>
          <div className="space-y-8">
            <div>
              <h3 className="font-medium text-lg mb-2 text-[#241F1B]">How long does shipping take?</h3>
              <p className="text-[#7C8265]">In-stock items typically ship within 3-5 business days. Custom or made-to-order pieces require 6-8 weeks for production before shipping.</p>
            </div>
            <div>
              <h3 className="font-medium text-lg mb-2 text-[#241F1B]">Do you offer white glove delivery?</h3>
              <p className="text-[#7C8265]">Yes, we offer white glove delivery on all large furniture items. Our team will deliver the piece to your room of choice, assemble it if required, and remove all packaging materials.</p>
            </div>
            <div>
              <h3 className="font-medium text-lg mb-2 text-[#241F1B]">Can I return my furniture?</h3>
              <p className="text-[#7C8265]">We accept returns within 14 days of delivery for in-stock items. Custom orders are final sale and cannot be returned. Please refer to our Shipping & Returns page for full details.</p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
