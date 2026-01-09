import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | BlingIce - Premium B2B Gold Trading",
  description: "Learn about BlingIce, a premium B2B gold trading company specializing in sourcing high-quality gold from Dubai and Hong Kong for the US market.",
};

const values = [
  {
    title: "Integrity",
    description: "We operate with complete transparency in every transaction, ensuring trust and reliability.",
  },
  {
    title: "Quality",
    description: "Every product we source meets the highest standards of purity and certification.",
  },
  {
    title: "Partnership",
    description: "We build long-term relationships with our clients, understanding their unique needs.",
  },
  {
    title: "Excellence",
    description: "We strive for excellence in service, logistics, and customer support.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-black py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
              About <span className="text-gold">BlingIce</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Your trusted partner in premium B2B gold trading, connecting the world&apos;s
              leading gold markets to businesses across the United States.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
                Our <span className="text-gold">Story</span>
              </h2>
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  BlingIce was founded with a singular vision: to bridge the gap between
                  the world&apos;s premier gold markets and American businesses seeking
                  quality, reliability, and competitive pricing.
                </p>
                <p>
                  With established operations in Dubai and Hong Kong—two of the world&apos;s
                  most significant gold trading hubs—we have built a network that enables
                  us to source the finest gold products for our clients.
                </p>
                <p>
                  Our team brings decades of combined experience in precious metals trading,
                  international logistics, and B2B commerce, ensuring that every transaction
                  meets the highest standards of professionalism and security.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 p-8 rounded-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4">
                  <p className="text-3xl font-bold text-gold">3</p>
                  <p className="text-sm text-gray-600 mt-1">Global Locations</p>
                </div>
                <div className="text-center p-4">
                  <p className="text-3xl font-bold text-gold">500+</p>
                  <p className="text-sm text-gray-600 mt-1">B2B Clients</p>
                </div>
                <div className="text-center p-4">
                  <p className="text-3xl font-bold text-gold">24/7</p>
                  <p className="text-sm text-gray-600 mt-1">Support</p>
                </div>
                <div className="text-center p-4">
                  <p className="text-3xl font-bold text-gold">100%</p>
                  <p className="text-sm text-gray-600 mt-1">Certified Gold</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
              Our <span className="text-gold">Mission</span>
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              To be the most trusted B2B gold trading partner for American businesses,
              delivering premium products from Dubai and Hong Kong with unmatched service,
              transparency, and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
              Our <span className="text-gold">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="p-6 border border-gray-200 rounded-lg">
                <h3 className="text-xl font-semibold text-black mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
              Global <span className="text-gold">Presence</span>
            </h2>
            <p className="mt-4 text-gray-400">
              Strategic locations in the world&apos;s leading gold markets
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { city: "Dubai, UAE", role: "Primary Sourcing Hub", desc: "Access to the Dubai Gold Souk and DMCC facilities" },
              { city: "Hong Kong", role: "Asian Operations", desc: "Gateway to Asian gold markets and refineries" },
              { city: "United States", role: "Distribution Center", desc: "Serving B2B clients across America" },
            ].map((location, index) => (
              <div key={index} className="p-6 border border-gray-800 rounded-lg text-center">
                <h3 className="text-xl font-semibold text-gold">{location.city}</h3>
                <p className="text-white mt-2">{location.role}</p>
                <p className="text-gray-400 text-sm mt-2">{location.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black text-center">
              Compliance & <span className="text-gold">Ethics</span>
            </h2>
            <div className="mt-8 space-y-4 text-gray-600 leading-relaxed">
              <p>
                At BlingIce, we are committed to the highest standards of ethical business
                practices and regulatory compliance. Our operations adhere to:
              </p>
              <ul className="space-y-3 mt-6">
                {[
                  "Anti-Money Laundering (AML) regulations",
                  "Know Your Customer (KYC) requirements",
                  "Responsible gold sourcing guidelines",
                  "International trade compliance standards",
                  "Data protection and privacy regulations",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
            Ready to <span className="text-gold">Partner</span> with Us?
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Join hundreds of satisfied B2B clients who trust BlingIce for their gold sourcing needs.
          </p>
          <Link href="/contact" className="btn-primary inline-block mt-8">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
