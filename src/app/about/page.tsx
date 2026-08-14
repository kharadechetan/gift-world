import Image from "next/image";
import { Gift, Heart, Users, Shield } from "lucide-react";

export default function AboutPage() {
  const team = [
    { name: "Priya Sharma", role: "Founder & CEO", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Rahul Verma", role: "Head of Curation", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Ananya Patel", role: "Design Director", avatar: "https://i.pravatar.cc/150?img=9" },
    { name: "Vikram Singh", role: "Customer Experience", avatar: "https://i.pravatar.cc/150?img=12" },
  ];

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="bg-primary/5 py-20 text-center px-4 border-b">
        <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">Our Story</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          We believe that every gift tells a story. Since 2020, we've been on a mission to help people celebrate life's most precious moments with the perfect presents.
        </p>
      </section>

      {/* Mission */}
      <section className="container mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
          <Image src="https://picsum.photos/seed/about-img/800/600" alt="Gift World Team" fill className="object-cover" />
        </div>
        <div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">More Than Just a Store</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Gift World started in a small workshop with a simple idea: gifting should be joyful, not stressful. We noticed how difficult it was to find unique, high-quality gifts that genuinely express love and appreciation.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Today, we partner with artisan creators and premium brands across the globe to curate collections that stand out. Every item in our store is handpicked for its quality, beauty, and ability to make someone smile.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="flex gap-4 items-start">
              <div className="bg-primary/10 p-3 rounded-xl text-primary mt-1">
                <Heart className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Curated with Love</h4>
                <p className="text-sm text-muted-foreground">Every product meets our strict quality standards.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-primary/10 p-3 rounded-xl text-primary mt-1">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Guaranteed Smiles</h4>
                <p className="text-sm text-muted-foreground">100% satisfaction guarantee on all orders.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Meet the Team</h2>
        <p className="text-muted-foreground mb-12 max-w-xl mx-auto">
          The passionate people working behind the scenes to make your gifting experience magical.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="group">
              <div className="relative h-64 w-full rounded-3xl overflow-hidden mb-4 border bg-muted">
                <Image src={member.avatar} alt={member.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <h3 className="font-bold text-xl mb-1">{member.name}</h3>
              <p className="text-primary font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
