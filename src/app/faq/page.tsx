"use client";

import type { Metadata } from "next";
import Link from "next/link";
import { useState } from "react";

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "What is BlingIce?",
        a: "BlingIce is a premium B2B gold trading company specializing in sourcing high-quality gold from Dubai and Hong Kong markets for distribution to B2B gold buyers, jewelry creators, and wholesale purchasers in the United States.",
      },
      {
        q: "Who can purchase from BlingIce?",
        a: "We serve B2B clients including gold wholesalers, jewelry manufacturers, precious metals traders, refineries, and other businesses that purchase gold in bulk quantities. We do not sell to individual retail consumers.",
      },
      {
        q: "What regions do you serve?",
        a: "We primarily serve businesses across the United States. Our gold is sourced from Dubai and Hong Kong, two of the world's leading gold trading hubs.",
      },
    ],
  },
  {
    category: "Products & Pricing",
    questions: [
      {
        q: "What gold products do you offer?",
        a: "We offer a comprehensive range of gold products including gold bars (1g to 1kg), gold ingots, and bullion in various purity grades (24K, 22K, 18K, 14K). All products come with full certification and documentation.",
      },
      {
        q: "How is pricing determined?",
        a: "Our pricing is based on current spot gold prices plus a competitive premium. We offer volume-based discounts for larger orders. Contact us for a personalized quote based on your specific requirements.",
      },
      {
        q: "Do you offer live pricing on your website?",
        a: "No, we do not display live pricing on our website. Gold prices fluctuate constantly, and we prefer to provide accurate, personalized quotes to our B2B clients. Contact us for current pricing.",
      },
      {
        q: "What is the minimum order quantity?",
        a: "Minimum order quantities vary by product type. Generally, we work with businesses placing orders of significant value. Contact us to discuss your specific needs and we'll work to accommodate your requirements.",
      },
    ],
  },
  {
    category: "Ordering & Delivery",
    questions: [
      {
        q: "How do I place an order?",
        a: "To place an order, submit an inquiry through our contact form or reach out directly. Our team will discuss your requirements, provide a quote, and guide you through the ordering process.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept wire transfers and other secure payment methods suitable for B2B transactions. Payment terms can be discussed based on order size and client relationship.",
      },
      {
        q: "How is shipping handled?",
        a: "All shipments are fully insured and handled through secure logistics partners. We provide real-time tracking and support customs clearance. Delivery times vary based on order size and destination.",
      },
      {
        q: "Is international shipping available?",
        a: "Currently, we focus on serving businesses within the United States. For international inquiries, please contact us to discuss potential arrangements.",
      },
    ],
  },
  {
    category: "Certification & Quality",
    questions: [
      {
        q: "Are your products certified?",
        a: "Yes, all our gold products come with comprehensive documentation including assay certificates, weight and purity verification, serial numbers, and origin documentation from certified refineries.",
      },
      {
        q: "Where do you source your gold?",
        a: "We source gold from established refineries and trading houses in Dubai and Hong Kong. We only work with LBMA-approved refineries and trusted suppliers to ensure quality and authenticity.",
      },
      {
        q: "How do you ensure product quality?",
        a: "Every product undergoes verification before shipment. We maintain strict quality control procedures and only source from certified suppliers. All documentation is verified and provided to clients.",
      },
    ],
  },
  {
    category: "Business & Compliance",
    questions: [
      {
        q: "What compliance standards do you follow?",
        a: "We adhere to Anti-Money Laundering (AML) regulations, Know Your Customer (KYC) requirements, responsible gold sourcing guidelines, and international trade compliance standards.",
      },
      {
        q: "Do you offer recurring contracts?",
        a: "Yes, we offer long-term supply agreements with preferential pricing for businesses with consistent gold needs. This includes fixed pricing options and guaranteed supply allocation.",
      },
      {
        q: "How can I become a registered client?",
        a: "Contact us through our inquiry form to start the onboarding process. We'll verify your business credentials and discuss your requirements to establish a trading relationship.",
      },
    ],
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full py-4 flex items-center justify-between text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-medium text-black pr-4">{question}</span>
        <svg
          className={`w-5 h-5 text-gold flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="pb-4">
          <p className="text-gray-600 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-black py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
              Frequently Asked <span className="text-gold">Questions</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Find answers to common questions about our B2B gold trading services,
              products, and processes.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {faqs.map((category, index) => (
              <div key={index} className="mb-12">
                <h2 className="text-2xl font-serif font-bold text-gold mb-6">
                  {category.category}
                </h2>
                <div className="space-y-0">
                  {category.questions.map((faq, idx) => (
                    <FAQItem key={idx} question={faq.q} answer={faq.a} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-black">
            Still Have <span className="text-gold">Questions</span>?
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Can&apos;t find the answer you&apos;re looking for? Our team is here to help.
          </p>
          <Link href="/contact" className="btn-primary inline-block mt-8">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
