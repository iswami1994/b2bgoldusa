import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | BlingIce - Premium B2B Gold Trading",
  description: "Read our terms of service governing the use of BlingIce B2B gold trading services and website.",
};

export default function TermsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-black py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
              Terms of <span className="text-gold">Service</span>
            </h1>
            <p className="mt-6 text-gray-400">
              Last updated: January 2026
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose prose-lg">
            <div className="space-y-8 text-gray-600">
              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">1. Agreement to Terms</h2>
                <p className="leading-relaxed">
                  By accessing or using the BlingIce website (blingice.shop) and services, you agree to be
                  bound by these Terms of Service. If you do not agree to these terms, please do not use our
                  services. These terms apply to all visitors, users, and clients of our B2B gold trading services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">2. B2B Services Only</h2>
                <p className="leading-relaxed">
                  BlingIce provides gold trading services exclusively to business-to-business (B2B) clients.
                  Our services are not available to individual retail consumers. By engaging with our services,
                  you represent that you are acting on behalf of a legitimate business entity.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">3. Client Verification (KYC)</h2>
                <p className="leading-relaxed">
                  In compliance with anti-money laundering (AML) regulations and know your customer (KYC)
                  requirements, we reserve the right to:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Request documentation to verify your business identity and legitimacy</li>
                  <li>Verify the identity of authorized representatives</li>
                  <li>Conduct background checks as required by law</li>
                  <li>Decline to do business with any party at our sole discretion</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">4. Pricing and Quotations</h2>
                <p className="leading-relaxed">
                  All prices quoted are subject to change based on market conditions. Quotations provided
                  are valid for the time period specified in the quote. Final pricing is confirmed at the
                  time of order placement and acceptance. We reserve the right to adjust or withdraw
                  quotations at any time prior to order confirmation.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">5. Orders and Payment</h2>
                <ul className="list-disc pl-6 space-y-1">
                  <li>All orders are subject to acceptance by BlingIce</li>
                  <li>Payment terms will be agreed upon prior to order confirmation</li>
                  <li>Payment must be received according to agreed terms before shipment</li>
                  <li>We accept wire transfers and other secure B2B payment methods</li>
                  <li>All payments are non-refundable once the order is confirmed and processed</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">6. Delivery and Shipping</h2>
                <p className="leading-relaxed">
                  All shipments are fully insured during transit. Risk of loss transfers to the buyer upon
                  delivery to the designated carrier. Delivery times are estimates and not guaranteed.
                  We are not liable for delays caused by customs, carriers, or circumstances beyond our control.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">7. Product Quality and Certification</h2>
                <p className="leading-relaxed">
                  All gold products are supplied with appropriate certification and documentation. Products
                  are sourced from certified refineries. Any claims regarding product quality must be made
                  in writing within 48 hours of delivery. Products must not be altered, processed, or
                  commingled before inspection.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">8. Limitation of Liability</h2>
                <p className="leading-relaxed">
                  To the maximum extent permitted by law, BlingIce shall not be liable for any indirect,
                  incidental, special, consequential, or punitive damages, including but not limited to
                  loss of profits, data, or business opportunities, arising from your use of our services.
                  Our total liability shall not exceed the value of the specific transaction in question.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">9. Intellectual Property</h2>
                <p className="leading-relaxed">
                  All content on this website, including text, graphics, logos, and images, is the property
                  of BlingIce or its content suppliers and is protected by intellectual property laws.
                  You may not reproduce, distribute, or create derivative works without our written permission.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">10. Disclaimer</h2>
                <p className="leading-relaxed">
                  This website and our services are provided &quot;as is&quot; without warranties of any kind. We do
                  not provide investment advice. Gold prices are volatile and past performance is not
                  indicative of future results. Clients should conduct their own due diligence and consult
                  with professional advisors before making trading decisions.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">11. Compliance</h2>
                <p className="leading-relaxed">
                  Clients are responsible for ensuring compliance with all applicable laws and regulations
                  in their jurisdiction, including but not limited to import/export regulations, tax
                  obligations, and reporting requirements. BlingIce complies with all applicable AML,
                  KYC, and sanctions regulations.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">12. Governing Law</h2>
                <p className="leading-relaxed">
                  These Terms of Service shall be governed by and construed in accordance with the laws
                  of the United States. Any disputes arising from these terms or your use of our services
                  shall be resolved through binding arbitration or in the courts of competent jurisdiction.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">13. Modifications</h2>
                <p className="leading-relaxed">
                  We reserve the right to modify these Terms of Service at any time. Changes will be
                  effective immediately upon posting to our website. Your continued use of our services
                  after any modifications indicates your acceptance of the updated terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">14. Severability</h2>
                <p className="leading-relaxed">
                  If any provision of these Terms is found to be unenforceable or invalid, that provision
                  shall be limited or eliminated to the minimum extent necessary so that these Terms shall
                  otherwise remain in full force and effect.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">15. Contact Information</h2>
                <p className="leading-relaxed">
                  For questions regarding these Terms of Service, please contact us at:
                </p>
                <p className="mt-2">
                  <strong>Email:</strong> info@blingice.shop<br />
                  <strong>Website:</strong> blingice.shop
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
