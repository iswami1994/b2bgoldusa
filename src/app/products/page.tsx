import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products | BlingIce - Premium B2B Gold Trading",
  description: "Explore our range of certified gold products including gold bars, ingots, and bullion in various weights and purity grades from Dubai and Hong Kong.",
};

const products = [
  {
    category: "Gold Bars",
    description: "Premium gold bars available in various weights, sourced from certified refineries in Dubai and Hong Kong.",
    items: [
      { name: "1 Gram Gold Bar", purity: "24K (999.9)", certification: "Assay Certified" },
      { name: "5 Gram Gold Bar", purity: "24K (999.9)", certification: "Assay Certified" },
      { name: "10 Gram Gold Bar", purity: "24K (999.9)", certification: "Assay Certified" },
      { name: "1 Oz Gold Bar", purity: "24K (999.9)", certification: "Assay Certified" },
      { name: "100 Gram Gold Bar", purity: "24K (999.9)", certification: "Assay Certified" },
      { name: "1 Kg Gold Bar", purity: "24K (999.9)", certification: "Assay Certified" },
    ],
  },
  {
    category: "Gold Ingots",
    description: "Cast gold ingots ideal for manufacturing and industrial applications.",
    items: [
      { name: "Small Ingot (100g)", purity: "24K (999.9)", certification: "Refinery Certified" },
      { name: "Standard Ingot (1kg)", purity: "24K (999.9)", certification: "Refinery Certified" },
      { name: "Large Ingot (12.5kg)", purity: "24K (999.9)", certification: "Refinery Certified" },
    ],
  },
  {
    category: "Jewelry-Grade Gold",
    description: "Gold products specifically prepared for jewelry manufacturing with various purity options.",
    items: [
      { name: "22K Gold (916)", purity: "22K (916)", certification: "Hallmarked" },
      { name: "18K Gold (750)", purity: "18K (750)", certification: "Hallmarked" },
      { name: "14K Gold (585)", purity: "14K (585)", certification: "Hallmarked" },
    ],
  },
];

const purityGrades = [
  { grade: "24K (999.9)", description: "Pure gold, 99.99% fineness - ideal for investment and high-end applications" },
  { grade: "22K (916)", description: "91.6% gold content - perfect for traditional jewelry manufacturing" },
  { grade: "18K (750)", description: "75% gold content - popular for contemporary jewelry designs" },
  { grade: "14K (585)", description: "58.5% gold content - durable option for everyday jewelry" },
];

export default function ProductsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-black py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
              Our <span className="text-gold">Products</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Premium certified gold products sourced from the world&apos;s leading markets.
              All products come with full documentation and assay certification.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            {products.map((category, index) => (
              <div key={index}>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-black mb-4">
                  {category.category}
                </h2>
                <p className="text-gray-600 mb-8 max-w-2xl">{category.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-6 border border-gray-200 rounded-lg hover:border-gold transition-colors duration-300"
                    >
                      <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center mb-4">
                        <svg className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm12 2H4v8h12V6z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-black">{item.name}</h3>
                      <div className="mt-3 space-y-1">
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Purity:</span> {item.purity}
                        </p>
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Certification:</span> {item.certification}
                        </p>
                      </div>
                      <p className="mt-4 text-gold text-sm font-medium">
                        Price available upon inquiry
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purity Guide */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
              Purity <span className="text-gold">Guide</span>
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Understanding gold purity grades to choose the right product for your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {purityGrades.map((item, index) => (
              <div key={index} className="p-6 bg-white rounded-lg border border-gray-200">
                <h3 className="text-xl font-semibold text-gold">{item.grade}</h3>
                <p className="mt-2 text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
                Certification & <span className="text-gold">Assay</span>
              </h2>
              <p className="mt-4 text-gray-300 leading-relaxed">
                Every gold product from BlingIce comes with comprehensive documentation
                ensuring authenticity and quality. Our certification includes:
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Assay certificate from certified refineries",
                  "Weight and purity verification",
                  "Serial number registration",
                  "Origin documentation",
                  "Chain of custody records",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-900 p-8 rounded-lg">
              <div className="text-center">
                <svg className="w-16 h-16 text-gold mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                <h3 className="text-xl font-semibold text-white">100% Certified</h3>
                <p className="text-gray-400 mt-2 text-sm">
                  All products verified and certified
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
            Request <span className="text-gold">Pricing</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Contact us for current pricing, availability, and to discuss your specific requirements.
            We offer competitive wholesale rates for bulk orders.
          </p>
          <Link href="/contact" className="btn-primary inline-block mt-8">
            Get a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
