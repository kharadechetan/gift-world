import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

export default function PrivacyPage() {
  return (
    <div className="bg-[#F7F3EE] min-h-screen py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll direction="up">
          <h1 className="font-heading text-4xl md:text-5xl mb-8">Privacy Policy</h1>
          <div className="prose prose-stone max-w-none text-[#7C8265]">
            <p className="mb-4"><strong>Effective Date:</strong> August 15, 2026</p>
            <p className="mb-6">At Nova & Oak, we respect your privacy and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, and safeguard the data you provide to us when using our website.</p>
            
            <h2 className="font-heading text-2xl text-[#241F1B] mt-8 mb-4">Information We Collect</h2>
            <p className="mb-4">We collect information you provide directly to us, such as when you create an account, make a purchase, sign up for our newsletter, or contact customer support. This may include your name, email address, shipping address, and payment information.</p>
            
            <h2 className="font-heading text-2xl text-[#241F1B] mt-8 mb-4">How We Use Your Information</h2>
            <p className="mb-4">We use the information we collect to process your orders, communicate with you about your purchases, provide customer support, and send you promotional offers if you have opted in to receive them. We do not sell your personal information to third parties.</p>
            
            <h2 className="font-heading text-2xl text-[#241F1B] mt-8 mb-4">Security</h2>
            <p>We implement industry-standard security measures to protect your personal information during transmission and storage. However, please be aware that no method of transmission over the internet or electronic storage is 100% secure.</p>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
