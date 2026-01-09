import Link from "next/link";
import Image from "next/image";

const features = [
  {
    title: "Dubai & Hong Kong Sourcing",
    description: "Direct access to the world's premier gold markets with competitive pricing and authentic certification.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Certified Quality",
    description: "Every product comes with full assay certification and documentation for complete transparency.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: "Secure Logistics",
    description: "Fully insured shipping and handling with real-time tracking for peace of mind.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "B2B Partnership",
    description: "Tailored solutions for wholesalers, jewelers, and manufacturers with flexible terms.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
];

const services = [
  {
    title: "Wholesale Gold Supply",
    description: "Bulk gold bars and ingots at competitive wholesale prices",
    href: "/services",
  },
  {
    title: "Custom Orders",
    description: "Tailored purity and weight specifications to meet your needs",
    href: "/services",
  },
  {
    title: "Recurring Contracts",
    description: "Long-term supply agreements with preferential pricing",
    href: "/services",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-black min-h-[80vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <Image
          src="/hero-gold.jpg"
          alt="Gold bar background"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40"></div>
        <div className="container-custom relative z-10 px-4 md:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
              Premium B2B Gold Trading
              <span className="block text-gold mt-2">Dubai & Hong Kong to USA</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed">
              Your trusted partner for wholesale gold sourcing. We specialize in connecting
              B2B buyers with premium gold from the world&apos;s leading markets.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary text-center">
                Request a Quote
              </Link>
              <Link href="/about" className="btn-secondary text-center">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
              Why Choose <span className="text-gold">BlingIce</span>
            </h2>
            <p className="mt-4 text-gray-600">
              We bring the best of Dubai and Hong Kong gold markets directly to your business
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-gold mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-black mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
              Our <span className="text-gold">Services</span>
            </h2>
            <p className="mt-4 text-gray-400">
              Comprehensive gold trading solutions for businesses of all sizes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className="group p-8 border border-gray-800 rounded-lg hover:border-gold transition-colors duration-300"
              >
                <h3 className="text-xl font-semibold text-white group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="mt-3 text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center text-gold text-sm font-medium">
                  Learn more
                  <svg
                    className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
                Trusted by <span className="text-gold">Industry Leaders</span>
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                With operations spanning Dubai, Hong Kong, and the USA, BlingIce has
                established itself as a reliable partner for B2B gold trading. Our commitment
                to quality, transparency, and customer service sets us apart.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Fully licensed and compliant operations",
                  "Anti-money laundering (AML) certified",
                  "Know Your Customer (KYC) compliant",
                  "Insured and secure logistics",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-gold flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-black p-8 rounded-lg">
              <div className="text-center">
                <p className="text-gold font-serif text-lg mb-4">Ready to get started?</p>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-6">
                  Let&apos;s Discuss Your Requirements
                </h3>
                <Link href="/contact" className="btn-primary">
                  Contact Us Today
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
