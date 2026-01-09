import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | BlingIce - Premium B2B Gold Trading",
  description: "Explore our comprehensive B2B gold trading services including wholesale supply, custom orders, recurring contracts, consultation, and secure logistics.",
};

const services = [
  {
    title: "Wholesale Gold Supply",
    description: "Access bulk quantities of gold bars and ingots sourced directly from Dubai and Hong Kong markets at competitive wholesale prices.",
    features: [
      "Bulk gold bars (1g to 1kg)",
      "Gold ingots and bullion",
      "Competitive wholesale pricing",
      "Volume-based discounts",
      "Consistent supply chain",
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    title: "Custom Orders",
    description: "Tailored gold products to meet your specific requirements. We work with you to source gold in the exact specifications you need.",
    features: [
      "Custom weight specifications",
      "Specific purity grades (24K, 22K, 18K)",
      "Branded products available",
      "Flexible order quantities",
      "Personalized service",
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: "Recurring Contracts",
    description: "Establish long-term supply agreements with preferential pricing and guaranteed availability. Ideal for businesses with consistent gold needs.",
    features: [
      "Fixed pricing agreements",
      "Guaranteed supply allocation",
      "Priority fulfillment",
      "Flexible payment terms",
      "Dedicated account manager",
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Market Consultation",
    description: "Leverage our expertise with comprehensive market insights and procurement advice to make informed purchasing decisions.",
    features: [
      "Market trend analysis",
      "Price forecasting insights",
      "Sourcing strategy advice",
      "Risk assessment",
      "Industry updates",
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Secure Logistics",
    description: "End-to-end insured shipping and handling with real-time tracking. Your gold is protected every step of the way.",
    features: [
      "Fully insured shipments",
      "Real-time tracking",
      "Secure packaging",
      "Customs clearance support",
      "Multiple delivery options",
    ],
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-black py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
              Our <span className="text-gold">Services</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Comprehensive B2B gold trading solutions tailored to meet the diverse needs
              of wholesalers, jewelers, and manufacturers across the United States.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="text-gold mb-4">{service.icon}</div>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-black">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-gray-100 p-12 rounded-lg ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="text-gold opacity-20">{service.icon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
              How It <span className="text-gold">Works</span>
            </h2>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
              Our streamlined process ensures a smooth experience from inquiry to delivery
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Inquiry", desc: "Submit your requirements through our contact form" },
              { step: "02", title: "Consultation", desc: "Our team reviews and discusses your needs" },
              { step: "03", title: "Quote", desc: "Receive a detailed quote with pricing and terms" },
              { step: "04", title: "Delivery", desc: "Secure, insured delivery to your location" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-gold mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
            Ready to <span className="text-gold">Get Started</span>?
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Contact us today to discuss your gold trading requirements and receive a personalized quote.
          </p>
          <Link href="/contact" className="btn-primary inline-block mt-8">
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
