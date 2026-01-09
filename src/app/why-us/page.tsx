import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why Choose Us | BlingIce - Premium B2B Gold Trading",
  description: "Discover why BlingIce is the trusted choice for B2B gold trading. Learn about our competitive advantages, global sourcing, and commitment to excellence.",
};

const advantages = [
  {
    title: "Direct Market Access",
    description: "We maintain direct relationships with refineries and trading houses in Dubai and Hong Kong, eliminating middlemen and ensuring competitive pricing.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Competitive Pricing",
    description: "Our direct sourcing model and volume-based operations allow us to offer highly competitive wholesale prices to our B2B clients.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Quality Assurance",
    description: "Every product is verified, certified, and documented. We only source from LBMA-approved refineries and trusted suppliers.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: "Secure Logistics",
    description: "Fully insured shipping with real-time tracking, secure packaging, and customs clearance support for worry-free delivery.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "Industry Expertise",
    description: "Our team brings decades of combined experience in precious metals trading, ensuring expert guidance at every step.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "Flexible Terms",
    description: "We offer customizable payment terms, recurring contracts, and tailored solutions to meet your specific business needs.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
];

const stats = [
  { value: "500+", label: "B2B Clients Served" },
  { value: "$100M+", label: "Annual Trading Volume" },
  { value: "99.9%", label: "Customer Satisfaction" },
  { value: "24/7", label: "Support Availability" },
];

export default function WhyUsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-black py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
              Why Choose <span className="text-gold">BlingIce</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Discover the BlingIce advantage. We combine global market access, competitive
              pricing, and exceptional service to deliver unmatched value to our B2B partners.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gold py-12">
        <div className="container-custom px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-black">{stat.value}</p>
                <p className="text-sm text-black/70 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
              The BlingIce <span className="text-gold">Advantage</span>
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              What sets us apart in the B2B gold trading industry
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="p-6 border border-gray-200 rounded-lg hover:border-gold transition-colors duration-300"
              >
                <div className="text-gold mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-semibold text-black mb-3">{advantage.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
              BlingIce vs <span className="text-gold">Traditional Suppliers</span>
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="font-semibold text-gray-600 p-4">Feature</div>
              <div className="font-semibold text-gold p-4 text-center bg-gold/10 rounded-t-lg">BlingIce</div>
              <div className="font-semibold text-gray-600 p-4 text-center">Traditional</div>

              {[
                { feature: "Direct Market Access", blingice: true, traditional: false },
                { feature: "Transparent Pricing", blingice: true, traditional: false },
                { feature: "Full Certification", blingice: true, traditional: "Varies" },
                { feature: "Dedicated Support", blingice: true, traditional: false },
                { feature: "Flexible Terms", blingice: true, traditional: false },
                { feature: "Real-time Tracking", blingice: true, traditional: false },
                { feature: "Volume Discounts", blingice: true, traditional: "Limited" },
              ].map((row, index) => (
                <>
                  <div key={`feature-${index}`} className="p-4 border-t border-gray-200">{row.feature}</div>
                  <div key={`bling-${index}`} className="p-4 border-t border-gray-200 text-center bg-gold/5">
                    {row.blingice === true ? (
                      <svg className="w-5 h-5 text-green-500 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : row.blingice}
                  </div>
                  <div key={`trad-${index}`} className="p-4 border-t border-gray-200 text-center">
                    {row.traditional === true ? (
                      <svg className="w-5 h-5 text-green-500 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : row.traditional === false ? (
                      <svg className="w-5 h-5 text-red-500 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <span className="text-gray-500">{row.traditional}</span>
                    )}
                  </div>
                </>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Placeholder */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
              What Our <span className="text-gold">Clients Say</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "BlingIce has transformed our gold sourcing operations. Their direct market access and competitive pricing have significantly improved our margins.",
                author: "Gold Wholesale Co.",
                role: "Wholesale Distributor",
              },
              {
                quote: "The level of service and transparency we receive from BlingIce is unmatched. They truly understand the needs of jewelry manufacturers.",
                author: "Artisan Jewelry Inc.",
                role: "Jewelry Manufacturer",
              },
              {
                quote: "Reliable, professional, and always delivering on their promises. BlingIce is our go-to partner for all gold procurement needs.",
                author: "Premium Metals LLC",
                role: "Precious Metals Trader",
              },
            ].map((testimonial, index) => (
              <div key={index} className="p-6 border border-gray-800 rounded-lg">
                <svg className="w-8 h-8 text-gold mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-gray-300 leading-relaxed">{testimonial.quote}</p>
                <div className="mt-4 pt-4 border-t border-gray-800">
                  <p className="text-white font-semibold">{testimonial.author}</p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
            Experience the <span className="text-gold">Difference</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Join the growing list of businesses that trust BlingIce for their gold sourcing needs.
          </p>
          <Link href="/contact" className="btn-primary inline-block mt-8">
            Get Started Today
          </Link>
        </div>
      </section>
    </>
  );
}
