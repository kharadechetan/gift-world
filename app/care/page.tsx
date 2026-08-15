import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

export default function CarePage() {
  return (
    <div className="bg-[#F7F3EE] min-h-screen py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll direction="up">
          <h1 className="font-heading text-4xl md:text-5xl mb-8">Care Instructions</h1>
          <div className="prose prose-stone max-w-none text-[#7C8265]">
            <p className="mb-6">Our furniture is designed to last generations. With proper care, your Nova & Oak pieces will develop a beautiful patina over time.</p>
            
            <h2 className="font-heading text-2xl text-[#241F1B] mt-8 mb-4">Solid Wood</h2>
            <p className="mb-4">Dust regularly with a soft, dry cloth. Avoid using harsh chemical cleaners, as they may damage the natural finish. For spills, wipe immediately with a slightly damp cloth and dry thoroughly.</p>
            <p className="mb-6">Keep wood furniture away from direct heat sources and prolonged direct sunlight, which can cause fading or warping.</p>
            
            <h2 className="font-heading text-2xl text-[#241F1B] mt-8 mb-4">Upholstery</h2>
            <p className="mb-4">Vacuum regularly using an upholstery attachment to remove dust and dirt. For minor spills, blot immediately with a clean, absorbent cloth—do not rub.</p>
            <p>For thorough cleaning or tough stains, we recommend consulting a professional upholstery cleaning service.</p>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
